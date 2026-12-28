import { chromium } from 'playwright-core';
const t = [
 ['ds-calculator','https://defensestackhq.com/calculator'],
 ['ds-county','https://defensestackhq.com/county-prices'],
 ['ds-free','https://defensestackhq.com/free-and-grant-funded-tools'],
 ['mock-plumbers','file:///workspace/mock/plumbers.html'],
 ['mock-electricians','file:///workspace/mock/electricians.html'],
 ['mock-landscapers','file:///workspace/mock/landscapers.html'],
 ['mock-auto-repair','file:///workspace/mock/auto-repair.html'],
 ['mock-shops','file:///workspace/mock/shops.html'],
];
const b = await chromium.launch({executablePath:'/usr/bin/google-chrome', args:['--no-sandbox']});
for (const [n,u] of t){
  const p = await b.newPage({viewport:{width:1280,height:800}});
  try{ await p.goto(u,{waitUntil:'load',timeout:40000}); await p.waitForTimeout(2500);
    await p.screenshot({path:`../assets/live-${n}.png`});
    const tx = await p.evaluate(()=>document.body.innerText); console.log(n,'---',tx.replace(/\n+/g,' | ').slice(0,500));
  }catch(e){console.log(n,'ERR',e.message.slice(0,200));}
  await p.close();
}
await b.close();
