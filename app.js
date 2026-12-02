const samples=window.BROS_COLLECTION.samples;
const singles=window.BROS_COLLECTION.singles;
const records=samples;
const archiveOrder=records.slice().sort((a,b)=>Number(a.num)-Number(b.num));
const hero=records.find(r=>r.num==='005');
const pic=r=>'art/'+r.num+'.webp';
const jpgFile=r=>'jpg/boner-bros-'+r.num+'.jpg';
const jpgName=r=>'boner-bros-'+r.num+'.jpg';
const jpgLink=(r,cls='button outline')=>`<a class="${cls}" href="${jpgFile(r)}" download="${jpgName(r)}">DOWNLOAD JPG ↓</a>`;
const safe=(x='')=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const main=document.querySelector('main');
const href=r=>r.edition==='1/1'?'#one-of-one/'+r.num:'#portrait/'+r.num;
const card=r=>`<a class="card" href="${href(r)}"><img src="${pic(r)}" width="420" height="420" alt="${safe(r.name)} BONER BROS portrait" loading="lazy"><div class="card-info"><strong>${safe(r.name)}</strong><span class="card-id">${r.edition==='1/1'?'FEATURED':'#'+r.num}<span class="arrow" aria-hidden="true">↗</span></span></div></a>`;
const pressImage=(r,eager=false)=>`<div class="press-image"><img src="${pic(r)}" width="420" height="420" alt="${safe(r.name)} BONER BROS portrait"${eager?' fetchpriority="high"':' loading="lazy"'}></div>`;
const pressCard=r=>`<a class="press-card" href="${href(r)}">${pressImage(r)}<div><span>FILE ${r.num}</span><strong>${safe(r.setting)}</strong><span aria-hidden="true">↗</span></div></a>`;
const home=()=>`
<div class="shell bro-home">
 <div class="press-register"><span><i></i> HARD MONEY ASSETS</span><span>VOL. 01 &nbsp; / &nbsp; EST. 2026</span></div>
 <section class="press-lead" aria-labelledby="press-title">
  <div class="press-copy">
   <p class="press-label">FIGURES IN STONE &nbsp; / &nbsp; FREE PFPS</p>
   <h1 id="press-title"><span class="press-boner">BONER</span> <span class="press-bros">BROS</span></h1>
   <p class="press-intro">Hard money has a face. It wears sunglasses.</p>
   <p class="press-label">Free profile pictures for $BONER holders. Pick your BRO and make it yours.</p>
   <nav class="press-index" aria-label="Collection index">
    <a href="#archive" class="press-index-main"><span class="press-number">${records.length}</span><span class="press-index-text"><strong>FILES</strong><small>FINAL: #251–#333</small></span><span class="press-arrow" aria-hidden="true">↗</span></a>
    <a href="#featured" class="press-index-solo"><span class="press-number">3</span><span class="press-index-text"><strong>FEATURED</strong><small>ONE RANDOM BRAND</small></span><span class="press-arrow" aria-hidden="true">↗</span></a>
   </nav>
   <a class="press-preview-link" href="#profile-preview">TRY A PORTRAIT ON X ↗</a>
  </div>
  <a href="${href(hero)}" class="press-feature" aria-label="Open file ${hero.num}: ${safe(hero.name)}">
   ${pressImage(hero,true)}
   <div class="press-caption"><span>FIG. ${hero.num} / ${safe(hero.setting.toUpperCase())}</span><span>OPEN FILE ↗</span></div>
  </a>
 </section>
 <section class="press-section">
  <div class="press-section-title"><div><span class="press-label">01 / FEATURED BRAND</span><h2>${safe(featuredBrand.name)}.</h2></div><a href="#featured" class="press-link">VIEW FEATURED ↗</a></div>
  <div class="press-grid">${featuredBrand.portraits.map(pressCard).join('')}</div>
 </section>
 <div class="press-colophon"><span>FREE TO USE</span><a href="#downloads">CC0 / JPG DOWNLOADS ↗</a><a href="#notes">STUDIO NOTES ↗</a></div>
</div>`;
const keys=[['stone','Marble'],['glasses','Eyewear'],['outfit','Outfit'],['hair','Hair'],['setting','Background'],['wreath','Wreath'],['expression','Expression']];
const catalog=window.BROS_WARDROBE;
const wardrobeById=new Map(catalog.pieces.map(p=>[p.id,p]));
const brandEntries=Object.entries(catalog.brands).sort((a,b)=>a[1].localeCompare(b[1]));
const tags=r=>(catalog.tags[r.num]||[]).map(id=>wardrobeById.get(id)).filter(Boolean);
const brandPortraits=new Map(brandEntries.map(([id])=>[id,[]]));
for(const r of records)for(const id of new Set(tags(r).map(piece=>piece.brand)))brandPortraits.get(id)?.push(r);
const eligibleBrands=brandEntries.filter(([id])=>brandPortraits.get(id).length>=3);
function chooseFeaturedBrand(previousId){
 const choices=eligibleBrands.length>1?eligibleBrands.filter(([id])=>id!==previousId):eligibleBrands;
 const [id,name]=choices[Math.floor(Math.random()*choices.length)];
 const pool=brandPortraits.get(id).slice(),portraits=[];
 for(let i=0;i<3;i++)portraits.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
 return {id,name,portraits};
}
let featuredBrand=chooseFeaturedBrand();
const slogans=[...new Set(catalog.pieces.map(p=>p.slogan).filter(Boolean))].sort();
const accessoryPieces=catalog.pieces.filter(p=>p.category==='Accessories');
const accessoryBrands=new Set(accessoryPieces.map(p=>p.brand));
const accessoryTypes=[...new Set(accessoryPieces.map(p=>p.accessoryType))].sort((a,b)=>a.localeCompare(b));
const accessoryFilter=(key,label,all,entries)=>`<label><span>${label}</span><select name="${key}"><option value="All">${all}</option>${entries.map(([id,name])=>`<option value="${safe(id)}" ${filters[key]===id?'selected':''}>${safe(name)}</option>`).join('')}</select></label>`;
const accessoryFilters=()=>`<fieldset class="accessory-filters"><legend>Accessories</legend>${accessoryFilter('accessoryBrand','Accessory brand','All accessory brands',brandEntries.filter(([id])=>accessoryBrands.has(id)))}${accessoryFilter('accessoryType','Accessory type','All accessory types',accessoryTypes.map(t=>[t,t]))}</fieldset>`;
const selectBrand=()=>`<option value="All">All brands</option>`+brandEntries.map(([id,name])=>`<option value="${id}" ${filters.brand===id?'selected':''}>${safe(name)}</option>`).join('');
const selectPiece=()=>{
 const brand=filters.brand||'All', grouped=new Map();
 for(const p of catalog.pieces){
  if(brand!=='All'&&p.brand!==brand)continue;
  const key=brand==='All'?catalog.brands[p.brand]:p.category;
  if(!grouped.has(key))grouped.set(key,[]);
  grouped.get(key).push(p);
 }
 return `<option value="All">All pieces</option>`+[...grouped].sort(([a],[b])=>a.localeCompare(b)).map(([group,ps])=>`<optgroup label="${safe(group)}">${ps.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(p=>`<option value="${p.id}" ${filters.piece===p.id?'selected':''}>${safe(p.name+(p.tier?' · '+p.tier:''))}</option>`).join('')}</optgroup>`).join('');
};
const pickers=[['edition','Series'],['stone','Marble'],['outfit','Outfit'],['glasses','Eyewear'],['hair','Hair'],['setting','Background'],['wreath','Wreath'],['expression','Expression']];
let filters={},limit=18;
const options=k=>['All',...[...new Set(pfpRecords.map(x=>x[k]).filter(Boolean))].sort((a,b)=>a.localeCompare(b))];
const filterLabels=new Map([...pickers,['brand','Brand'],['piece','Brand piece'],['slogan','Slogan'],['accessoryBrand','Accessory brand'],['accessoryType','Accessory type'],['q','Search']]);
const activeFilters=()=>Object.entries(filters).filter(([k,v])=>filterLabels.has(k)&&v&&v!=='All');
const filterValue=(k,v)=>k==='piece'?(wardrobeById.get(v)?.name||v):k==='brand'||k==='accessoryBrand'?(catalog.brands[v]||v):v;
const activeFilterMarkup=()=>activeFilters().map(([k,v])=>`<button type="button" class="filter-chip" data-remove-filter="${k}" aria-label="Remove ${safe(filterLabels.get(k))} filter">${safe(filterLabels.get(k))}: ${safe(filterValue(k,v))} ×</button>`).join('');
const archive=()=>`<div class="shell archive"><div class="pagehead"><span class="eyebrow">02 / Index</span><h1>The archive.</h1><p>${records.length} free profile pictures. Filter by look to find matches, including featured portraits. Open a portrait to preview it on X or download the JPG. <a class="usage-link" href="#downloads">CC0 &amp; JPG downloads ↗</a></p></div><div class="archive-toolbar"><button class="button outline filter-toggle" id="filter-toggle" type="button" aria-expanded="false" aria-controls="archive-filters"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1.5" y="2.5" width="13" height="11"/><path d="M6 2.5v11"/></svg><span>Filters</span><span class="filter-total" hidden></span></button><button class="button outline shuffle" type="button">SURPRISE ME ↗</button></div><div class="archive-layout"><aside id="archive-filters" class="filter-sidebar" aria-label="Archive filters" hidden><form class="filters" aria-label="Filter portraits"><label class="filter-search"><span>Search the Archive</span><input name="q" type="search" placeholder="Try #010, black marble, KATSU…" value="${safe(filters.q||'')}" maxlength="100" autocomplete="off"></label><label><span>Brand</span><select aria-label="Brand" name="brand">${selectBrand()}</select></label><label><span>Brand piece</span><select aria-label="Brand piece" name="piece">${selectPiece()}</select></label>${accessoryFilter('slogan','Slogan','All slogans',slogans.map(s=>[s,s]))}${pickers.map(([k,label])=>`<label><span>${label}</span><select aria-label="${label}" name="${k}">${options(k).map(o=>`<option ${(filters[k]||'All')===o?'selected':''}>${safe(o)}</option>`).join('')}</select></label>`).join('')}${accessoryFilters()}<button class="button outline" type="reset">CLEAR ALL</button><p class="catalog-help">Find the final #251–#333 under Series → Volume 04, or use Slogan to find tagline gear. Each brand has its own take on all four phrases. Some pieces are catalog designs with no portrait yet.</p></form></aside><section class="archive-results" aria-label="Matching portraits"><div class="active-filters" aria-label="Active filters"></div><p class="count" aria-live="polite"></p><div class="grid result"></div><div class="more"><button type="button" class="button">SHOW MORE</button></div></section></div></div>`;
const featured=()=>`<div class="shell archive"><div class="pagehead"><span class="eyebrow">03 / Featured brand</span><h1>${safe(featuredBrand.name)}</h1><p>Three portraits wearing the same brand, picked at random.</p><div class="portrait-actions"><button type="button" class="button outline" data-featured-reroll>ANOTHER BRAND ↗</button><a class="button outline" href="${safe(filterHref('brand',featuredBrand.id))}">VIEW ALL FROM THIS BRAND ↗</a></div></div><div class="grid single-grid">${featuredBrand.portraits.map(card).join('')}</div></div>`;
const next=(r,d)=>{const a=r.edition==='1/1'?singles:records;return a[(a.indexOf(r)+d+a.length)%a.length]};
const filterHref=(k,v)=>'#archive?'+new URLSearchParams([[k,v]]).toString();
const traitLink=(k,v,label=v)=>`<a class="usage-link" href="${safe(filterHref(k,v))}">${safe(label)}</a>`;
const detail=r=>`<div class="shell detail"><a class="back" href="${r.edition==='1/1'?'#featured':'#archive'}">← BACK TO ${r.edition==='1/1'?'FEATURED':'ARCHIVE'}</a><div class="detail-layout"><figure class="portrait"><img src="${pic(r)}" width="420" height="420" alt="${safe(r.name)} BONER BROS artwork"><figcaption><span class="meta">${r.edition==='1/1'?'FEATURED PORTRAIT':'HARD MONEY ASSET #'+r.num}</span><span class="meta">FREE PFP</span></figcaption></figure><section><span class="eyebrow">${r.edition==='1/1'?'Featured':'BONER BROS'}</span><h1>${safe(r.name)}</h1><p>${safe(r.copy)}</p><div class="portrait-actions"><a class="button pfp-entry" href="${pfpUrl(r)}">PREVIEW ON X ↗</a>${jpgLink(r)}</div><dl class="data">${keys.filter(([k])=>r[k]).map(([k,label])=>`<div><dt>${label.toUpperCase()}</dt><dd>${traitLink(k,r[k])}</dd></div>`).join('')}${tags(r).length?`<div><dt>BRAND PIECES</dt><dd>${tags(r).map(p=>traitLink('brand',p.brand,catalog.brands[p.brand])+' · '+traitLink('piece',p.id,p.name)).join('<br>')}</dd></div>`:''}</dl><nav class="pager" aria-label="Adjacent portraits"><a class="button outline" href="${href(next(r,-1))}">← PREVIOUS</a><a class="button outline" href="${href(next(r,1))}">NEXT →</a></nav></section></div></div>`;
const pfpRecords=[...records,...singles];
const pfpUrl=r=>'#profile-preview/'+r.num;
const preview=r=>`<div class="shell pfp-page">
 <a class="back pfp-back" href="${href(r)}">← BACK TO PORTRAIT</a>
 <div class="pagehead"><span class="eyebrow">BONER BROS / AVATAR FITTING ROOM</span><h1>Try it on X.</h1>
 <p>See the circular crop on a profile and at timeline size. This is a mockup; nothing is posted to X.</p></div>
 <div class="pfp-layout">
  <section class="pfp-controls" aria-label="Preview settings">
   <label for="pfp-pick">BONER BROS portrait</label>
   <select id="pfp-pick"><optgroup label="Archive">${records.map(x=>`<option value="${x.num}" ${x===r?'selected':''}>#${x.num} · ${safe(x.name)}</option>`).join('')}</optgroup><optgroup label="Original 1/1s">${singles.map(x=>`<option value="${x.num}" ${x===r?'selected':''}>${safe(x.name)}</option>`).join('')}</optgroup></select>
   <label for="pfp-name">Display name</label><input id="pfp-name" type="text" maxlength="50" placeholder="BONER BRO" autocomplete="off">
   <label for="pfp-handle">Handle</label><input id="pfp-handle" type="text" maxlength="16" placeholder="@bonerbro" autocomplete="off">
   <fieldset class="pfp-theme"><legend>Preview appearance</legend><label><input type="radio" name="pfp-theme" value="light" checked> Light</label><label><input type="radio" name="pfp-theme" value="dark"> Dark</label></fieldset>
   <a class="button outline pfp-art-link" href="${href(r)}">VIEW PORTRAIT ↗</a>
   ${jpgLink(r,"button pfp-entry pfp-download")}
  </section>
  <section class="pfp-mock" aria-label="X profile mockup" data-preview-theme="light">
   <div class="pfp-profiletop"><span aria-hidden="true">←</span><strong data-pfp-name>BONER BRO</strong><span class="pfp-mock-label">PROFILE PREVIEW</span></div>
   <div class="pfp-banner" aria-hidden="true"><span>BONER BROS</span></div>
   <div class="pfp-profilebody">
    <img class="pfp-avatar pfp-large" src="${pic(r)}" width="132" height="132" alt="${safe(r.name)} circular profile picture">
    <strong class="pfp-profilename" data-pfp-name>BONER BRO</strong><div class="pfp-muted" data-pfp-handle>@bonerbro</div>
    <p>Hard Money Assets.</p>
   </div>
   <div class="pfp-previewlabel">TIMELINE SIZE</div>
   <div class="pfp-post"><img class="pfp-avatar pfp-small" src="${pic(r)}" width="40" height="40" alt="${safe(r.name)} circular timeline avatar"><div><strong data-pfp-name>BONER BRO</strong> <span class="pfp-muted" data-pfp-handle>@bonerbro</span><p>Never go soft.</p></div></div>
  </section>
 </div>
</div>`;
function initPreview(){
 const mock=main.querySelector('.pfp-mock');
 const links=main.querySelectorAll('.pfp-art-link,.pfp-back');
 main.querySelector('#pfp-pick').addEventListener('change',e=>{
  const r=pfpRecords.find(x=>x.num===e.target.value);
  if(!r)return;
  for(const img of mock.querySelectorAll('.pfp-avatar')){
   img.src=pic(r);
   img.alt=r.name+(img.classList.contains('pfp-large')?' circular profile picture':' circular timeline avatar');
  }
  for(const link of links)link.href=href(r);
  const download=main.querySelector('.pfp-download');
  download.href=jpgFile(r);
  download.download=jpgName(r);
  history.replaceState(null,'',pfpUrl(r));
 });
 for(const [field,kind,fallback] of [['#pfp-name','name','BONER BRO'],['#pfp-handle','handle','bonerbro']]){
  main.querySelector(field).addEventListener('input',e=>{
   const typed=e.target.value.trim();
   const value=kind==='handle'?'@'+(typed.replace(/[^a-zA-Z0-9_]/g,'').slice(0,15)||fallback):typed||fallback;
   for(const el of mock.querySelectorAll('[data-pfp-'+kind+']'))el.textContent=value;
  });
 }
 for(const choice of main.querySelectorAll('[name="pfp-theme"]'))choice.addEventListener('change',()=>{
  if(choice.checked)mock.dataset.previewTheme=choice.value;
 });
}
const downloads=()=>`<div class="shell"><div class="pagehead"><span class="eyebrow">BONER BROS / OPEN ARTWORK</span><h1>CC0 &amp; JPGs.</h1><p>Every PFP is free. Download one from its portrait page or grab the whole collection below.</p></div>
 <section class="notes">
  <h2>Download all ${pfpRecords.length} portraits</h2><p>The ZIP includes the ${records.length} Archive portraits, the ${singles.length} original 1/1 portraits, and the CC0 notice.</p>
  <div class="portrait-actions"><a class="button pfp-entry" href="boner-bros-jpg.zip" download>DOWNLOAD ALL JPGS ↓</a><a class="button outline" href="#archive">BROWSE ARCHIVE ↗</a></div>
  <h2>Public domain dedication</h2><p>The original BONER BROS portrait artwork is dedicated to the public domain under <a class="usage-link" rel="license" href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0 Universal</a>, to the extent the collection owner holds copyright and related rights. Copy it, remix it, or use it commercially. No attribution is required.</p>
  <p>CC0 does not grant rights to third-party material or trademarks, including HIMS marks. Reuse does not imply affiliation or endorsement.</p>
  <a class="usage-link" href="CC0.txt">Read the collection’s CC0 notice ↗</a>
 </section></div>`;
const notes=()=>`<div class="shell"><div class="pagehead"><span class="eyebrow">04 / Studio notes</span><h1>About BONER BROS.</h1></div><div class="notes"><h2>The BONER BROS look.</h2><p>Marble faces, sunglasses and a laurel keep the portraits connected. Clothes ordinarily mix brands. The original 1/1 portraits were styled individually. The rest mix and match looks across the archive.</p><h2>About the archive.</h2><p>BONER BROS is a free collection of profile pictures for $BONER holders. The numbered archive closes at 333, with the three original 1/1s still included in the download. Pick a portrait, download the JPG, or remix it into something of your own. No sign-in required. <a class="usage-link" href="#downloads">CC0 &amp; downloads ↗</a></p><a class="button outline" href="#archive">BACK TO THE ARCHIVE ↗</a></div></div>`;
const accessoryFilterKeys=new Set(['accessoryBrand','accessoryType']);
const matchesAccessory=pieces=>{
 const brand=filters.accessoryBrand||'All', type=filters.accessoryType||'All';
 return (brand==='All'&&type==='All')||pieces.some(p=>p.category==='Accessories'
   &&(brand==='All'||p.brand===brand)&&(type==='All'||p.accessoryType===type));
};
const normalizeSearch=value=>String(value||'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const searchable=new Map(pfpRecords.map(r=>[r.num,normalizeSearch([
 r.num,String(Number(r.num)),r.name,...pickers.map(([k])=>r[k]),
 ...tags(r).flatMap(p=>[p.name,catalog.brands[p.brand],p.accessoryType,p.slogan])
].join(' '))]));
function matchesQuery(r,raw){
 const idPattern=/(^|\s)#(\d+)\b/g;
 const ids=[...String(raw).matchAll(idPattern)].map(([,space,num])=>Number(num));
 if(ids.some(id=>id!==Number(r.num)))return false;
 const query=normalizeSearch(String(raw).replace(idPattern,' '));
 if(!query)return true;
 if(/^\d+$/.test(query))return Number(query)===Number(r.num);
 const corpus=searchable.get(r.num);
 return query.split(' ').every(term=>corpus.includes(term));
}
const matched=()=>(activeFilters().length?[...archiveOrder,...singles]:archiveOrder).filter(r=>{
 const pieces=tags(r);
 return matchesAccessory(pieces)&&activeFilters().every(([k,v])=>accessoryFilterKeys.has(k)
   ||(k==='brand'?pieces.some(p=>p.brand===v):k==='piece'?pieces.some(p=>p.id===v)
     :k==='slogan'?pieces.some(p=>p.slogan===v && (!filters.brand||p.brand===filters.brand) && (!filters.piece||p.id===filters.piece) && matchesAccessory([p]))
     :k==='q'?matchesQuery(r,v):v===r[k]));
});
function updateGrid(){
 const shown=matched(),filtered=activeFilters().length>0;
 const maximum=filtered?shown.length:limit;
 main.querySelector('.count').textContent=`${shown.length} / ${filtered?pfpRecords.length:records.length} PORTRAITS`;
 const filterTotal=main.querySelector('.filter-total'), activeCount=activeFilters().length;
 filterTotal.hidden=!activeCount;
 filterTotal.textContent=activeCount?String(activeCount):'';
 main.querySelector('.active-filters').innerHTML=activeFilterMarkup();
 main.querySelector('.result').innerHTML=shown.length?shown.slice(0,maximum).map(card).join(''):'<p>No portraits match this combination. Remove a filter above, or open Filters and choose Clear All.</p>';
 main.querySelector('.more').hidden=shown.length<=maximum;
 main.querySelector('.shuffle').disabled=!shown.length;
}
function readArchiveFilters(query){
 const params=new URLSearchParams(query);
 return Object.fromEntries([...filterLabels.keys()].flatMap(k=>{
  const v=params.get(k);
  if(!v||v==='All')return [];
  const allowed=k==='q'?v.trim()&&v.length<=100
   :k==='brand'?brandEntries.some(([id])=>id===v)
   :k==='piece'?wardrobeById.has(v)
   :k==='slogan'?slogans.includes(v)
   :k==='accessoryBrand'?accessoryBrands.has(v)
   :k==='accessoryType'?accessoryTypes.includes(v)
   :options(k).includes(v);
  return allowed?[[k,v]]:[];
 }));
}
function initArchive(){
 const form=main.querySelector('form');
 const piece=form.querySelector('[name=piece]');
 const sidebar=main.querySelector('#archive-filters'), toggle=main.querySelector('#filter-toggle');
 const setSidebar=open=>{
  if(!open && sidebar.contains(document.activeElement))toggle.focus({preventScroll:true});
  sidebar.hidden=!open;
  toggle.setAttribute('aria-expanded',String(open));
  sidebar.parentElement.classList.toggle('filters-open',open);
 };
 toggle.addEventListener('click',()=>setSidebar(sidebar.hidden));
 sidebar.addEventListener('keydown',e=>{
  if(e.key==='Escape' && e.target.tagName!=='SELECT'){e.preventDefault();setSidebar(false);}
 });
 const refresh=()=>{
  const query=new URLSearchParams(activeFilters()).toString();
  history.replaceState(history.state,'','#archive'+(query?'?'+query:''));
  limit=18;updateGrid();
 };
 form.addEventListener('input',e=>{
  if(e.target.name!=='q')return;
  if(e.target.value.trim())filters.q=e.target.value;else delete filters.q;
  refresh();
 });
 form.addEventListener('change',e=>{
  const {name,value}=e.target;
  if(name==='q'||!filterLabels.has(name))return;
  if(value==='All')delete filters[name];else filters[name]=value;
  if(name==='brand'){delete filters.piece;piece.innerHTML=selectPiece();}
  refresh();
 });
 form.addEventListener('submit',e=>e.preventDefault());
 form.addEventListener('reset',e=>{
  e.preventDefault();filters={};piece.innerHTML=selectPiece();
  form.querySelectorAll('select').forEach(s=>s.value='All');
  form.querySelector('[name=q]').value='';
  refresh();
 });
 main.querySelector('.active-filters').addEventListener('click',e=>{
  const chip=e.target.closest('[data-remove-filter]');
  if(!chip)return;
  const key=chip.dataset.removeFilter;
  if(!filterLabels.has(key))return;
  delete filters[key];
  if(key==='brand'){delete filters.piece;piece.innerHTML=selectPiece();}
  const control=form.elements.namedItem(key);
  control.value=key==='q'?'':'All';
  refresh();(sidebar.hidden?toggle:control).focus({preventScroll:true});
 });
 main.querySelector('.more button').addEventListener('click',()=>{limit+=18;updateGrid();});
 main.querySelector('.shuffle').addEventListener('click',()=>{const a=matched();if(a.length)location.hash=href(a[Math.floor(Math.random()*a.length)]);});
 updateGrid();
}
function render(){const [rawRoute,query]=(location.hash.slice(1)||'home').split('?'),route=rawRoute==='one-of-ones'?'featured':rawRoute;if(rawRoute==='one-of-ones')history.replaceState(history.state,'','#featured');if(route==='archive'){filters=readArchiveFilters(query);limit=18;}const r=pfpRecords.find(x=>href(x)==='#'+route),isPreview=route==='profile-preview'||route.startsWith('profile-preview/'),previewRecord=isPreview?(pfpRecords.find(x=>pfpUrl(x)==='#'+route)||hero):null,active=r?(r.edition==='1/1'?'featured':'archive'):route;document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===active||(a.dataset.nav==='one-of-ones'&&active==='featured'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});main.innerHTML=previewRecord?preview(previewRecord):r?detail(r):route==='archive'?archive():route==='notes'?notes():route==='downloads'?downloads():route==='featured'?featured():home();if(previewRecord)initPreview();document.title=(previewRecord?'X Profile Preview · ':r?r.name+' · ':route==='archive'?'Archive · ':route==='downloads'?'CC0 & JPGs · ':route==='featured'?'Featured Brand · ':'')+'BONER BROS';if(route==='archive')initArchive();if(route==='featured')main.querySelector('[data-featured-reroll]').addEventListener('click',()=>{featuredBrand=chooseFeaturedBrand(featuredBrand.id);render();main.querySelector('[data-featured-reroll]').focus();});}
window.addEventListener('hashchange',()=>{render();window.scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true})});render();
