const UP='https://patchwork.grok.me', D='patchworkslc.com';
const ROBOTS=`User-agent: *\nAllow: /\n\nSitemap: https://${D}/sitemap.xml\n`;
const SITEMAP=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://${D}/</loc><lastmod>2026-10-27</lastmod></url>\n</urlset>\n`;
function decodeCf(hex){const k=parseInt(hex.substr(0,2),16);let s='';for(let i=2;i<hex.length;i+=2)s+=String.fromCharCode(parseInt(hex.substr(i,2),16)^k);return s;}
export default { async fetch(req){
  const u=new URL(req.url);
  if(u.hostname==='www.'+D) return Response.redirect(`https://${D}${u.pathname}${u.search}`,301);
  if(u.pathname==='/robots.txt') return new Response(ROBOTS,{headers:{'content-type':'text/plain'}});
  if(u.pathname==='/sitemap.xml') return new Response(SITEMAP,{headers:{'content-type':'application/xml'}});
  const r=await fetch(UP+u.pathname+u.search,{method:req.method,headers:{'user-agent':req.headers.get('user-agent')||'','accept':req.headers.get('accept')||'*/*'},redirect:'manual'});
  const h=new Headers(r.headers); h.delete('x-robots-tag'); h.delete('set-cookie'); h.delete('content-length'); h.delete('content-encoding');
  const loc=h.get('location'); if(loc) h.set('location',loc.replaceAll('patchwork.grok.me',D));
  const ct=h.get('content-type')||'';
  if(!ct.includes('text/html')) return new Response(r.body,{status:r.status,headers:h});
  let t=await r.text();
  t=t.replaceAll('https://patchwork.grok.me',`https://${D}`).replaceAll('patchwork.grok.me',D);
  t=t.replace(/\/cdn-cgi\/l\/email-protection#([0-9a-f]+)/g,(m,x)=>'mailto:'+decodeCf(x));
  t=t.replace(/<a([^>]*)class="__cf_email__"[^>]*data-cfemail="([0-9a-f]+)"[^>]*>\[email&#160;protected\]<\/a>/g,(m,a,x)=>decodeCf(x));
  t=t.replace(/<script[^>]*email-decode\.min\.js[^>]*><\/script>/g,'');
  if(!/rel="canonical"/.test(t)) t=t.replace('</head>',`<link rel="canonical" href="https://${D}${u.pathname}"/></head>`);
  return new Response(t,{status:r.status,headers:h});
}};
