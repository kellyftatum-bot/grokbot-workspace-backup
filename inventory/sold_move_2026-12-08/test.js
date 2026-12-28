const fs=require('fs');
const src=fs.readFileSync('MoveSoldRows.gs','utf8');
eval(src+`
;globalThis.__f={planTab_,STORE_TABS,formatPlan_};`);
const d=JSON.parse(fs.readFileSync('data.json'));
const serials={};
d.sold.forEach(r=>r.forEach(v=>{const s=String(v).trim().toLowerCase(); if(s) serials[s]=true;}));
const plans=__f.STORE_TABS.map(def=>{const p=__f.planTab_(def,d[def.name],serials);p.tab=def.name;return p;});
console.log(__f.formatPlan_(plans));
console.log(JSON.stringify(plans.flatMap(p=>p.moves.map(m=>[p.tab,m.row,m.out])),null,0));
// idempotency: pending mode finds same rows
