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
const NAV_GROUPS = [
  { label:'Explore', items:[['index.html','Home'],['concepts.html','Concepts'],['specification.html','Specification']] },
  { label:'Apply', items:[['pipeline.html','Pipeline'],['adoption.html','Adoption'],['exemplar.html','5G Exemplar']] },
  { label:'Tools', items:[['tools.html','Tools Workbench'],['playground.html','Guardrail Playground'],['validator.html','AOP Validator'],['visualizer.html','Pipeline Visualizer'],['ladder.html','Risk Ladder'],['replay.html','Exemplar Replay']] },
  { label:'Govern', items:[['estate.html','Estate'],['governance.html','Governance']] },
];
export function renderShell(active) {
  if (new URLSearchParams(location.search).has("embed")) {
    document.documentElement.classList.add("is-embed");
    return;
  }
  const nav = el('nav', { class:'top', 'aria-label':'Primary navigation' });
  for (const group of NAV_GROUPS) {
    const isActive = group.items.some(([href]) => href === active);
    const summary = el('summary', {}, [group.label]);
    const menu = el('div', { class:'nav-menu' }, group.items.map(([href,label]) =>
      el('a', { href, class:href===active?'active':'', ...(href===active?{'aria-current':'page'}:{}) }, [label])));
    const details = el('details', { class:isActive?'nav-group active-group':'nav-group' }, [summary,menu]);
    details.addEventListener('toggle', () => { if (details.open) nav.querySelectorAll('details[open]').forEach(other => { if (other!==details) other.open=false; }); });
    nav.append(details);
  }
  document.addEventListener('click', event => { if (!nav.contains(event.target)) nav.querySelectorAll('details[open]').forEach(d => d.open=false); });
  const header = el('header', { class:'site-header' }, [el('div', { class:'inner' }, [
    el('a', { class:'brand', href:'index.html' }, [
      el('span', { class:'mark', 'aria-hidden':'true' }, ['AO']),
      el('span', { class:'brand-name' }, [
        el('strong', {}, ['Agentic Operation']),
        el('small', {}, ['Procedure · Operating model']),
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
  document.body.prepend(header); document.body.append(footer);
}
export async function versionBadges(target) {
  try {
    const versions = await loadData('versions.json');
    const order = ['aop-spec','aop-reference-harness','aop-conformance','aop-evaluation','aop-examples'];
    for (const repo of order) { const v=versions[repo]; target.append(el('span', { class:'pill mono', title:`commit ${v.head}` }, [`${repo.replace('aop-','')} v${v.version}`])); }
  } catch { /* data not present: render nothing */ }
}
