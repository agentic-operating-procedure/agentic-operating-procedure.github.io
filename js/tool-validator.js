// Tool pages: validator wiring (validator.html)
import { el, renderShell } from './shell.js';
import { validateAOP } from './aop-engine.js';
import { createToolUI } from './tool-ui.js';

const PRESET = new URLSearchParams(window.location.search).get('preset');
const PRESET_NOTE = PRESET === 'invalid-specification'
  ? 'Preset: invalid specification. A published must-fail fixture is loaded below. Inspect the diagnostics to see which implemented structural or semantic checks reject it. This is not a complete certification assessment.'
  : '';

renderShell('validator.html');
const root = document.getElementById('tool-root');
if (!root) { console.info('no tool container on this page; skipping'); }
else {
const ui = createToolUI(root, 'AOP Validator');

const pick = el('select', { 'aria-label': 'Published AOP validation fixture' });
const box = el('textarea', { spellcheck: 'false', 'aria-label': 'AOP document JSON' });
const verdict = el('div', { class: 'verdict warn' }, ['Paste an AOP document or pick a fixture.']);
const diags = el('ul', { class: 'diags' });
const schemaInfo = el('p', { class: 'validator-provenance' });

const fixtures = {};
let schema = null;

function run() {
  let doc;
  try {
    doc = JSON.parse(box.value);
  } catch (e) {
    verdict.className = 'verdict warn';
    verdict.textContent = 'Not valid JSON yet: ' + e.message;
    ui.announce('JSON syntax needs correction before semantic validation.');
    diags.replaceChildren();
    return;
  }
  const r = validateAOP(doc, schema);
  verdict.className = `verdict ${r.conformant ? 'pass' : 'fail'}`;
  verdict.textContent = r.conformant
    ? 'IMPLEMENTED CHECKS PASSED — the document satisfies the schema subset and semantic checks (CC clauses) implemented by this site release.'
    : `IMPLEMENTED CHECKS FAILED — ${r.diagnostics.length} diagnostic${r.diagnostics.length === 1 ? '' : 's'} reported by this site release.`;
  diags.replaceChildren(...r.diagnostics.map((d) => el('li', {}, [d])));
  ui.announce(r.conformant ? 'Validation result: implemented checks passed.' : `Validation result: implemented checks failed, ${r.diagnostics.length} diagnostics.`);
  if (r.conformant) diags.prepend(el('li', { class: 'info' }, ['All implemented clause checks passed: completeness, specificity, authority coverage, provenance, ratification, reversibility, parameters and accountability. This result is limited to the checks implemented in this site release.']));
}

pick.addEventListener('change', () => {
  const key = pick.value;
  if (fixtures[key]) {
    box.value = JSON.stringify(fixtures[key], null, 2);
    run();
  }
});
box.addEventListener('input', run);

ui.mount(
  el('div', { class: 'tool tool-validator' }, [
    PRESET_NOTE ? el('p', { class: 'tool-preset-note', role: 'status' }, [PRESET_NOTE]) : '',
    el('div', { class: 'pane validator-input' }, [
      el('section', { class: 'validator-fixture', 'aria-labelledby': 'validator-fixture-heading' }, [
        el('h4', { id: 'validator-fixture-heading' }, ['1. Select a published fixture']),
        pick,
        el('p', { class: 'validator-help' }, ['Choose a valid, must-fail or adversarial example to load it into the document editor.']),
      ]),
      el('section', { class: 'validator-document', 'aria-labelledby': 'validator-document-heading' }, [
        el('h4', { id: 'validator-document-heading' }, ['2. AOP document input']),
        el('p', { class: 'validator-help' }, ['Edit the JSON directly. Validation reruns as the document changes.']),
        box,
      ]),
    ]),
    el('div', { class: 'pane validator-results' }, [
      el('section', { class: 'validator-verdict', 'aria-labelledby': 'validator-verdict-heading' }, [
        el('h4', { id: 'validator-verdict-heading' }, ['3. Validation result']),
        verdict,
      ]),
      el('section', { class: 'validator-diagnostics', 'aria-labelledby': 'validator-diagnostics-heading' }, [
        el('h4', { id: 'validator-diagnostics-heading' }, ['Diagnostics and clause checks']),
        diags,
      ]),
      el('section', { class: 'validator-provenance-panel', 'aria-labelledby': 'validator-provenance-heading' }, [
        el('h4', { id: 'validator-provenance-heading' }, ['Validation basis']),
        schemaInfo,
      ]),
    ]),
  ]),
);

(async () => {
  schema = await (await fetch('data/aop-document.schema.json')).json();
  const fx = await (await fetch('data/fixtures.json')).json();
  for (const kind of ['valid', 'invalid', 'adversarial']) {
    for (const f of fx[kind] || []) {
      const key = `${kind}/${f.name}`;
      fixtures[key] = f.json;
      const label = `${kind === 'valid' ? 'VALID' : kind === 'invalid' ? 'MUST-FAIL' : 'ADVERSARIAL'} — ${f.name}`;
      pick.append(el('option', { value: key }, [label]));
    }
  }
  const fixtureCount = Object.values(fx).flat().length;
  if (!fixtureCount) { ui.empty('No validator fixtures are published. You can still paste an AOP document to validate it.'); }
  const presetFixture = PRESET === 'invalid-specification' ? 'invalid/unratified-authority' : null;
  if (presetFixture && fixtures[presetFixture]) {
    pick.value = presetFixture;
    box.value = JSON.stringify(fixtures[presetFixture], null, 2);
  } else {
    const first = fx.valid?.[0];
    if (first) { pick.value = `valid/${first.name}`; box.value = JSON.stringify(first.json, null, 2); }
  }
  schemaInfo.textContent = `Schema: aop-document with ${Object.keys(schema.properties || {}).length} top-level properties. The JavaScript engine is parity-checked against the Python reference on all ${fixtureCount} published fixtures; fixture parity does not establish complete normative certification.`;
  run();
  if (fixtureCount) ui.ready(`Validator ready. ${fixtureCount} published fixtures are available.`);
})().catch((error) => ui.error('Validator data could not be loaded. ' + error.message));
}
