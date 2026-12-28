// Sends a test-mode checkout.session.completed event to n8n, signed exactly like Stripe
// (Stripe-Signature: t=<ts>,v1=HMAC_SHA256(secret, "<ts>.<raw body>")).
// Usage: node scripts/fire-stripe-event.js [email] [name] [amountCents] [--bad-sig]
const crypto = require('crypto'); const fs = require('fs');
const env = Object.fromEntries(fs.readFileSync(__dirname + '/../.env', 'utf8').split('\n').filter(l => /^\w+=/.test(l)).map(l => l.split(/=(.*)/s).slice(0, 2)));
const [email = 'jamie.rivera@example.com', name = 'Jamie Rivera', cents = '49900'] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const bad = process.argv.includes('--bad-sig');
const WEBHOOK = process.env.N8N_WEBHOOK_URL || 'http://localhost:5678/webhook/stripe-webhook';
const rnd = n => crypto.randomBytes(n).toString('hex');
const event = { id: 'evt_test_' + rnd(8), object: 'event', api_version: '2024-06-20', created: Math.floor(Date.now() / 1000), livemode: false, type: 'checkout.session.completed',
  data: { object: { id: 'cs_test_' + rnd(12), object: 'checkout.session', mode: 'payment', status: 'complete', payment_status: 'paid', amount_total: Number(cents), currency: 'usd',
    payment_intent: 'pi_test_' + rnd(8), customer: 'cus_test_' + rnd(6), customer_details: { email, name, phone: '+18015550142' }, metadata: { product: 'Website Starter Package' } } } };
const raw = JSON.stringify(event); const t = Math.floor(Date.now() / 1000);
const sig = crypto.createHmac('sha256', bad ? 'wrong_secret' : env.STRIPE_WEBHOOK_SECRET).update(`${t}.${raw}`).digest('hex');
(async () => {
  const r = await fetch(WEBHOOK, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Stripe-Signature': `t=${t},v1=${sig}` }, body: raw });
  const out = await r.json().catch(() => ({}));
  console.log(r.status, JSON.stringify(out));
  await fetch((process.env.MOCK_URL || 'http://localhost:4010') + '/api/payment-log', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ eventId: event.id + (bad ? ' (bad signature)' : ''), type: event.type, email, amount: '$' + (cents / 100).toFixed(2), httpStatus: r.status, n8n: out }) }).catch(() => {});
})();
