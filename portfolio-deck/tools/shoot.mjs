import { chromium } from 'playwright-core';
const targets = [
 ['defensestack','https://defensestackhq.com'],
 ['defensestack-tools','https://defensestackhq.com/tools'],
 ['alderchart','https://alderchart.com'],
 ['patchwork','https://patchworkhelp.com'],
 ['patchwork-help','https://patchworkhelp.com/help'],
 ['automation','https://stripe-n8n-ghl-demo.kelly-f-tatum.workers.dev'],
];
const b = await chromium.launch({executablePath:'/usr/bin/google-chrome', args:['--no-sandbox']});
for (const [n,u] of targets){
  const p = await b.newPage({viewport:{width:1440,height:900}, deviceScaleFactor:1});
  try{ const r = await p.goto(u,{waitUntil:'load',timeout:40000}); await p.waitForTimeout(3500);
    await p.screenshot({path:`../assets/live-${n}.png`}); console.log(n, r&&r.status(), p.url(), await p.title());
    const t = await p.evaluate(()=>document.body.innerText.slice(0,1500)); console.log('---',t.replace(/\n+/g,' | ').slice(0,900));
  }catch(e){console.log(n,'ERR',e.message.slice(0,200));}
  await p.close();
}
await b.close();
