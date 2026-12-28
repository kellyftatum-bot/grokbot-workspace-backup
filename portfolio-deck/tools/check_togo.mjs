import { chromium } from 'playwright-core';
const b = await chromium.launch({executablePath:'/usr/bin/google-chrome', args:['--no-sandbox']});
const p = await b.newPage({viewport:{width:1440,height:900}});
const U='file:///workspace/portfolio-deck/kelly-ferguson-togohealth-v1.html';
await p.goto(U); await p.waitForTimeout(600);
const titles=await p.$$eval('#stage > .slide',ss=>ss.map(s=>s.dataset.title)); console.log(titles.map((t,i)=>(i+1)+':'+t).join(' | '));
for (const sl of [1,2,12]){
  await p.evaluate(k=>goToSlide(k),sl);
  const n=await p.$$eval('.slide.active [data-go]',e=>e.length);
  for(let i=0;i<n;i++){ await p.evaluate(k=>goToSlide(k),sl);
    const el=(await p.$$('.slide.active [data-go]'))[i]; const lbl=(await el.innerText()).replace(/\s+/g,' '); 
    if(await el.isVisible()){ await el.click(); } else continue;
    console.log('s'+sl, lbl.slice(0,40),'->',await p.textContent('#counter'), await p.$eval('.slide.active',s=>s.dataset.title)); }
}
const pp=await b.newPage(); await pp.goto(U); await pp.waitForTimeout(800); await pp.emulateMedia({media:'print'});
await pp.pdf({path:'/workspace/portfolio-deck/kelly-ferguson-togohealth-v1-print.pdf',width:'1280px',height:'720px',printBackground:true,preferCSSPageSize:true});
await b.close();
