# CR-AO-WEB-002 — D4 Homepage Integration Specification

**Status:** Approved integration contract; D4 implementation in progress  
**Deliverable:** D4 implementation specification  
**Depends on:** Merged D1, D2, D3 and D3 browser-assurance work  
**Target:** `https://agentic-operating-procedure.github.io/`  
**Scope:** Homepage integration only; implementation is tracked in the D4 implementation PR

## 1. Purpose and decision boundary

Define how the Procedure Canvas becomes the primary visual and explanatory interface of the AOP website while preserving the website's role as the discovery, learning and navigation layer for the AOP organisation.

This specification was the review gate before homepage implementation. The project owner confirmed completion of the hands-on D3 interaction review on 1 December 2026. The production dependency decision is recorded in `docs/THREEJS-PRODUCTION-DEPENDENCY.md`.

The homepage must communicate the structure of a governed operating procedure first. It must not revert to an organisation map as its primary visual, imitate the Agentic-Operation website, or become a runtime console.

## 2. Current-state findings

The following source and publication conditions must be reconciled as part of D4 implementation:

1. `docs/PROCEDURE-CANVAS-UI-DESIGN.md` defines the accepted Procedure Canvas visual grammar and homepage composition.
2. `prototypes/procedure-canvas.html` is the D2 static reference.
3. `data/procedure-canvas-example.json` and `prototypes/procedure-canvas-3d.html` are the D3 semantic model and isolated Three.js proof.
4. `tests/browser-assurance.mjs` exercises the D3 route in Chromium, Firefox and WebKit. The latest verified run after PR #40 passed all three browser jobs.
5. The canonical homepage source in `tools/build_pages.py` still describes the earlier organisation-map front door, while the checked-in `index.html` contains a different homepage. This source/publication divergence must be resolved before the homepage is changed. The implementation must not merely patch the generated HTML.
6. At specification time, the D3 proof loaded Three.js 0.180.0 from a version-pinned public CDN. The D4 implementation replaces this with a locally vendored, version-pinned module; the production decision and provenance are recorded in `docs/THREEJS-PRODUCTION-DEPENDENCY.md`.
7. Automated browser checks do not establish visual quality on physical devices. The project owner confirmed the hands-on D3 interaction review, including orbit, drag-versus-click, wheel zoom, touch and fallback behaviour, before D4 implementation proceeded.

These are implementation constraints, not reasons to weaken the accepted design.

## 3. Homepage information architecture

The homepage shall use the following order:

1. **AOP purpose and orientation**
   - A concise statement explaining that AOP specifies and governs delegated work through explicit procedure, authority, constraints and evidence.
   - Avoid generic AI claims and marketing language.
   - Establish that the website is a discovery and learning interface; normative authority remains in source repositories.

2. **Procedure Canvas**
   - The dominant graphical element in the initial content viewport.
   - Target approximately 60–70% of the initial content viewport on desktop, subject to legibility and responsive behaviour.
   - Use the D3 semantic model and renderer as the starting implementation, after the manual interaction gate is satisfied.
   - Label the displayed procedure clearly as illustrative, synthetic or source-derived according to its verified provenance.
   - No simulated live status, runtime execution controls, agent invocation or claims of delegated authority.

3. **How to read the procedure**
   - Explain intent/trigger, stages/steps, decisions, human and agent roles, skills where present, authority boundaries, evidence and outcomes.
   - Distinguish the meaning of a semantic relationship from its visual edge.
   - State that the example does not imply every AOP contains every object type.

4. **SOP to AOP**
   - Explain the transformation from documented work through observation, procedural variation, explicit decision rules, authority and evidence.
   - Link to authoritative foundations, specification and the worked-example source.

5. **AOP lifecycle and engineering domains**
   - Retain the conceptual lifecycle and the distinction between repository responsibilities.
   - Present it as supporting orientation, not the hero visual.
   - Keep the six organisational journeys and all repository links discoverable.

6. **Audience journeys and resources**
   - Retain entry paths for executives/transformation, process owners, architects, developers/agent engineers, assurance/audit and contributors.
   - Preserve access to tools, worked examples, adoption resources and governance.

7. **Assurance and source authority**
   - Preserve distinctions between conformance, evaluation and registry publication.
   - Link normative requirements to `aop-spec`, accepted decisions and change records to `aop-governance`, and other claims to their declared source repositories.
   - Do not infer production readiness, certification, adoption or operational effectiveness from the canvas.

## 4. Canvas integration contract

### 4.1 Semantic source

- `data/procedure-canvas-example.json` remains the source for the illustrative canvas until an approved source-grounded example is selected.
- Do not duplicate procedure node or relationship definitions in homepage HTML, Three.js code or a second page-specific data structure.
- Keep stable identifiers, typed relationships, branch definitions and provenance together in the semantic data.
- Validate all relationship endpoints, unique identifiers, branch paths and required inspector fields in automated tests.
- Any change to the example's semantics must identify its source and review status.

### 4.2 Rendering and interaction

- Three.js remains a progressive rendering layer, not the source of truth.
- Preserve a usable semantic HTML object list and contextual inspector.
- Selection from the scene and semantic list must synchronise.
- Keep pan/orbit, zoom, fit/reset, branch traversal and layer controls clearly labelled and keyboard-operable where applicable.
- Avoid ambiguous drag/click behaviour. Do not let a drag unintentionally select an object.
- No continuous animation while idle.
- Respect reduced-motion preferences.
- WebGL, module or dependency failure must not block procedure comprehension, navigation or access to the inspector.
- Do not make essential labels or source authority available only through the 3D scene.

### 4.3 Dependency policy gate

Before D4 implementation selects a production loading strategy, record a decision covering:
- whether Three.js is self-hosted or loaded from a public CDN;
- exact version pinning and integrity/supply-chain controls;
- caching and update policy;
- offline or network-failure behaviour;
- whether the canvas is lazy-loaded and how it is loaded;
- how dependency failure is surfaced without obstructing the static representation.

The existing CDN choice is proof-only and must not silently become the production policy.

## 5. Responsive and accessible behaviour

### Desktop
- Canvas and inspector form a coherent workspace.
- Controls and legend remain outside the WebGL canvas as semantic HTML.
- The canvas is bounded; supporting content remains visible by normal page scrolling.

### Tablet
- Inspector may move to a collapsible panel or below the canvas.
- Controls must wrap without obscuring the scene or its accessible representation.

### Mobile
- A readable vertical procedure representation is the baseline; the homepage presents the permitted and review/escalation paths as ordered semantic sequences.
- Do not shrink the desktop scene until labels and relationships become illegible; the 3D scene is replaced by the vertical representation at the mobile breakpoint.
- The semantic object list and inspector must remain usable without WebGL.
- Avoid requiring precision dragging for essential navigation.

### Accessibility
- Use semantic headings, buttons, labels and status text.
- Ensure visible focus and logical keyboard order.
- Provide an equivalent non-spatial representation of all essential procedure objects and relationships.
- Keep contrast and text sizing consistent with the site accessibility system.
- Automated axe checks are necessary but do not replace keyboard and assistive-technology review.

## 6. Source generation and publication integrity

D4 implementation must reconcile the homepage source/publication divergence before publication:

1. Establish `tools/build_pages.py` as the canonical source for generated homepage content, or explicitly revise the build architecture through a separately documented decision.
2. Move the approved homepage structure into the canonical source.
3. Ensure the build generates the checked-in `index.html` deterministically.
4. Add a pre-build check that compares the checked-in homepage body with the canonical `PAGES['index.html']` source and detects stale generated output.
5. Ensure the published page does not contain the superseded organisation-map hero or orphaned initialisation hooks.
6. Preserve existing routes and shared navigation unless a separate change is reviewed.
7. Preserve the organisation inventory, repository authority links, source badges and machine-readable discovery resources.

Do not hand-edit generated `index.html` as the sole implementation.

## 7. Explicit scope boundaries

D4 includes:
- homepage information architecture and content integration;
- Procedure Canvas integration using the approved semantic model;
- responsive canvas/inspector/semantic-list presentation;
- source and publication reconciliation;
- homepage-specific automated and manual assurance.

D4 excludes:
- site-wide restyling of every content page (D5);
- changes to AOP normative concepts, schemas or governance;
- new runtime execution, agent or skill invocation, APIs or live operational state;
- replacing or removing stable routes;
- redesigning the D2/D3 prototype routes beyond changes strictly needed to share production components;
- asserting the example is normative, production-ready or evidence of operational effectiveness.

## 8. Implementation sequence

1. Complete and record hands-on D3 interaction review: completed by project-owner confirmation on 1 December 2026.
2. Decide and record production Three.js dependency policy: recorded in `docs/THREEJS-PRODUCTION-DEPENDENCY.md`; local self-hosted module selected.
3. Reconcile canonical homepage generation and checked-in publication output, with a pre-build drift check.
4. Implement the homepage shell and information architecture with the static semantic representation first.
5. Integrate the progressive Three.js renderer and keep the semantic representation first-class.
6. Add homepage browser assurance and source-generation drift checks.
7. Review and merge D4 as a bounded implementation PR.
8. Proceed to D5 only after D4 acceptance.

If the manual review or dependency decision identifies a material design or technical issue, resolve it before homepage integration rather than hiding it in implementation.

## 9. Acceptance criteria

### Experience
- The Procedure Canvas is the homepage's primary graphical metaphor.
- The purpose of AOP is understandable without interacting with the canvas.
- The canvas explains procedure structure rather than presenting a generic flowchart or dashboard.
- Human, agent, decision, authority and evidence semantics are distinguishable.
- The example's illustrative status and source are explicit.

### Function and resilience
- Scene and semantic-list selection synchronise.
- Decision paths and semantic layers behave consistently.
- Keyboard operation is possible for essential interactions.
- Mobile users have a readable non-spatial procedure representation.
- WebGL and dependency failure leave essential content and controls available.
- Reduced-motion is respected and idle animation is absent.

### Integrity
- Homepage claims link to the correct authoritative repositories.
- The site remains a discovery and learning layer, not an authority or execution service.
- All organisation repositories and established routes remain discoverable.
- Canonical generated source and published HTML are in sync and drift is tested.

### Assurance
- Build and semantic model tests pass.
- Chromium, Firefox and WebKit browser assurance passes.
- Responsive overflow and critical accessibility checks pass.
- Manual review covers pointer, wheel, touch, keyboard, visual fidelity and fallback behaviour.
- Publication is verified against the merged source commit.

## 10. Decisions requested

1. Approve the homepage information architecture and integration contract.
2. Confirm that D4 implementation is blocked until manual D3 interaction review and production dependency policy are recorded.
3. Approve canonical homepage source/publication reconciliation as a mandatory D4 task.
4. Confirm that D5 site-wide visual alignment remains a separate subsequent increment.
