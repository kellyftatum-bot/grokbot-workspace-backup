'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase();
const params=new URLSearchParams(location.search),family=params.get('family')||'reference';
const collection=params.get('collection')||'',country=params.get('country')||'';
const caseCollections={bia:'BIA precedent','bia-unpublished':'Unpublished BIA decisions',scotus:'U.S. Supreme Court',circuits:'Federal circuit courts',districts:'Federal district courts',aao:'AAO non-precedent decisions'};
const sourceNames={...caseCollections,'district-courts':'Federal district courts','circuit-courts':'Federal circuit courts',usc:'U.S. Code',cfr:'CFR · Immigration',ecfr:'eCFR · All titles'};
const source=collection==='districts'?'district-courts':collection||params.get('source')||'';
const statuteHelp=source==='ecfr'?'Search by section, title, or words. Try “28 CFR 16.3” or “28 CFR requests”. Title 35 is reserved. Check the date on each printing.':'Choose U.S. Code or eCFR to search all titles. Try “28 USC 1404” or “28 CFR 16.3”.';
const sourceChoice=collection||(source==='district-courts'?'districts':source);
let next=null,busy=false,mode='browse',home=null,searchCursor=null,searchBackend=null,nextRank=0;
function readerLink(url){const target=new URL(url,location.origin);if(target.pathname==='/reader')target.searchParams.set('return',location.pathname+location.search);return target.pathname+target.search+target.hash;}
function loadError(error){$('library-status').textContent=error.message;$('retry').hidden=false;}
$('retry').onclick=()=>{busy=true;history.replaceState(null,'');try{sessionStorage.removeItem('passim:return-to-library');}catch{}location.reload();};
function saveLibrary(){
 if(mode!=='search'||busy)return;
 const view={results:$('results').innerHTML,examples:$('examples').innerHTML,title:$('library-title').textContent,description:$('library-description').textContent,label:$('search-label').textContent,crumbs:$('library-breadcrumbs').innerHTML,filters:$('applied-filters').innerHTML,status:$('library-status').textContent,next,nextRank,searchCursor,searchBackend,y:scrollY};
 try{history.replaceState({libraryView:view},'');sessionStorage.setItem('passim:library-view',JSON.stringify({url:location.pathname+location.search,view}));}catch{/* Navigation remains available if browser storage is full. */}
}
window.addEventListener('pagehide',saveLibrary);
document.addEventListener('click',event=>{if(event.target.closest('a'))saveLibrary();});
const titles={reference:'Reference materials',case:'Cases',statute:'Federal statutes and regulations',code:'State and criminal codes'};
const linkParams=values=>'/?'+new URLSearchParams({family,...values});
function crumbs(items){$('library-breadcrumbs').innerHTML=items.map((b,i)=>`<a href="${esc(b.url)}"${i===items.length-1?' aria-current="page"':''}>${esc(b.label)}</a>`).join('<span aria-hidden="true">/</span>');renderFilters({breadcrumbs:items});}
function renderFilters({breadcrumbs=[],scope=''}={}){
 const labels={year:params.get('year')==='0'?'Date not recorded':`Year ${params.get('year')}`,volume:params.get('volume')==='0'?'Other citations':`Volume ${params.get('volume')}`,country};
 for(const key of ['collection','court','subject']){
  const crumb=breadcrumbs.find(b=>{const p=new URL(b.url,location.origin).searchParams;return p.has(key)&&p.get(key)===params.get(key)&&!p.has('q');});
  labels[key]=crumb?.label||((key==='court'||key==='subject')&&scope?scope.split(' · ')[0]:'')||{collection:caseCollections[collection]||scope||'Selected collection',court:'Selected court',subject:'AAO subject'}[key];
 }
 labels.source=sourceNames[source]||$('source-filter').selectedOptions[0]?.textContent||'Selected source';
 const active=['collection','source','court','subject','volume','year','country'].filter(key=>params.has(key)&&params.get(key)!=='');
 $('applied-filters').hidden=!active.length;
 $('applied-filters').innerHTML=active.map(key=>{
  const next=new URLSearchParams(params);next.delete(key);
  if(key==='collection'||key==='source')for(const child of ['collection','source','court','subject','volume','year','parent'])next.delete(child);
  return `<a class="filter-chip" href="/?${esc(next)}" aria-label="Remove filter: ${esc(labels[key])}">${esc(labels[key])}<span aria-hidden="true"> ×</span></a>`;
 }).join('')+(active.length?`<a class="clear-filters" href="${esc(linkParams(params.get('q')?{q:params.get('q')}:{}))}">Clear filters</a>`:'');
}
function documentItem(r){return `<article class="result browse-item"><div><p class="eyebrow">${r.year?esc(r.year):esc(r.citation||'')}${!r.year&&r.date?' · '+esc(r.date):''}</p><h2><a href="${esc(readerLink(r.url))}">${esc(r.title)}</a></h2></div><span class="item-action">${r.children?`${r.children} ${r.children===1?'section':'sections'} →`:'Read →'}</span></article>`;}
function countryDirectory(data){return `<section class="country-directory"><label for="country-filter">Find a country or report area</label><input id="country-filter" type="search" placeholder="e.g. Mexico" autocomplete="off"><p id="country-status" class="small" role="status"></p><div id="country-list" class="country-list">${data.countries.map(c=>`<a href="${esc(c.url)}" data-country="${esc(fold([c.name,...(c.searchNames||[])].join(' ')))}">${esc(c.name)}<span>${c.count} reports</span></a>`).join('')}</div>${data.otherReportsURL?`<a class="open-source" href="${esc(data.otherReportsURL)}">Regional and other report material →</a>`:''}</section>`;}
function bindCountries(){const input=$('country-filter');if(!input)return;input.oninput=()=>{let shown=0;for(const a of $('country-list').children){a.hidden=!a.dataset.country.includes(fold(input.value.trim()));if(!a.hidden)shown++;}$('country-status').textContent=shown?`${shown} ${shown===1?'country or report area':'countries and report areas'}`:'No matching country or report area.';};input.oninput();}
function renderHome(data){
 $('browse').innerHTML=`<div class="collection-sections">${data.groups.map(g=>`<section class="collection-section"><p class="eyebrow">${g.id==='countries'?'BY COUNTRY':'BY COLLECTION'}</p><h2>${esc(g.title)}</h2><p>${esc(g.description)}</p>${g.id==='countries'?`<a class="browse-countries" href="${linkParams({view:'countries'})}">Browse ${data.countries.length} countries and report areas →</a><p class="collection-note">Human rights · Religious freedom · Trafficking in persons</p>`:g.collections.map((c,i)=>`${i===5?'<details class="other-collections"><summary>More collections</summary>':''}<a class="collection-link" href="${esc(c.url)}"><span>${esc(c.title)}</span><small>${c.count.toLocaleString()} entries <span aria-hidden="true">→</span></small></a>${i===g.collections.length-1&&i>=5?'</details>':''}`).join('')}</section>`).join('')}</div>`;
}
async function get(url){const r=await fetch(url);const data=await r.json();if(!r.ok)throw Error(data.detail||'The library could not load. Please retry.');return data;}
async function browseBIA(append=false){
 mode='browse';busy=true;$('more').hidden=true;$('library-status').textContent='Loading BIA precedent…';
 try{
  const data=await get('/api/bia/collections?'+new URLSearchParams({... (params.has('volume')?{volume:params.get('volume')}:{}),offset:append?next:0}));
  crumbs(data.breadcrumbs);$('library-title').textContent=data.title;$('library-description').textContent='Published I&N decisions from the Board, Attorney General, and historical agency officials. Browse by reporter volume or search within this collection.';$('search-label').textContent=params.has('volume')?`Search Volume ${params.get('volume')}`:'Search BIA precedent';
  if(!append)$('browse').innerHTML=data.volumes?`<section class="collection-section"><h2>Reporter volumes</h2><div class="volume-list">${data.volumes.map(v=>`<a class="collection-link" href="${esc(v.url)}"><span>${esc(v.title)}</span><small>${v.count} decisions →</small></a>`).join('')}</div></section><h2>Recent decisions</h2>`:'';
  $('browse').insertAdjacentHTML('beforeend',data.items.map(documentItem).join(''));next=data.next;$('more').hidden=next===null;$('library-status').textContent=`${data.total.toLocaleString()} decisions available${params.has('volume')?' · Reporter page order':''}`;
 }catch(e){loadError(e);}finally{busy=false;}
}
async function browseSCOTUS(append=false){
 mode='browse';busy=true;$('more').hidden=true;$('library-status').textContent='Loading Supreme Court decisions…';
 try{
  const data=await get('/api/scotus/collections?'+new URLSearchParams({... (params.has('year')?{year:params.get('year')}:{}),offset:append?next:0}));
  crumbs(data.breadcrumbs);$('library-title').textContent=data.title;$('library-description').textContent='Browse the decisions in this library by decision year, or search within the collection. A decision may include a syllabus and multiple opinions.';$('search-label').textContent=params.has('year')?`Search decisions from ${params.get('year')==='0'?'unknown dates':params.get('year')}`:'Search Supreme Court decisions';
  if(!append)$('browse').innerHTML=data.years?`<section class="collection-section"><h2>Decision years</h2><div class="volume-list">${data.years.slice(0,20).map(v=>`<a class="collection-link" href="${esc(v.url)}"><span>${esc(v.title)}</span><small>${v.count} decisions →</small></a>`).join('')}</div>${data.years.length>20?`<details><summary>Earlier decision years</summary><div class="volume-list">${data.years.slice(20).map(v=>`<a class="collection-link" href="${esc(v.url)}"><span>${esc(v.title)}</span><small>${v.count} decisions →</small></a>`).join('')}</div></details>`:''}</section><h2>Recent decisions in this library</h2>`:'';
  $('browse').insertAdjacentHTML('beforeend',data.items.map(documentItem).join(''));next=data.next;$('more').hidden=next===null;$('library-status').textContent=`${data.total.toLocaleString()} decisions available${params.has('year')?' · Newest first':''}`;
 }catch(e){loadError(e);}finally{busy=false;}
}
async function browseUnpublishedBIA(append=false){
 mode='browse';busy=true;$('more').hidden=true;$('library-status').textContent='Loading unpublished BIA decisions…';
 try{
  const data=await get('/api/bia-unpublished/collections?'+new URLSearchParams({...(params.has('year')?{year:params.get('year')}:{}),...(append&&next?{after:next}:{})}));
  crumbs(data.breadcrumbs);$('library-title').textContent=data.title;$('library-description').textContent='Browse by decision year. Each page shows the current available text and links to its original source. Unpublished decisions are not binding precedent.';
  $('search-label').textContent=`Search ${data.title}`;
  if(!append)$('browse').innerHTML=data.years?`<section class="collection-section"><h2>Decision years</h2><div class="volume-list">${data.years.map(y=>`<a class="collection-link" href="${esc(y.url)}"><span>${esc(y.title)}</span><small>${y.count.toLocaleString()} decisions →</small></a>`).join('')}</div></section><h2>Recent decisions</h2>`:'';
  $('browse').insertAdjacentHTML('beforeend',data.items.map(documentItem).join(''));next=data.next;$('more').hidden=next===null;$('library-status').textContent=`${data.total.toLocaleString()} decisions available${params.has('year')?' · Newest first':''}`;
 }catch(e){loadError(e);}finally{busy=false;}
}
async function browseCircuits(append=false){
 const district=collection==='districts';
 mode='browse';busy=true;$('more').hidden=true;$('library-status').textContent=district?'Loading district court decisions…':'Loading circuit court decisions…';
 try{
  const data=await get(`/api/${district?'districts':'circuits'}/collections?`+new URLSearchParams({...(params.has('court')?{court:params.get('court')}:{}),... (params.has('year')?{year:params.get('year')}:{}),offset:append?next:0}));
  crumbs(data.breadcrumbs);$('library-title').textContent=data.title;$('library-description').textContent=district?'Choose a district court and decision year, or search within the selected collection.':'Choose a circuit, then a decision year, or search within the selected collection.';$('search-label').textContent=`Search ${data.title}`;
  if(!append)$('browse').innerHTML=data.courts?`<section class="collection-section"><h2>${district?'Choose a district court':'Choose a circuit'}</h2>${district?'<label for="court-filter">Find a court</label><input id="court-filter" type="search" placeholder="e.g. New York, Texas"><div id="court-list">':''}${data.courts.map(c=>`<a class="collection-link" href="${esc(c.url)}"><span>${esc(c.title)}</span><small>${c.count.toLocaleString()} ${c.count===1?'decision':'decisions'} →</small></a>`).join('')}${district?'</div>':''}</section>`:data.years?`<section class="collection-section"><h2>Decision years</h2><div class="volume-list">${data.years.slice(0,20).map(v=>`<a class="collection-link" href="${esc(v.url)}"><span>${esc(v.title)}</span><small>${v.count} decisions →</small></a>`).join('')}</div>${data.years.length>20?`<details><summary>Earlier decision years</summary><div class="volume-list">${data.years.slice(20).map(v=>`<a class="collection-link" href="${esc(v.url)}"><span>${esc(v.title)}</span><small>${v.count} decisions →</small></a>`).join('')}</div></details>`:''}</section><h2>Recent decisions in this library</h2>`:'';
  const filter=$('court-filter');if(filter)filter.oninput=()=>{for(const a of $('court-list').children)a.hidden=!fold(a.textContent).includes(fold(filter.value.trim()));};
  $('browse').insertAdjacentHTML('beforeend',data.items.map(documentItem).join(''));next=data.next;$('more').hidden=next===null;$('library-status').textContent=`${data.total.toLocaleString()} decisions available${params.has('year')?' · Newest first':''}`;
 }catch(e){loadError(e);}finally{busy=false;}
}
async function browseAAO(append=false){
 mode='browse';busy=true;$('more').hidden=true;$('library-status').textContent='Loading AAO decisions…';
 try{
  const data=await get('/api/aao/collections?'+new URLSearchParams({...(params.get('subject')?{subject:params.get('subject')}:{}),...(params.has('year')?{year:params.get('year')}:{}),offset:append?next:0}));
  crumbs(data.breadcrumbs);$('library-title').textContent=data.title;$('library-description').textContent='Non-precedent decisions of the Administrative Appeals Office. Choose a subject and year, or search within this collection. Subjects follow the USCIS source folders.';$('search-label').textContent=`Search ${data.title}`;
  if(!append)$('browse').innerHTML=data.subjects?`<section class="collection-section"><h2>Choose a subject</h2><label for="subject-filter">Find a subject</label><input id="subject-filter" type="search" placeholder="e.g. national interest, waiver, H-1B"><div id="subject-list">${data.subjects.map(c=>`<a class="collection-link" href="${esc(c.url)}" data-subject="${esc(fold(c.title))}"><span>${esc(c.title)}</span><small>${c.count.toLocaleString()} decisions →</small></a>`).join('')}</div></section>`:data.years?`<section class="collection-section"><h2>Decision years</h2><div class="volume-list">${data.years.map(v=>`<a class="collection-link" href="${esc(v.url)}"><span>${esc(v.title)}</span><small>${v.count.toLocaleString()} decisions →</small></a>`).join('')}</div></section><h2>Recent decisions</h2>`:'';
  const filter=$('subject-filter');if(filter)filter.oninput=()=>{for(const a of $('subject-list').children)a.hidden=!a.dataset.subject.includes(fold(filter.value.trim()));};
  $('browse').insertAdjacentHTML('beforeend',data.items.map(documentItem).join(''));next=data.next;$('more').hidden=next===null;$('library-status').textContent=`${data.total.toLocaleString()} decisions available${params.has('year')?' · Newest first':''}`;
 }catch(e){loadError(e);}finally{busy=false;}
}
async function browse(append=false){
 busy=true;$('more').hidden=true;$('library-status').textContent='Loading the collection…';
 try{
  if(country){
   const data=await get('/api/collections?'+new URLSearchParams({country}));crumbs(data.breadcrumbs);$('library-title').textContent=country;$('library-description').textContent='Choose a report series and year. The newest available edition appears first.';$('search-label').textContent=`Search reports for ${country}`;
   $('browse').innerHTML=data.series.map(s=>`<section class="report-series"><div class="series-heading"><h2>${esc(s.title)}</h2><span>${s.items.length} available reports</span></div>${documentItem(s.items[0])}${s.items.length>1?`<details class="older-editions"><summary>More years and reports (${s.items.length-1})</summary>${s.items.slice(1).map(documentItem).join('')}</details>`:''}</section>`).join('');
  }else if(collection){
   const data=await get('/api/collections?'+new URLSearchParams({collection,...(params.get('parent')?{parent:params.get('parent')}:{}),offset:append?next:0}));crumbs(data.breadcrumbs);$('library-title').textContent=data.title;$('library-kicker').textContent='COLLECTION';$('library-description').textContent=data.readerURL?'Browse the sections below, or open this source.':'Choose a section or source to begin reading.';$('search-label').textContent=`Search ${data.breadcrumbs[1].label}`;
   if(!append)$('browse').innerHTML=data.readerURL?`<a class="open-source" href="${esc(readerLink(data.readerURL))}">Open this source in the reader ↗</a>`:'';
   $('browse').insertAdjacentHTML('beforeend',data.items.map(documentItem).join(''));next=data.next;$('more').hidden=next===null;$('library-status').textContent=`${data.total.toLocaleString()} ${params.has('parent')?'sections':['uscis_pm','fam'].includes(collection)?'volumes':'sources at this level'}`;
  }else{
   home=await get('/api/collections');
   if(params.get('view')==='countries'){crumbs([{label:'Reference library',url:'/?family=reference'},{label:'Country conditions',url:linkParams({view:'countries'})}]);$('library-title').textContent='Country conditions';$('library-description').textContent='Choose a country to see its human rights, religious freedom, and trafficking reports.';$('search-form').hidden=true;$('browse').innerHTML=countryDirectory(home);bindCountries();}
   else renderHome(home);
  }
  if(!collection)$('library-status').textContent='';
 }catch(e){loadError(e);}finally{busy=false;}
}
async function search(append=false){
 mode='search';busy=true;$('more').hidden=true;$('browse').replaceChildren();$('library-status').textContent='Searching the library…';
 const query=new URLSearchParams({q:params.get('q')||'',family,source,country,after:append&&!searchCursor?next||'0':'0',after_rank:append?nextRank:0,...(append&&searchCursor?{cursor:searchCursor}:{}),...(append&&searchBackend==='postgres'?{search_mode:'keyword'}:{})});
 if(family==='case')for(const key of ['subject','court','volume','year'])if(params.has(key))query.set(key,params.get(key));
 try{
  const data=await get('/api/library?'+query);
  if(!append){
   $('results').replaceChildren();$('library-title').textContent='Search results';
   const scope=data.scope||sourceNames[source]||titles[family];
   $('search-label').textContent=`Search ${scope}`;$('library-description').textContent=family==='statute'?statuteHelp:`Results within ${scope}.`;
   const browseParams=new URLSearchParams(params);browseParams.delete('q');
   crumbs([{label:titles[family]||'Research library',url:linkParams({})},...(collection||country||source?[{label:scope,url:'/?'+browseParams}]:[]),{label:'Search results',url:location.pathname+location.search}]);
   renderFilters({scope});
  }
  $('results').insertAdjacentHTML('beforeend',data.results.map(r=>`<article class="result"><p class="eyebrow">${r.collectionPath?.length?r.collectionPath.map(p=>`<a href="${esc(p.url)}">${esc(p.label)}</a>`).join(' / '):esc(r.sourceLabel||sourceNames[r.source]||r.source)} ${r.date?'· '+esc(r.date.slice(0,10)):''}</p><h2><a href="${esc(readerLink(`/reader?doc=${encodeURIComponent(r.id)}`))}">${esc(r.title||r.citation||'Untitled source')}</a></h2><p>${esc(r.citation)}</p></article>`).join(''));
  nextRank=data.nextRank||0;searchCursor=data.nextCursor||null;searchBackend=data.backend||null;next=data.next||searchCursor;$('more').hidden=!next;
  $('library-status').textContent=$('results').children.length?`${$('results').children.length} results shown${searchBackend==='vespa'?' · Best matches first':searchBackend==='postgres'?' · Keyword results':''}${next?' · More available':''}${data.rankedWindowLimited&&!next?' · Refine your search for more matches':''}`:'No matching sources. Try different words or broaden the collection.';
 }catch(e){loadError(e);}finally{busy=false;}
}
$('query').value=params.get('q')||'';$('source-controls').hidden=!['case','statute','code'].includes(family);
$('library-title').textContent=titles[family]||'Research library';$('search-label').textContent=country?`Search reports for ${country}`:collection?'Search this collection':`Search ${titles[family]?.toLowerCase()||'the library'}`;
if(family!=='reference')$('library-description').textContent=family==='statute'?statuteHelp:'Search by title, citation, or words in the source.';
for(const a of document.querySelectorAll('[data-family]'))if(a.dataset.family===family)a.setAttribute('aria-current','page');
$('search-form').onsubmit=e=>{
 e.preventDefault();const choice=$('source-filter').value,values={q:$('query').value};
 if(family==='case'){
  if(caseCollections[choice])values.collection=choice;else if(choice)values.source=choice;
  if(choice===sourceChoice)for(const key of ['volume','year','court','subject'])if(params.has(key))values[key]=params.get(key);
 }else{
  if(collection)values.collection=collection;if(country)values.country=country;if(choice&&!collection)values.source=choice;
 }
 location.assign(linkParams(values));
};
$('more').onclick=()=>{if(!busy)(mode==='search'?search(true):family==='case'&&collection==='bia-unpublished'?browseUnpublishedBIA(true):family==='case'&&collection==='bia'?browseBIA(true):family==='case'&&collection==='scotus'?browseSCOTUS(true):family==='case'&&['circuits','districts'].includes(collection)?browseCircuits(true):family==='case'&&collection==='aao'?browseAAO(true):browse(true));};
async function setupFilters(){
 let choices=[],label='Collection',all='All sources',selected=sourceChoice;
 if(family==='case'){choices=Object.entries(caseCollections).map(([code,name])=>({code,name}));all='General case law';}
 if(family==='statute'){choices=[{code:'usc',name:'U.S. Code · All titles and appendices'},{code:'cfr',name:'CFR · Immigration'},{code:'ecfr',name:'eCFR · All titles'}];all='All federal law';}
 if(family==='code'){
  label='Jurisdiction';all='All jurisdictions';
  try{choices=await get('/api/jurisdictions');}catch{/* The current filter remains available on directory failure. */}
 }
 const match=choices.find(r=>[r.code,r.name].some(v=>v.toLowerCase()===selected.toLowerCase()));
 if(match)selected=match.code;
 else if(selected)choices.push({code:selected,name:sourceNames[selected]||selected});
 $('source-label').textContent=label;
 $('source-filter').innerHTML=`<option value="">${all}</option>`+choices.map(r=>`<option value="${esc(r.code)}">${esc(r.name)}</option>`).join('');
 $('source-filter').value=selected;
 $('source-filter').onchange=()=> $('search-form').requestSubmit();
 renderFilters();
}
(async()=>{try{
 await setupFilters();
 let saved=history.state?.libraryView;
 try{const returning=sessionStorage.getItem('passim:return-to-library');if(returning===location.pathname+location.search){const stored=JSON.parse(sessionStorage.getItem('passim:library-view'));if(stored?.url===returning)saved=stored.view;sessionStorage.removeItem('passim:return-to-library');}}catch{}
 if(saved){
  mode='search';next=saved.next;nextRank=saved.nextRank;searchCursor=saved.searchCursor;searchBackend=saved.searchBackend;
  $('results').innerHTML=saved.results;$('examples').innerHTML=saved.examples||'';$('library-title').textContent=saved.title;$('library-description').textContent=saved.description;$('search-label').textContent=saved.label;$('library-breadcrumbs').innerHTML=saved.crumbs;$('library-status').textContent=saved.status;$('more').hidden=!next;
  if(saved.filters!==undefined){$('applied-filters').innerHTML=saved.filters;$('applied-filters').hidden=!saved.filters;}
  requestAnimationFrame(()=>scrollTo(0,saved.y));return;
 }
 const status=await get('/api/status');if(status.mode==='corpus'){
  if(family==='case'&&collection==='bia-unpublished'&&!params.get('q'))await browseUnpublishedBIA();
  else if(family==='case'&&collection==='bia'&&!params.get('q'))await browseBIA();
  else if(family==='case'&&collection==='scotus'&&!params.get('q'))await browseSCOTUS();
  else if(family==='case'&&['districts','circuits'].includes(collection)&&!params.get('q'))await browseCircuits();
  else if(family==='case'&&collection==='aao'&&!params.get('q'))await browseAAO();
  else if(family==='case'&&!collection&&!params.get('q')&&!params.get('source')){
   $('browse').innerHTML='<section class="collection-section"><h2>Browse a collection</h2><a class="collection-link" href="/?family=case&collection=bia"><span>BIA precedent</span><small>Browse I&N Decisions →</small></a><a class="collection-link" href="/?family=case&collection=bia-unpublished"><span>Unpublished BIA decisions</span><small>Browse by decision year →</small></a><a class="collection-link" href="/?family=case&collection=scotus"><span>Supreme Court</span><small>Browse by decision year →</small></a><a class="collection-link" href="/?family=case&collection=circuits"><span>Circuit courts</span><small>Browse by circuit and decision year →</small></a><a class="collection-link" href="/?family=case&collection=districts"><span>Federal district courts</span><small>Browse by district and decision year →</small></a><a class="collection-link" href="/?family=case&collection=aao"><span>AAO non-precedent decisions</span><small>Browse by subject and decision year →</small></a></section>';
   $('library-status').textContent='Search general case law above, or choose a collection. Unpublished BIA and AAO decisions have their own searches.';
  }
  else if(params.get('q')||family!=='reference'||params.get('source')){if(collection||country)crumbs([{label:family==='case'?'Cases':'Reference library',url:family==='case'?'/?family=case':'/?family=reference'},{label:country||'Collection',url:linkParams(country?{country}:{collection})},{label:'Search results',url:location.pathname+location.search}]);await search();}
  else await browse();
 }else $('library-status').textContent='The corpus connection is not configured. Source studies are available below.';
 const examples=await get('/api/examples');$('examples').innerHTML=examples.map(d=>`<a href="${esc(readerLink(`/reader?doc=${encodeURIComponent(d.id)}`))}">${esc(d.title)}<small>${esc(d.kind)}</small></a>`).join('');
}catch(e){loadError(e);}})();
