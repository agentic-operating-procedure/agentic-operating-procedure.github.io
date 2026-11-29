// render-concepts.js
import { el, renderShell } from './shell.js';
renderShell('concepts.html');

const HIER = [
  ['1', 'Agentic Operating Engineering', 'The discipline'],
  ['2', 'Agentic Operating Procedure', 'The operational specification'],
  ['3', 'Agent Skill', 'The reusable capability'],
  ['4', 'Domain Agent Harness', 'The controlled execution environment'],
  ['5', 'Agent', 'The execution actor'],
  ['6', 'Agentic Operations', 'The broader operating mode'],
];
const hier = document.getElementById('hierarchy');
const hierarchyCards = el('div', { class: 'architecture-explorer grid cols-3' });
const ARCH = [
  ['Agentic Operating Engineering', 'The discipline', 'Design, develop and assure agentic operating procedures and supporting methods.', 'governance.html', 'Governance and sources'],
  ['Agentic Operating Procedure', 'The operational specification', 'Defines intent, context, constraints, authority, capabilities, coordination, control and assurance for delegated work.', 'specification.html', 'Normative specification'],
  ['Agent Skill', 'The reusable capability', 'Declares a bounded skill contract. Skills implement steps and do not confer authority.', 'tools.html', 'Tools workbench'],
  ['Domain Agent Harness', 'The controlled execution environment', 'Enforces policy, identity, scope, credentials, approvals, records and other execution controls outside the model context.', 'concepts.html#trust', 'Trust architecture'],
  ['Agent', 'The execution actor', 'Performs work by invoking declared skills under procedure and harness controls.', 'replay.html', 'Execution replay'],
  ['Agentic Operations', 'The broader operating mode', 'An operating model in which humans and agents coordinate across governed processes and responsibilities.', 'adoption.html', 'Adoption pathway'],
];
for (const [n, c, r] of HIER) {
  const match = ARCH.find(([name]) => name === c);
  const card = el('article', { class: 'card architecture-card' }, [
    el('span', { class: 'pill mono' }, ['Layer ' + n]),
    el('h3', {}, [c]),
    el('p', {}, [r]),
    el('details', {}, [
      el('summary', {}, ['Explore responsibility']),
      el('p', {}, [match ? match[2] : r]),
      el('a', { href: match ? match[3] : 'concepts.html' }, [match ? match[4] : 'Explore concepts']),
    ]),
  ]);
  hierarchyCards.append(card);
}
hier.append(hierarchyCards, el('p', { class: 'architecture-note' }, [
  'Read top to bottom as a discipline and design stack; read bottom to top as containment: the operating mode contains agents, agents run inside a harness, the harness enforces an AOP, and the AOP invokes skills. These relationships are explanatory, not a substitute for the normative source.'
]));

const DIMS = [
  ['Intent', 'The operational objective and desired outcome, stated as a verifiable outcome condition with an explicit scope boundary.'],
  ['Context', 'The information and environmental state relevant to execution: sources, access rules, trust classes, snapshot semantics, minimisation.'],
  ['Constraints', 'Policies, boundaries and prohibited actions. The permitted set is explicit; everything unlisted is denied; fail closed on unknowns.'],
  ['Authority', 'Which decisions the agent may take alone, which require approval, and which are prohibited: a decision-rights ladder over five risk axes.'],
  ['Capabilities', 'The skills and tools available, each declaring what it does, needs, must not do, and how it reports. Skills carry no authority.'],
  ['Coordination', 'How agents, humans and external systems hand off, with payloads, acknowledgements, escalation routes and aggregate budgets.'],
  ['Control', 'Monitoring, validation, intervention, exception handling, and the drift obligation that triggers recalibration.'],
  ['Assurance', 'The evidence required: append-only tamper-evident case records, replay from the record alone, the human baseline, and no self-modification.'],
];
const dims = document.getElementById('dimensions');
for (const [name, desc] of DIMS) {
  dims.append(el('div', { class: 'card' }, [el('h3', {}, [name]), el('p', {}, [desc])]));
}

const TRUST = [
  ['Prevent', 'The agent cannot exceed its authority because the check is performed outside the model context. The agent proposes; the guardrail disposes. Structural, not behavioural.', 'primary'],
  ['Verify', 'Completed actions are independently checked against the intent the AOP recorded. Fails closed: known pattern within authority executes; unknown escalates. Uncertainty routes to a person, never a guess.', ''],
  ['Oversee', 'Escalations arrive as evidence bundles: the proposed action, the triggering rule with observed provenance, the baseline comparison, the case context. The approver rules on a case, not on a mystery.', ''],
  ['Audit', 'Every action appends to an append-only, tamper-evident case record. Every decision is replayable from the record alone. Routine sampling reviews provide assurance without a blanket throttle.', ''],
];
const trust = document.getElementById('trust');
for (const [name, desc, cls] of TRUST) {
  trust.append(el('div', { class: 'card' }, [el('h3', {}, [name, ' ', el('span', { class: `pill ${cls}` }, ['mechanism'])]), el('p', {}, [desc])]));
}
