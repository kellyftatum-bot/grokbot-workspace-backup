import os, base64, hashlib, json
pub='public'; files={}
MIME={'html':'text/html; charset=utf-8','js':'application/javascript; charset=utf-8','css':'text/css; charset=utf-8','png':'image/png','jpg':'image/jpeg','webp':'image/webp','mp4':'video/mp4','svg':'image/svg+xml','xml':'application/xml','txt':'text/plain; charset=utf-8','webmanifest':'application/manifest+json'}
for dp,dn,fn in os.walk(pub):
    for f in fn:
        p=os.path.join(dp,f); rel='/'+os.path.relpath(p,pub); b=open(p,'rb').read(); ext=f.rsplit('.',1)[-1]
        b64=base64.b64encode(b).decode(); h=hashlib.sha256((b64+ext).encode()).hexdigest()[:32]
        files[rel]={'hash':h,'size':len(b),'type':MIME[ext],'b64':b64}
worker=open('worker.js').read()
code="""async () => {
const FILES=%s;
const WORKER=%s;
const NAME='patchwork-preview';
const manifest={}; for (const [p,f] of Object.entries(FILES)) manifest[p]={hash:f.hash,size:f.size};
const byHash={}; for (const f of Object.values(FILES)) byHash[f.hash]=f;
const s=await cloudflare.request({method:'POST',path:`/accounts/${accountId}/workers/scripts/${NAME}/assets-upload-session`,body:{manifest}});
let jwt=s.result.jwt; const buckets=s.result.buckets||[]; let uploaded=0;
for (const bucket of buckets){ const form=new FormData(); for (const h of bucket){ const f=byHash[h]; form.append(h,new Blob([f.b64],{type:f.type}),h); uploaded++; }
  const u=await cloudflare.request({method:'POST',path:`/accounts/${accountId}/workers/assets/upload`,query:{base64:true},headers:{Authorization:`Bearer ${jwt}`},body:form});
  if (u.result && u.result.jwt) jwt=u.result.jwt; }
const metadata={main_module:'worker.js',compatibility_date:'2026-11-01',bindings:[{type:'assets',name:'ASSETS'}],
  assets:{jwt,config:{html_handling:'drop-trailing-slash',not_found_handling:'none',run_worker_first:true}}};
const form=new FormData(); form.append('metadata',new Blob([JSON.stringify(metadata)],{type:'application/json'}));
form.append('worker.js',new Blob([WORKER],{type:'application/javascript+module'}),'worker.js');
const put=await cloudflare.request({method:'PUT',path:`/accounts/${accountId}/workers/scripts/${NAME}`,body:form});
const sub=await cloudflare.request({method:'POST',path:`/accounts/${accountId}/workers/scripts/${NAME}/subdomain`,body:{enabled:true,previews_enabled:false}});
const routes=await cloudflare.request({method:'GET',path:`/accounts/${accountId}/workers/domains`,query:{service:NAME}});
return {files:Object.keys(FILES).length,buckets:buckets.length,uploaded,put_success:put.success,etag:put.result&&put.result.etag,modified:put.result&&put.result.modified_on,subdomain:sub.result,custom_domains_on_this_worker:(routes.result||[]).length};
}""" % (json.dumps(files), json.dumps(worker))
open('deploy-code.js','w').write(code)
print(len(code), len(files))
