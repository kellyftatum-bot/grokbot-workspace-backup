import { chromium } from 'playwright-core';
const b = await chromium.launch({executablePath:'/usr/bin/google-chrome', args:['--no-sandbox']});
for (const n of ['plumbers','electricians','landscapers','auto-repair','shops']){
  const p = await b.newPage({viewport:{width:2048,height:1280}});
  await p.goto(`file:///workspace/mock/${n}.html`,{waitUntil:'load'}); await p.waitForTimeout(1500);
  await p.screenshot({path:`../assets/mockfull-${n}.png`}); await p.close();
}
await b.close();
