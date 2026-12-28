import { chromium } from 'playwright-core';
const b = await chromium.launch({executablePath:'/usr/bin/google-chrome', args:['--no-sandbox']});
const p = await b.newPage({viewport:{width:1280,height:720}});
await p.goto('file:///workspace/portfolio-deck/kelly-ferguson-togohealth-v1.html?preview#1');
await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(800);
const n = await p.evaluate(()=>document.querySelectorAll('#stage > .slide').length);
const names=['cover','portfolio-map','alder-chart-fax-desk','alder-roles-audit','the-yard','internal-ops-desks','backend-automations','defensestack','patchwork','patchwork-trade-demos','builder-toolkit','what-i-can-build-togohealth'];
for(let i=1;i<=n;i++){
  await p.evaluate(k=>window.goToSlide(k),i); await p.waitForTimeout(250);
  const issues = await p.evaluate(()=>{const s=document.querySelector('.slide.active');const R=s.getBoundingClientRect();const out=[];
    s.querySelectorAll('*').forEach(e=>{const r=e.getBoundingClientRect(); if(r.width&&(r.right>R.right+1||r.bottom>R.bottom+1)) out.push(e.tagName+'.'+e.className+' '+Math.round(r.right)+','+Math.round(r.bottom));
      if(e.scrollWidth>e.clientWidth+1 && getComputedStyle(e).overflow!=='visible' && e.clientWidth) out.push('scroll '+e.tagName+'.'+e.className);});
    s.querySelectorAll('img').forEach(im=>{if(!im.complete||!im.naturalWidth) out.push('BROKEN IMG '+im.alt)});
    return out.slice(0,8);});
  const f=`/workspace/portfolio-deck/previews-togohealth/slide-${String(i).padStart(2,'0')}-${names[i-1]}.png`;
  await p.screenshot({path:f}); console.log(f, JSON.stringify(issues));
}
await b.close();
