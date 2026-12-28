// Generates workflow/stripe-to-ghl.workflow.json (importable into n8n)
const fs = require('fs');
const H = [{ name: 'Authorization', value: '=Bearer {{$env.GHL_TOKEN}}' }, { name: 'Version', value: '2021-07-28' }, { name: 'Accept', value: 'application/json' }];
const http = (name, pos, method, url, body, query) => ({
  id: name.replace(/\W/g, ''), name, type: 'n8n-nodes-base.httpRequest', typeVersion: 4.2, position: pos,
  parameters: Object.assign({ method, url, sendHeaders: true, headerParameters: { parameters: H }, options: {} },
    body ? { sendBody: true, specifyBody: 'json', jsonBody: body } : {},
    query ? { sendQuery: true, queryParameters: { parameters: query } } : {}) });
const verify = `// Verify Stripe-Signature (HMAC-SHA256, t=...,v1=...) and normalise the Checkout Session
const crypto = require('crypto');
const item = $input.first();
const secret = $env.STRIPE_WEBHOOK_SECRET;
const sigHeader = item.json.headers['stripe-signature'] || '';
let raw;
try { raw = (await this.helpers.getBinaryDataBuffer(0, 'data')).toString('utf8'); } catch (e) { raw = JSON.stringify(item.json.body); }
const parts = Object.fromEntries(sigHeader.split(',').map(kv => kv.split('=')));
const expected = crypto.createHmac('sha256', secret).update(parts.t + '.' + raw).digest('hex');
const fresh = Math.abs(Date.now() / 1000 - Number(parts.t)) < 300;
const sigOk = !!parts.v1 && parts.v1.length === expected.length && crypto.timingSafeEqual(Buffer.from(parts.v1), Buffer.from(expected));
let event = {}; try { event = JSON.parse(raw); } catch (e) {}
const s = (event.data && event.data.object) || {};
const cd = s.customer_details || {};
const [firstName, ...rest] = (cd.name || '').split(' ');
return [{ json: {
  valid: sigOk && fresh, reason: !sigOk ? 'bad signature' : !fresh ? 'timestamp outside tolerance' : 'ok',
  eventId: event.id, type: event.type, paid: s.payment_status === 'paid',
  sessionId: s.id, paymentIntent: s.payment_intent, email: (cd.email || '').toLowerCase(), firstName, lastName: rest.join(' '),
  phone: cd.phone || undefined, amount: (s.amount_total || 0) / 100, currency: (s.currency || 'usd').toUpperCase(),
  product: (s.metadata && s.metadata.product) || 'Website order', livemode: !!event.livemode } }];`;
const nodes = [
  { id: 'wh', name: 'Stripe Webhook', type: 'n8n-nodes-base.webhook', typeVersion: 2, position: [0, 300], webhookId: 'stripe-webhook-demo',
    parameters: { httpMethod: 'POST', path: 'stripe-webhook', responseMode: 'responseNode', options: { rawBody: true } } },
  { id: 'verify', name: 'Verify Signature & Parse', type: 'n8n-nodes-base.code', typeVersion: 2, position: [220, 300], parameters: { jsCode: verify } },
  { id: 'if1', name: 'Valid paid checkout?', type: 'n8n-nodes-base.if', typeVersion: 2, position: [440, 300], parameters: { conditions: {
    options: { caseSensitive: true, leftValue: '', typeValidation: 'loose' }, combinator: 'and', conditions: [
      { id: 'c1', leftValue: '={{ $json.valid }}', rightValue: true, operator: { type: 'boolean', operation: 'true', singleValue: true } },
      { id: 'c2', leftValue: '={{ $json.type }}', rightValue: 'checkout.session.completed', operator: { type: 'string', operation: 'equals' } },
      { id: 'c3', leftValue: '={{ $json.paid }}', rightValue: true, operator: { type: 'boolean', operation: 'true', singleValue: true } } ] }, options: {} } },
  { id: 'rej', name: 'Respond Ignored/Rejected', type: 'n8n-nodes-base.respondToWebhook', typeVersion: 1.1, position: [660, 500], parameters: {
    respondWith: 'json', responseBody: '={{ JSON.stringify({ result: "ignored", reason: $json.valid ? "not a paid checkout.session.completed" : $json.reason, executionId: $execution.id }) }}',
    options: { responseCode: '={{ $json.valid ? 200 : 400 }}' } } },
  http('GHL: Upsert Contact', [660, 200], 'POST', '={{$env.GHL_BASE_URL}}/contacts/upsert',
    '={{ JSON.stringify({ locationId: $env.GHL_LOCATION_ID, email: $json.email, firstName: $json.firstName, lastName: $json.lastName, phone: $json.phone, source: "Stripe Checkout", tags: ["stripe-customer"] }) }}'),
  http('GHL: Find Opportunity', [880, 200], 'GET', '={{$env.GHL_BASE_URL}}/opportunities/search', null, [
    { name: 'location_id', value: '={{$env.GHL_LOCATION_ID}}' }, { name: 'pipeline_id', value: '={{$env.GHL_PIPELINE_ID}}' }, { name: 'contact_id', value: "={{ $('GHL: Upsert Contact').item.json.contact.id }}" }]),
  { id: 'if2', name: 'Opportunity exists?', type: 'n8n-nodes-base.if', typeVersion: 2, position: [1100, 200], parameters: { conditions: {
    options: { caseSensitive: true, leftValue: '', typeValidation: 'loose' }, combinator: 'and', conditions: [
      { id: 'e1', leftValue: '={{ ($json.opportunities || []).length }}', rightValue: 0, operator: { type: 'number', operation: 'gt' } } ] }, options: {} } },
  http('GHL: Move Opportunity to Paid', [1320, 100], 'PUT', '={{$env.GHL_BASE_URL}}/opportunities/{{ $json.opportunities[0].id }}',
    "={{ JSON.stringify({ pipelineId: $env.GHL_PIPELINE_ID, pipelineStageId: $env.GHL_PAID_STAGE_ID, status: 'won', monetaryValue: $('Verify Signature & Parse').item.json.amount }) }}"),
  http('GHL: Create Opportunity in Paid', [1320, 300], 'POST', '={{$env.GHL_BASE_URL}}/opportunities/',
    "={{ JSON.stringify({ pipelineId: $env.GHL_PIPELINE_ID, locationId: $env.GHL_LOCATION_ID, pipelineStageId: $env.GHL_PAID_STAGE_ID, status: 'won', name: $('Verify Signature & Parse').item.json.product + ' - ' + $('Verify Signature & Parse').item.json.email, monetaryValue: $('Verify Signature & Parse').item.json.amount, contactId: $('GHL: Upsert Contact').item.json.contact.id, source: 'Stripe Checkout' }) }}"),
  http('GHL: Add Paid Tag', [1540, 200], 'POST', "={{$env.GHL_BASE_URL}}/contacts/{{ $('GHL: Upsert Contact').item.json.contact.id }}/tags", '={{ JSON.stringify({ tags: ["paid", "stripe-checkout"] }) }}'),
  http('GHL: Add Payment Note', [1760, 200], 'POST', "={{$env.GHL_BASE_URL}}/contacts/{{ $('GHL: Upsert Contact').item.json.contact.id }}/notes",
    "={{ JSON.stringify({ body: 'Stripe payment received: ' + $('Verify Signature & Parse').item.json.currency + ' ' + $('Verify Signature & Parse').item.json.amount + ' for ' + $('Verify Signature & Parse').item.json.product + ' (session ' + $('Verify Signature & Parse').item.json.sessionId + ', event ' + $('Verify Signature & Parse').item.json.eventId + ')' }) }}"),
  { id: 'ok', name: 'Respond 200 OK', type: 'n8n-nodes-base.respondToWebhook', typeVersion: 1.1, position: [1980, 200], parameters: {
    respondWith: 'json', responseBody: "={{ JSON.stringify({ result: 'processed', executionId: $execution.id, contactId: $('GHL: Upsert Contact').item.json.contact.id, newContact: $('GHL: Upsert Contact').item.json.new, stage: 'Paid' }) }}", options: {} } },
];
const c = (a, b, i = 0) => ({ [a]: { main: [] } });
const connections = {
  'Stripe Webhook': { main: [[{ node: 'Verify Signature & Parse', type: 'main', index: 0 }]] },
  'Verify Signature & Parse': { main: [[{ node: 'Valid paid checkout?', type: 'main', index: 0 }]] },
  'Valid paid checkout?': { main: [[{ node: 'GHL: Upsert Contact', type: 'main', index: 0 }], [{ node: 'Respond Ignored/Rejected', type: 'main', index: 0 }]] },
  'GHL: Upsert Contact': { main: [[{ node: 'GHL: Find Opportunity', type: 'main', index: 0 }]] },
  'GHL: Find Opportunity': { main: [[{ node: 'Opportunity exists?', type: 'main', index: 0 }]] },
  'Opportunity exists?': { main: [[{ node: 'GHL: Move Opportunity to Paid', type: 'main', index: 0 }], [{ node: 'GHL: Create Opportunity in Paid', type: 'main', index: 0 }]] },
  'GHL: Move Opportunity to Paid': { main: [[{ node: 'GHL: Add Paid Tag', type: 'main', index: 0 }]] },
  'GHL: Create Opportunity in Paid': { main: [[{ node: 'GHL: Add Paid Tag', type: 'main', index: 0 }]] },
  'GHL: Add Paid Tag': { main: [[{ node: 'GHL: Add Payment Note', type: 'main', index: 0 }]] },
  'GHL: Add Payment Note': { main: [[{ node: 'Respond 200 OK', type: 'main', index: 0 }]] },
};
const wf = { id: 'StripeToGHL0001', name: 'Stripe Checkout → GoHighLevel (Paid stage)', nodes, connections, active: true, settings: { executionOrder: 'v1' }, pinData: {} };
fs.writeFileSync(__dirname + '/../workflow/stripe-to-ghl.workflow.json', JSON.stringify(wf, null, 2));
console.log('ok');
