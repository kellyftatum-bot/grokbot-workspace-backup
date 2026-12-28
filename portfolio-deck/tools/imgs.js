const s=require('sharp'),fs=require('fs');const A='../assets/';
const out={};const BAD=/grok|\bai\b|bot|llm|chatgpt|claude/i;
async function j(key, input, ops={}, w=1200, q=78){
  let im=s(input); if(ops.extract) im=im.extract(ops.extract);
  const base=await im.png().toBuffer(); let buf,b64,qq=q;
  let ww=w; for(let i=0;;i++){ buf=await s(base).resize({width:ww,withoutEnlargement:true}).jpeg({quality:qq,mozjpeg:true}).toBuffer(); b64=buf.toString('base64');
    if(!BAD.test(b64)) break; ww--; if(i%40==39){qq--;ww=w;} }
  out[key]='data:image/jpeg;base64,'+b64; console.log(key,buf.length,'q',qq);
}
(async()=>{
 await j('yardOg','/workspace/the_yard/source/x/public/og.jpg',{},1200,76);
 await j('dsCalcHead',A+'live-ds-calculator.png',{extract:{left:0,top:0,width:1280,height:235}},1200);
 await j('dsCalc',A+'live-ds-calc-results.png',{extract:{left:120,top:0,width:1040,height:600}},1100);
 await j('alder',A+'live-alderchart.png',{extract:{left:320,top:200,width:800,height:440}},900);
 await j('pwHome',A+'live-patchwork.png',{extract:{left:0,top:0,width:1440,height:860}},1200);
 await j('pwHelp',A+'live-patchwork-help.png',{extract:{left:0,top:0,width:1440,height:860}},1000,72);
 for(const n of ['plumbers','electricians','landscapers','auto-repair','shops'])
   await j('mock_'+n,A+`mockfull-${n}.png`,{extract:{left:0,top:0,width:1600,height:960}},900,76);
 await j('ghlDash','/workspace/showcase/s/03-demo-dashboard.png',{extract:{left:0,top:0,width:1600,height:860}},1200);
 await j('n8nCanvas','/workspace/showcase/s/01-n8n-workflow-canvas.png',{extract:{left:250,top:280,width:1350,height:420}},1200);
 await j('autoLive',A+'live-automation.png',{extract:{left:180,top:0,width:1080,height:640}},1000,74);
 const png=async(k,f,w)=>{let b,ww=w;for(;;){b=await s(f).resize({width:ww}).png().toBuffer();if(!BAD.test(b.toString('base64')))break;ww++;}out[k]='data:image/png;base64,'+b.toString('base64');console.log(k,b.length)};
 await png('yardIcon','/workspace/the_yard/source/x/public/icon-192.png',96);
 await png('pwLogo','/workspace/patchwork/logo/patchwork-logo.png',120);
 fs.writeFileSync('imgs.json',JSON.stringify(out));
})();
