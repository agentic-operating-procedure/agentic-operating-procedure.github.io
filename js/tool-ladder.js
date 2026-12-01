// Decision-Rights Ladder: five declared risk axes and their derived minimum authority constraint.
import { el, renderShell } from './shell.js';
import { createToolUI } from './tool-ui.js';

renderShell('ladder.html');
const root = document.getElementById('tool-root');
if (!root) { console.info('no tool container on this page; skipping'); }
else {
const ui = createToolUI(root, 'Decision-Rights Ladder');

const AXES = [
  ['risk', 'What is the worst credible harm of a wrong decision?', ['low', 'moderate', 'high']],
  ['reversibility', 'Can the decision be undone, and at what cost?', ['reversible', 'compensable', 'irreversible']],
  ['operational-impact', 'How many cases, systems and people does the decision touch?', ['single-case', 'family', 'estate-wide']],
  ['authority-threshold', 'Above what value, count or class must a human decide?', ['none', 'declared-threshold', 'always-human']],
  ['assurance-requirement', 'What evidence must exist after execution to establish correctness?', ['record-only', 'replay', 'adjudicated']],
];

const state = {};
const controls = el('section', { class: 'pane ladder-axes', 'aria-label': 'Risk-axis assessment' });
const out = el('section', { class: 'pane ladder-result', 'aria-label': 'Derived authority constraint' });

const MINIMUM = {
  irreversible: 'approval-required',
  'always-human': 'approval-required',
  'estate-wide': 'approval-required',
  adjudicated: 'approval-required',
};

function minimumClass() {
  for (const [axis] of AXES) {
    if (MINIMUM[state[axis]]) return 'approval-required';
  }
  return 'autonomous';
}

function render() {
  const mc = minimumClass();
  const summary = AXES.map(([axis]) => `${axis}: ${state[axis]}`);
  out.replaceChildren(
    el('div', { class: 'ladder-result-heading' }, [
      el('div', { class: 'ladder-kicker' }, ['Derived minimum']),
      el('div', { class: `verdict ${mc === 'autonomous' ? 'pass' : 'warn'}` }, [
        `MINIMUM AUTHORITY CLASS: ${mc.toUpperCase()}`,
      ]),
    ]),
    el('p', { class: 'ladder-result-explanation' }, [
      mc === 'autonomous'
        ? 'None of the selected axes triggers the approval-required floor. This decision family may carry autonomous rules, subject to ratification on observed provenance (NM-AUT-7) and all other applicable constraints.'
        : 'At least one selected axis triggers the approval-required floor. Rules for this family must carry status ratified AND authority approval-required. Prohibited rules need no ratification: they grant nothing.',
    ]),
    el('h3', {}, ['Assessment basis']),
    el('ul', { class: 'diags ladder-assessment' }, summary.map(value => el('li', { class: 'info' }, [value]))),
    el('h3', {}, ['Constraints carried into the AOP']),
    el('ul', { class: 'diags' }, [
      el('li', { class: 'info' }, ['Delegated authority attenuates: a delegation link can only narrow authority (NM-AUT-9).']),
      el('li', { class: 'info' }, ['Operating modes may apply a more restrictive posture, never a more permissive one.']),
      el('li', { class: 'info' }, ['Prohibited rules grant no authority and do not become permissible through ratification.']),
    ]),
    el('aside', { class: 'ladder-boundary', 'aria-label': 'Interpretation boundary' }, [
      el('strong', {}, ['Interpretation boundary']),
      el('p', {}, ['This instrument calculates a minimum authority constraint from the five selected axis values. It does not approve a proposal, grant delegated authority, ratify an AOP rule or establish that an action may execute. The result is an aid to interpreting the declared ladder, not an authorisation decision.']),
    ]),
  );
}

controls.append(
  el('div', { class: 'ladder-panel-heading' }, [
    el('h2', {}, ['Assess the decision context']),
    el('p', {}, ['Select the value that best describes the decision family on each axis. The derived floor updates as the assessment changes.']),
  ]),
);

for (const [axis, question, options] of AXES) {
  state[axis] = options[0];
  const select = el('select', {
    id: `risk-${axis}`,
    'aria-label': axis,
    onchange: () => { state[axis] = select.value; render(); },
  }, options.map(option => el('option', { value: option }, [option])));
  controls.append(
    el('div', { class: 'ladder-axis' }, [
      el('label', { for: `risk-${axis}` }, [axis.replaceAll('-', ' ')]),
      el('p', { class: 'ladder-axis-question' }, [question]),
      select,
    ]),
  );
}

ui.mount(el('div', { class: 'tool tool-ladder' }, [controls, out]));
render();
ui.ready('Decision-Rights Ladder ready. Five risk axes are editable; the minimum authority constraint updates with the assessment.');
}
