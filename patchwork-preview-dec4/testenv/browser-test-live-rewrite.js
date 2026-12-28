const puppeteer = require('puppeteer-core');
const BASE = process.argv[2] || 'http://127.0.0.1:8799';
const SHOTS = process.argv[3] || '../shots-local';
const fs = require('fs'); fs.mkdirSync(SHOTS, { recursive: true });
const pages = ['/', '/plumbers', '/electricians', '/landscapers', '/auto-repair', '/shops', '/help', '/help/no-website-yet', '/help/not-secure-warning', '/help/site-broken-on-phone', '/help/missed-calls-after-hours', '/help/get-found-on-google-maps', '/help/what-to-put-on-a-small-business-site'];
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
  for (const p of pages) {
    const pg = await b.newPage(); const errs = []; const ext = new Set();
    pg.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/Content Security Policy/.test(m.text())) errs.push(m.text()); });
    pg.on('pageerror', e => errs.push('pageerror ' + e.message));
    pg.on('request', r => { const u = new URL(r.url()); if (u.origin !== new URL(BASE).origin) ext.add(u.host); });
    await pg.setViewport({ width: 1280, height: 900 });
    await pg.goto(BASE + p, { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 800));
    const d = await pg.evaluate(() => {
      const q = s => [...document.querySelectorAll(s)];
      const meta = n => { const e = document.querySelector(`meta[property="${n}"],meta[name="${n}"]`); return e && e.content; };
      const cnt = n => document.querySelectorAll(`meta[property="${n}"],meta[name="${n}"]`).length;
      return {
        hydrated: !window.$_TSR, title: document.title,
        hdr: q('header a[href^="tel:"],header a[href^="sms:"]').map(a => a.getAttribute('href')),
        ftr: q('footer a[href^="tel:"],footer a[href^="sms:"]').map(a => a.textContent),
        hero: q('#top a[href^="tel:"],#top a[href^="sms:"]').map(a => a.textContent),
        og: ['og:type', 'og:site_name', 'og:url', 'og:title', 'og:image', 'twitter:card', 'twitter:site', 'twitter:title', 'twitter:description', 'twitter:image'].map(n => [n, meta(n), cnt(n)]),
        canon: document.querySelector('link[rel=canonical]')?.href,
        ld: JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent).areaServed.map(a => a.name),
        ribbon: !!document.getElementById('pw-preview-ribbon'), oldImg: document.head.innerHTML.includes('patchwork.grok.me'),
        coming: document.body.innerText.includes('Form coming soon'), alwaysOn: document.querySelector('meta[name=description]').content.includes('always-on'),
      };
    });
    ok(d.hydrated, `${p} hydrated`);
    ok(d.hdr.join() === 'tel:+13854191332,sms:+13854191332', `${p} header call/text ${d.hdr}`);
    ok(d.ftr.length === 2, `${p} footer call/text ${d.ftr}`);
    if (p === '/') ok(d.hero.length === 2, `/ hero ${d.hero}`);
    for (const [n, v, c] of d.og) ok(v && c === 1, `${p} ${n}=${v} (count ${c})`);
    ok(d.og.find(x => x[0] === 'og:url')[1] === d.canon, `${p} og:url == canonical ${d.canon}`);
    ok(d.og.find(x => x[0] === 'og:image')[1] === 'https://patchworkhelp.com/og-1200x630.png' && !d.oldImg, `${p} og:image new, no grok.me in head`);
    ok(d.ld.join('|') === 'United States|Salt Lake City|West Jordan', `${p} areaServed ${d.ld}`);
    
    ok(p!=='/'||d.coming, `${p} form left as live (Form coming soon present on home)`);
    console.log(`     title: ${d.title}`);
    ok(errs.length === 0, `${p} no console errors (besides intended preview CSP blocks of GA loader + grok extensions.js): ${JSON.stringify(errs).slice(0, 600)}`);
    console.log(`     external hosts requested: ${[...ext].join(', ') || 'none'}`);
    if (p === '/' || p === '/plumbers') await pg.screenshot({ path: `${SHOTS}/desktop${p.replace(/\//g, '_') || '_home'}.png`, fullPage: p !== '/' });
    if (p === '/') {
      // GA wiring: block actual navigation to tel:/sms:, then click
      await pg.evaluate(() => (window.__pv = e => e.preventDefault(), window.addEventListener('click', window.__pv)));
      for (const s of ['header a[href^="tel:"]', 'header a[href^="sms:"]', '#top a[href^="sms:"]', 'footer a[href^="tel:"]']) await pg.click(s);
      const ev = await pg.evaluate(() => [...dataLayer].filter(x => x[0] === 'event').map(x => x[1] + ' ' + x[2].link_url));
      ok(ev.filter(x => x.startsWith('click_call')).length === 4, `GA dataLayer events: ${ev.join('; ')}`);
      // form intentionally unchanged in live-rewrite test
    }
    await pg.close();
  }
  console.log(fails ? `${fails} FAILED` : 'ALL PASS'); await b.close(); process.exit(fails ? 1 : 0);
})();
