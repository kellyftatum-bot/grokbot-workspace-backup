// node make-deploy.mjs [SKILL_APPLICATION_ID]  -> writes deploy.js (body for the Cloudflare MCP `execute` tool). Does not deploy.
import { readFileSync, writeFileSync } from "node:fs";
const code = readFileSync(new URL("./worker.js", import.meta.url), "utf8");
const skill = process.argv[2] || "";
const out = `async () => { const accountId="a288af43db93bdcf70073a55c7f5feea"; const name="alexa-relay"; const code=${JSON.stringify(code)};
const bindings=${JSON.stringify(skill ? [{ type: "plain_text", name: "SKILL_APPLICATION_ID", text: skill }] : [])};
const metadata={main_module:"worker.js",compatibility_date:"2026-10-01",bindings,keep_bindings:["secret_text"],observability:{enabled:true}}; const b=\`--F\${Date.now()}\`; const body=[\`--\${b}\`,'Content-Disposition: form-data; name="metadata"','Content-Type: application/json','',JSON.stringify(metadata),\`--\${b}\`,'Content-Disposition: form-data; name="worker.js"; filename="worker.js"','Content-Type: application/javascript+module','',code,\`--\${b}--\`].join("\\r\\n");
const up=await cloudflare.request({method:"PUT",path:\`/accounts/\${accountId}/workers/scripts/\${name}\`,body,contentType:\`multipart/form-data; boundary=\${b}\`,rawBody:true});
const en=await cloudflare.request({method:"POST",path:\`/accounts/\${accountId}/workers/scripts/\${name}/subdomain\`,body:{enabled:true,previews_enabled:false}});
const sd=await cloudflare.request({method:"GET",path:\`/accounts/\${accountId}/workers/subdomain\`});
return {up:{success:up.success,errors:up.errors},en:{success:en.success,errors:en.errors},sd:sd.result,sderr:sd.errors,endpoint:sd.result&&sd.result.subdomain?\`https://\${name}.\${sd.result.subdomain}.workers.dev/alexa\`:null};}
`;
writeFileSync(new URL("./deploy.js", import.meta.url), out);
console.log("wrote deploy.js", skill ? "(with skill id)" : "(no skill id: Worker will reject all Alexa requests)");
