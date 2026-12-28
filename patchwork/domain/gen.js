const code=require("fs").readFileSync("worker.js","utf8");
const s=`async () => { const code=${JSON.stringify(code)}; const b='F'+Date.now(); const meta={main_module:'worker.js',compatibility_date:'2025-01-01'};
const body=['--'+b,'Content-Disposition: form-data; name="metadata"','Content-Type: application/json','',JSON.stringify(meta),'--'+b,'Content-Disposition: form-data; name="worker.js"; filename="worker.js"','Content-Type: application/javascript+module','',code,'--'+b+'--'].join('\\r\\n');
const up=await cloudflare.request({method:'PUT',path:'/accounts/'+accountId+'/workers/scripts/patchwork',body,contentType:'multipart/form-data; boundary='+b,rawBody:true});
const z='aec1fce1ce9ea9cc9572a9da0a9a1a37'; const out={up:up.success};
for (const h of ['patchworkslc.com','www.patchworkslc.com']) { const r=await cloudflare.request({method:'PUT',path:'/accounts/'+accountId+'/workers/domains',body:{hostname:h,service:'patchwork',zone_id:z,environment:'production'}}); out[h]=r.success; }
return out; }`;
require("fs").writeFileSync("deploy.js",s);
