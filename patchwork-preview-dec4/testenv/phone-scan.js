const puppeteer = require('puppeteer-core');
const pages = ['/', '/plumbers', '/electricians', '/landscapers', '/auto-repair', '/shops', '/help', '/help/no-website-yet', '/help/not-secure-warning', '/help/site-broken-on-phone', '/help/missed-calls-after-hours', '/help/get-found-on-google-maps', '/help/what-to-put-on-a-small-business-site'];
const OLD = /313-8272|3138272|313\s*8272/; const NEW = '4191332';
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  for (const base of process.argv.slice(2)) {
    let bad = 0; const oldAssets = new Set(); let assets = 0;
    for (const p of pages) {
      const pg = await b.newPage(); const errs = [];
      pg.on('pageerror', e => errs.push(e.message));
      pg.on('response', async r => { const u = r.url(); if (u.startsWith(base) && /\.(js|css|json)(\?|$)/.test(u)) { assets++; try { if (OLD.test(await r.text())) oldAssets.add(u); } catch {} } });
      await pg.goto(base + p, { waitUntil: 'networkidle0' }); await new Promise(r => setTimeout(r, 800));
      const d = await pg.evaluate(() => { const q = s => [...document.querySelectorAll(s)];
        return { hyd: !window.$_TSR, html: document.documentElement.outerHTML, title: document.title,
          hdr: q('header a[href^="tel:"],header a[href^="sms:"]').map(a => a.getAttribute('href') + '|' + a.getAttribute('aria-label')),
          ftr: q('footer a[href^="tel:"],footer a[href^="sms:"]').map(a => a.textContent),
          hero: q('#top a[href^="tel:"],#top a[href^="sms:"]').map(a => a.textContent),
          ribbon: (document.getElementById('pw-preview-ribbon') || {}).textContent || '' }; });
      const oldHit = OLD.test(d.html);
      const expect = d.hdr.length === 2 && d.ftr.length === 2 && (p !== '/' || d.hero.length === 2) && [...d.hdr, ...d.ftr, ...d.hero].every(x => x.includes('419-1332') || x.includes(NEW));
      const okp = !oldHit && expect && d.hyd && errs.length === 0;
      if (!okp) bad++;
      console.log(`${okp ? 'PASS' : 'FAIL'} ${base}${p} hydrated=${d.hyd} old313=${oldHit} header=${JSON.stringify(d.hdr)} footer=${JSON.stringify(d.ftr)}${p === '/' ? ' hero=' + JSON.stringify(d.hero) : ''} errors=${errs.length}${d.ribbon ? ' ribbon="' + d.ribbon + '"' : ''}`);
      await pg.close();
    }
    console.log(`== ${base}: ${pages.length} pages, ${bad} failing; ${assets} same-origin asset responses scanned, ${oldAssets.size} contain 313-8272`);
  }
  await b.close();
})();
