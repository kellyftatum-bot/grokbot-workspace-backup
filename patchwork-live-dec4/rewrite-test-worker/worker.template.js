// PatchWork LIVE-REWRITE TEST worker (workers.dev only). NOT the live fix.
// Never attach to patchworkhelp.com, www, or patchwork.grok.me.
// Reverse-proxies the live origin https://patchworkhelp.com and applies the approved preview edits
// (Call/Text (385) 419-1332, share tags, trade titles, areaServed, sitemap lastmod) in BOTH server HTML and hydrating JS.
// The contact form is left exactly as live (disabled, "Form coming soon") because no delivery endpoint exists.
// Fail-safe: if any expected snippet is missing (e.g. Grok republished with new code), the file passes through
// unmodified and the response carries x-pw-rewrite: skipped:<reason>.
const ORIGIN = 'https://patchworkhelp.com';
const PAIRS = __PAIRS__;
const MAIN_BUNDLE = '/assets/index-BtMvim8H.js'; // changes on every Grok publish
function count(s, sub) { let n = 0, i = 0; while ((i = s.indexOf(sub, i)) !== -1) { n++; i += sub.length; } return n; }
function applyPairs(body, pairs) {
  for (const p of pairs) {
    const n = count(body, p.old);
    if (n !== p.count) return { ok: false, reason: `${p.label} expected ${p.count} found ${n}` };
    body = body.split(p.old).join(p.new);
  }
  return { ok: true, body };
}
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/robots.txt') {
      return new Response('User-agent: *\nDisallow: /\n', { headers: { 'content-type': 'text/plain; charset=utf-8', 'x-robots-tag': 'noindex, nofollow' } });
    }
    let path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : '/';
    const upstream = await fetch(ORIGIN + url.pathname + url.search, { method: request.method, headers: { 'accept': request.headers.get('accept') || '*/*', 'user-agent': 'patchwork-live-rewrite-test' }, redirect: 'manual', body: ['GET','HEAD'].includes(request.method) ? undefined : request.body });
    const headers = new Headers(upstream.headers);
    headers.delete('content-length'); headers.delete('content-encoding');
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    // keep test clicks out of the production GA4 property
    headers.set('Content-Security-Policy', "script-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'");
    headers.set('Cache-Control', 'no-store');
    const pairs = PAIRS[path];
    if (!pairs || request.method !== 'GET' || upstream.status !== 200) {
      headers.set('x-pw-rewrite', pairs ? 'skipped:status-or-method' : 'none');
      return new Response(upstream.body, { status: upstream.status, headers });
    }
    let body = await upstream.text();
    const ct = headers.get('content-type') || '';
    if (ct.includes('text/html') && !body.includes(MAIN_BUNDLE)) {
      headers.set('x-pw-rewrite', 'skipped:asset-names-changed');
      return new Response(body, { status: 200, headers });
    }
    const r = applyPairs(body, pairs);
    headers.set('x-pw-rewrite', r.ok ? `applied:${pairs.length}` : `skipped:${r.reason}`.slice(0, 200));
    return new Response(r.ok ? r.body : body, { status: 200, headers });
  },
};
