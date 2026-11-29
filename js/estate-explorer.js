import { el, renderShell, loadData, versionBadges } from './shell.js';
renderShell('estate.html');
versionBadges(document.getElementById('versions'));
const statRoot=document.getElementById('estate-reconciliation');
const repoRoot=document.getElementById('estate-repositories');
const pageRoot=document.getElementById('estate-publications');
const search=document.getElementById('estate-search');
const filter=document.getElementById('estate-filter');
const coverage=document.getElementById('coverage');
const [ecosystem,versions,site]=await Promise.all([loadData('ecosystem.json'),loadData('versions.json'),loadData('site-inventory.json')]);
const repoMatch=ecosystem.reconciliation.repository_inventory_matches_versions && Object.keys(versions).length===ecosystem.repositories.length;
const pageMatch=site.reconciliation.generated_page_count===site.pages.length && site.reconciliation.tool_destinations_are_pages;
for(const [label,value,detail] of [
['Repositories',ecosystem.repositories.length,'Authoritative inventory'],
['Version projections',Object.keys(versions).length,repoMatch?'Matched membership':'Mismatch detected'],
['Published pages',site.pages.length,site.reconciliation.generated_page_count===site.pages.length?'Generated inventory reconciled':'Mismatch detected'],
['Interactive tools',site.tools.length,'Counted within page inventory']
])statRoot.append(el('div',{class:'card estate-stat'},[el('strong',{},[String(value)]),el('span',{},[label]),el('small',{},[detail])]));
statRoot.append(el('div',{class:'estate-status '+(repoMatch&&pageMatch?'ok':'warn')},[repoMatch&&pageMatch?'Inventory checks pass':'Inventory reconciliation requires attention']));
const groups=[...new Set(ecosystem.repositories.map(r=>r.group))].sort();
for(const g of groups)filter.append(el('option',{value:g},[g]));
function renderRepos(){
 const q=search.value.trim().toLowerCase(),g=filter.value;
 repoRoot.replaceChildren();
 const rows=ecosystem.repositories.filter(r=>(!g||r.group===g)&&(!q||[r.slug,r.title,r.authority,r.group,r.summary].join(' ').toLowerCase().includes(q)));
 for(const r of rows){
  const ver=versions[r.slug];
  const card=el('article',{class:'card estate-repo'},[
   el('div',{class:'estate-card-top'},[el('span',{class:'pill'},[r.authority]),el('span',{class:'estate-version mono'},[ver?.version||'version unavailable'])]),
   el('h3',{},[r.title]),el('p',{class:'estate-repo-slug'},[r.slug]),el('p',{},[r.summary]),
   el('div',{class:'estate-meta'},[[ver?.head?'HEAD '+ver.head:'No version projection',ver?.pushed?'Updated '+ver.pushed:''].filter(Boolean).join(' · ')]),
   el('a',{href:r.url,target:'_blank',rel:'noopener'},['Open source repository →'])
  ]);
  repoRoot.append(card);
 }
 if(!rows.length)repoRoot.append(el('p',{class:'estate-empty'},['No repositories match the search/filter.']));
}
search.addEventListener('input',renderRepos);filter.addEventListener('change',renderRepos);renderRepos();
for(const p of site.pages){
 const card=el('article',{class:'card estate-page-card'},[
  el('span',{class:'pill'},[p.category]),el('h3',{},[p.title]),el('p',{},[p.description]),el('a',{href:p.path},['Open page →'])
 ]);
 pageRoot.append(card);
}
try{const map=await loadData('coverage-map.json');for(const r of map.coverage_map.requirements)coverage.append(el('div',{class:'card estate-coverage-row'},[
 el('span',{class:'pill '+(r.covered?'ok':'warn')},[r.covered?'covered':'uncovered']),
 el('strong',{class:'mono'},[r.clause]),el('span',{},[r.note||(r.fixtures||[]).join(', ')])
]));}catch{coverage.append(el('p',{},['Coverage data unavailable.']))}
