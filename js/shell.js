// site shell: shared header/footer injection + active nav + data loading
export async function loadData(name) {
  const r = await fetch(`data/${name}`);
  if (!r.ok) throw new Error(`data/${name}: ${r.status}`);
  return r.json();
}
const BOOLEAN_ATTRIBUTES = new Set([
  'allowfullscreen', 'autofocus', 'autoplay', 'checked', 'controls', 'default',
  'defer', 'disabled', 'formnovalidate', 'hidden', 'inert', 'ismap', 'loop',
  'multiple', 'muted', 'novalidate', 'open', 'readonly', 'required', 'reversed',
  'selected',
]);

export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else if (BOOLEAN_ATTRIBUTES.has(k.toLowerCase())) {
      if (v) node.setAttribute(k, '');
      else node.removeAttribute(k);
    }
    else if (v !== null && v !== undefined) node.setAttribute(k, String(v));
  }
  for (const child of children) node.append(child);
  return node;
}
// Navigation is organised around the organisation's repository domains.
// Internal routes remain stable; repository links take visitors to authoritative sources.
const NAV_GROUPS = [
  { label:'Understand', items:[
    ['index.html','Home'], ['concepts.html','Concepts'],
    ['https://github.com/agentic-operating-procedure/aop-foundations','Foundations','external'],
    ['https://github.com/agentic-operating-procedure/aop-landscape','Landscape','external'],
  ] },
  { label:'Specify', items:[
    ['specification.html','Specification'],
    ['pipeline.html','Lifecycle pipeline'],
    ['https://github.com/agentic-operating-procedure/aop-architecture','Reference architecture','external'],
  ] },
  { label:'Engineer', items:[
    ['https://github.com/agentic-operating-procedure/aop-context-graph','Operational grounding','external'],
    ['tools.html','Tools workbench'], ['playground.html','Guardrail playground'],
    ['validator.html','AOP validator'], ['visualizer.html','Pipeline visualizer'],
    ['ladder.html','Decision-rights ladder'], ['replay.html','Exemplar replay'],
    ['https://github.com/agentic-operating-procedure/aop-reference-harness','Reference runtime','external'],
    ['https://github.com/agentic-operating-procedure/aop-toolkit','Toolkit source','external'],
  ] },
  { label:'Assure & publish', items:[
    ['https://github.com/agentic-operating-procedure/aop-conformance','Conformance','external'],
    ['https://github.com/agentic-operating-procedure/aop-evaluation','Evaluation','external'],
    ['https://github.com/agentic-operating-procedure/aop-registry','Registry','external'],
    ['estate.html','Repository estate'],
  ] },
  { label:'Adopt & learn', items:[
    ['adoption.html','Adoption playbook'], ['exemplar.html','5G worked exemplar'],
    ['https://github.com/agentic-operating-procedure/aop-examples','Example source','external'],
    ['https://github.com/agentic-operating-procedure/aop-adoption','Adoption source','external'],
  ] },
  { label:'Govern', items:[
    ['governance.html','Governance'],
    ['https://github.com/agentic-operating-procedure/aop-governance','Governance records','external'],
    ['https://github.com/agentic-operating-procedure/.github','Contribute','external'],
    ['https://github.com/agentic-operating-procedure','GitHub organisation','external'],
  ] },
];
export function renderShell(active) {
  const nav = el('nav', { class:'top', 'aria-label':'Primary navigation' });
  for (const group of NAV_GROUPS) {
    const isActive = group.items.some(([href]) => href === active);
    const summary = el('summary', { 'aria-label':group.label }, [group.label]);
    const menu = el('div', { class:'nav-menu' }, group.items.map(([href,label,kind]) =>
      el('a', {
        href,
        class:href===active?'active':'',
        ...(href===active?{'aria-current':'page'}:{}),
        ...(kind==='external'?{target:'_blank',rel:'noopener noreferrer'}:{})
      }, [label])));
    const details = el('details', { class:isActive?'nav-group active-group':'nav-group' }, [summary,menu]);
    details.addEventListener('toggle', () => {
      if (details.open) nav.querySelectorAll('details[open]').forEach(other => { if (other!==details) other.open=false; });
    });
    summary.addEventListener('keydown', event => {
      if (event.key === 'Escape' && details.open) {
        details.open = false;
        summary.focus();
      }
    });
    menu.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        details.open = false;
        summary.focus();
      }
    });
    nav.append(details);
  }
  document.addEventListener('click', event => {
    if (!nav.contains(event.target)) nav.querySelectorAll('details[open]').forEach(d => { d.open=false; });
  });
  const header = el('header', { class:'site-header' }, [el('div', { class:'inner' }, [
    el('a', { class:'brand', href:'index.html', 'aria-label':'Agentic Operating Procedure home' }, [
      el('span', { class:'mark', 'aria-hidden':'true' }, ['AOP']),
      el('span', { class:'brand-name' }, [
        el('strong', {}, ['Agentic Operating Procedure']),
        el('small', {}, ['Procedural engineering']),
      ]),
    ]),
    nav,
  ])]);
  const footer = el('footer', { class:'site-footer' }, [el('div', { class:'inner' }, [
    el('span', {}, ['© 2026 Agentic Operating Procedure. Apache-2.0 licensed.']),
    el('span', {}, ['Auto-synced from the estate repositories on main.']),
    el('a', { href:'https://github.com/agentic-operating-procedure', target:'_blank', rel:'noopener' }, ['AOP on GitHub']),
    el('a', { href:'https://github.com/Agentic-Operation', target:'_blank', rel:'noopener' }, ['Agentic-Operation']),
  ])]);
  const skipLink = el('a', { class:'skip-link', href:'#main-content' }, ['Skip to main content']);
  document.body.prepend(header); document.body.prepend(skipLink); document.body.append(footer);
}
export async function versionBadges(target) {
  try {
    const versions = await loadData('versions.json');
    const order = ['aop-spec','aop-reference-harness','aop-conformance','aop-evaluation','aop-examples'];
    for (const repo of order) { const v=versions[repo]; target.append(el('span', { class:'pill mono', title:`commit ${v.head}` }, [`${repo.replace('aop-','')} v${v.version}`])); }
  } catch { /* data not present: render nothing */ }
}
