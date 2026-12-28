// PatchWork PREVIEW worker (workers.dev only). Never attach patchworkhelp.com, www, or patchwork.grok.me.
// - X-Robots-Tag noindex on everything, robots.txt disallows all
// - CSP blocks the GA loader (and Grok extensions.js) so preview clicks never reach the production GA4 property;
//   gtag() still pushes events into window.dataLayer, so the click_call wiring can be checked in DevTools.
// - Adds a "PREVIEW" ribbon after load (appended to <html>, outside the React root; not part of the shipped files).
const RIBBON = `;window.addEventListener('load',function(){setTimeout(function(){var d=document.createElement('div');d.id='pw-preview-ribbon';d.textContent='PREVIEW ONLY \\u00b7 not live \\u00b7 Call/Text number pending Kelly\\u2019s OK \\u00b7 form submissions are not delivered anywhere';d.setAttribute('style','position:fixed;left:0;right:0;bottom:0;z-index:2147483647;background:#111;color:#ffde59;font:600 13px/1.3 system-ui,sans-serif;text-align:center;padding:6px 10px;pointer-events:none');document.documentElement.appendChild(d)},300)});`;
const GA_END = "page_location: location.href });\n}, true);</script>";
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/robots.txt') {
      return new Response('User-agent: *\nDisallow: /\n', { headers: { 'content-type': 'text/plain; charset=utf-8', 'x-robots-tag': 'noindex, nofollow', 'cache-control': 'no-store' } });
    }
    const res = await env.ASSETS.fetch(request);
    const headers = new Headers(res.headers);
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    headers.set('Content-Security-Policy', "script-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'");
    headers.set('Cache-Control', 'no-store');
    const ct = headers.get('content-type') || '';
    if (ct.includes('text/html')) {
      let body = await res.text();
      body = body.replace(GA_END, GA_END.replace('</script>', RIBBON + '</script>'));
      headers.delete('content-length');
      return new Response(body, { status: res.status, headers });
    }
    return new Response(res.body, { status: res.status, headers });
  },
};
