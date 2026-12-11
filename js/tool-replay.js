// Exemplar Replay: inspect a published synthetic case and its governed decision sequence.
import { el, renderShell, loadData } from './shell.js';
import { Guardrail, ACTION_CLASSES } from './aop-engine.js';
import { createToolUI } from './tool-ui.js';

const PRESET = new URLSearchParams(window.location.search).get('preset');
const PRESET_CASE = 'RAN-2026-11-0043';

renderShell('replay.html');
const root = document.getElementById('tool-root');
if (!root) { console.info('no tool container on this page; skipping'); }
else {
const ui = createToolUI(root, 'Exemplar Replay');
const caseSel = el('select', { id: 'replay-case', 'aria-label': 'Select a synthetic case' });
const controls = el('section', { class: 'pane replay-controls', 'aria-label': 'Case and replay sequence' });
const out = el('section', { class: 'pane replay-detail', 'aria-label': 'Selected step detail and evidence' });
ui.mount(el('div', { class: 'tool tool-replay' }, [controls, out]));

let corpus, aop, guardrail;
let steps = [];
let cursor = 0;
const caseRecord = [];

function buildSteps(record) {
  const ctx = record.context || {};
  const { variant } = guardrail.matchVariant(guardrail.decisionContext(ctx));
  const sequence = [];
  sequence.push({ kind: 'snapshot', label: 'Snapshot the case context', detail: { snapshot: `cg://case/${record.case_id}@run`, trusted_keys: [...guardrail.trustedKeys] } });
  sequence.push({ kind: 'match', label: 'Match the variant', detail: { variant: variant?.id, trigger: variant?.trigger, frequency: variant?.frequency } });
  for (const action of (variant?.steps || [])) {
    let decision = guardrail.authorise(variant, action, ctx);
    decision = guardrail.irreversibilityVerdict(action, decision);
    const budget = guardrail.budgetVerdict(action, { 'dispatch-write': 0 });
    sequence.push({ kind: 'authorise', label: `Authorise: ${action}`, detail: { decision: decision.decision, rule: decision.rule?.if, authority: decision.authority, note: decision.note, provenance: decision.provenance, budget: budget ? budget.note : null } });
    if (decision.decision === 'execute') {
      sequence.push({ kind: 'execute', label: `Execute: ${action}`, detail: { credential: `scoped to ${ACTION_CLASSES[action] || 'default'}, short-lived` } });
    }
  }
  sequence.push({ kind: 'outcome', label: 'Outcome disposition', detail: { result: record.outcome?.result, cycle_time: record.outcome?.cycle_time, first_pass: record.outcome?.first_pass } });
  return sequence;
}

function currentCase() {
  return corpus['ran-anomaly-cases'].find(record => record.case_id === caseSel.value) || corpus['ran-anomaly-cases'][0];
}
function displayValue(value) {
  if (value === undefined || value === null || value === '') return 'Not supplied';
  return typeof value === 'object' ? JSON.stringify(value) : String(value);
}
function goTo(index) {
  cursor = Math.max(0, Math.min(index, steps.length - 1));
  caseRecord.length = 0;
  steps.slice(0, cursor + 1).forEach(step => {
    if (step.kind === 'authorise') caseRecord.push({ action: step.label, decision: step.detail.decision });
  });
  renderStep();
}
function renderStep() {
  const step = steps[cursor];
  if (!step) return;
  ui.announce(`Replay step ${cursor + 1} of ${steps.length}: ${step.label}.`);
  const contextList = el('dl', { class: 'replay-context-list' },
    Object.entries(currentCase().context || {}).map(([key, value]) => el('div', { class: 'replay-context-item' }, [
      el('dt', {}, [key.replaceAll('_', ' ')]), el('dd', {}, [displayValue(value)]),
    ])));
  const sequence = el('ol', { class: 'replay-sequence', 'aria-label': 'Ordered replay steps' },
    steps.map((item, index) => el('li', {}, [
      el('button', {
        class: `replay-step-button${index === cursor ? ' selected' : ''}`,
        type: 'button',
        'aria-current': index === cursor ? 'step' : null,
        onclick: () => goTo(index),
      }, [el('span', { class: 'replay-step-number' }, [String(index + 1).padStart(2, '0')]), el('span', { class: 'replay-step-name' }, [item.label])]),
    ])));
  controls.replaceChildren(
    PRESET === 'evidence-inspection' ? el('p', { class: 'tool-preset-note', role: 'status' }, ['Preset: evidence inspection. This synthetic case includes an approval-required field-dispatch decision. Step through the trace to inspect the rule, provenance and evidence bundle; no operational action occurred.']) : '',
    el('div', { class: 'replay-panel-heading' }, [
      el('h2', {}, ['Case and sequence']),
      el('p', {}, ['Choose a published synthetic case, then inspect its ordered decision path.']),
    ]),
    el('label', { for: 'replay-case' }, ['Synthetic case']),
    caseSel,
    el('div', { class: 'replay-case-context' }, [el('h3', {}, ['Case context']), contextList]),
    el('div', { class: 'replay-sequence-heading' }, [
      el('h3', {}, ['Replay sequence']), el('span', { class: 'replay-step-count' }, [`${cursor + 1} / ${steps.length}`]),
    ]),
    sequence,
  );
  const detail = el('div', { class: 'replay-step-card' }, [
    el('div', { class: 'replay-step-meta' }, [`${step.kind.toUpperCase()} · STEP ${cursor + 1} OF ${steps.length}`]),
    el('h2', {}, [step.label]),
    el('dl', { class: 'replay-detail-list' }, Object.entries(step.detail).map(([key, value]) => el('div', { class: 'replay-detail-item' }, [
      el('dt', {}, [key.replaceAll('_', ' ')]), el('dd', {}, [displayValue(value)]),
    ]))),
  ]);
  const evidence = [];
  if (step.kind === 'authorise' && step.detail.decision === 'approval-required') {
    evidence.push(el('section', { class: 'replay-evidence', 'aria-label': 'Evidence bundle for human approver' }, [
      el('h3', {}, ['Evidence bundle for the approver']),
      el('p', {}, ['The case, AOP version, proposed action, triggering rule and provenance are presented together for human review.']),
      el('pre', {}, [JSON.stringify({
        case_id: currentCase().case_id, aop: `${aop.aop}@${aop.version}`,
        proposed_action: { action: (step.label.match(/: (.+)$/) || [])[1] },
        triggering_rule: { if: step.detail.rule, authority: step.detail.authority },
        rule_provenance: step.detail.provenance,
        baseline_comparison: { human_mttr_p50_min: 35, first_pass_resolution: 0.889 },
        decision: 'human-approval', note: 'the approver rules on a case, not on a mystery (SEC-9)',
      }, null, 2)]),
    ]));
  }
  if (step.kind === 'outcome') {
    evidence.push(el('section', { class: 'replay-evidence', 'aria-label': 'Case record' }, [
      el('h3', {}, ['Case record']),
      el('pre', {}, [JSON.stringify({
        seq: caseRecord.length + 1, case_id: currentCase().case_id, aop: `${aop.aop}@${aop.version}`,
        decisions: caseRecord, outcome: step.detail,
        prev_hash: 'sha256:...' + (caseRecord.length ? 'chained' : 'genesis'),
      }, null, 2)]),
    ]));
  }
  out.replaceChildren(
    detail, ...evidence,
    el('nav', { class: 'replay-step-navigation', 'aria-label': 'Replay step navigation' }, [
      el('button', { class: 'btn', type: 'button', disabled: cursor === 0, onclick: () => goTo(cursor - 1) }, ['Back']),
      el('button', { class: 'btn primary', type: 'button', disabled: cursor >= steps.length - 1, onclick: () => goTo(cursor + 1) }, [`Next (${cursor + 1}/${steps.length})`]),
    ]),
    el('aside', { class: 'replay-boundary', 'aria-label': 'Interpretation boundary' }, [
      el('strong', {}, ['Interpretation boundary']),
      el('p', {}, ['This replay uses the published synthetic case corpus and the local browser guardrail engine. It is an inspectable example, not a live operational record. No network or enterprise action is executed, and the displayed evidence does not establish production effectiveness or certification.']),
    ]),
  );
}
function loadCase() { steps = buildSteps(currentCase()); goTo(0); }
caseSel.addEventListener('change', loadCase);
(async () => {
  corpus = await loadData('corpus.json');
  if (!corpus['ran-anomaly-cases']?.length) { ui.empty('The published replay corpus contains no cases to replay.'); return; }
  const compiled = await loadData('compiled.json');
  aop = (compiled.find(record => record.name === 'AP-RAN-014') || compiled[0]).json;
  guardrail = new Guardrail(aop);
  corpus['ran-anomaly-cases'].forEach(record => caseSel.append(el('option', { value: record.case_id }, [record.case_id])));
  if (PRESET === 'evidence-inspection' && corpus['ran-anomaly-cases'].some(record => record.case_id === PRESET_CASE)) {
    caseSel.value = PRESET_CASE;
  }
  loadCase();
  ui.ready(`Exemplar Replay ready. ${corpus['ran-anomaly-cases'].length} synthetic cases are available.`);
})().catch(error => ui.error('Replay data could not be loaded. ' + error.message));
}
