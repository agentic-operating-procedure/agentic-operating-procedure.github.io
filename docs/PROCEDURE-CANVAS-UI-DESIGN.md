# CR-AO-WEB-002 — AOP Procedure Canvas UI

**Status:** Proposed for review  
**Deliverable:** D1, UI design blueprint  
**Depends on:** CR-AO-WEB-001 and merged increments I1–I2  
**Target:** https://agentic-operating-procedure.github.io/

## 1. Change intent

Establish a distinct visual and interaction language for the Agentic Operating Procedure (AOP) website. Replace the current organisation-map / editorial landing-page treatment with a procedure-centred graphical interface that makes the structure and governance of delegated work understandable.

The website must not reproduce the visual design method or page composition of https://agentic-operation.github.io/. The two sites represent different organisational identities and must remain visually distinguishable.

This change concerns presentation and interaction. It does not redefine AOP concepts, normative requirements, repository responsibilities or governance authority.

## 2. Core proposition: the Procedure Canvas

The primary visual metaphor is an operating procedure represented as a navigable operational canvas.

A visitor should understand that an AOP is not merely a flowchart or sequence of prompts. It is a structured and governed arrangement of:
- intent, trigger and operating context;
- procedure stages, steps and dependencies;
- decisions, conditions and alternative paths;
- human roles, agents and skill invocation;
- authority, constraints, approvals and escalation;
- inputs, outputs, evidence and completion outcomes.

The canvas is the main orientation and learning surface. It is not a runtime, workflow engine, execution console or source of delegated authority.

## 3. Visual identity

### 3.1 Design character

Use a precise, contemporary technical-editorial style: spacious, calm, highly legible and information-dense only where the task requires it. The interface should feel like a professional procedure-design environment, not a generic SaaS dashboard, sci-fi control room or AI-themed promotional site.

Principles:
1. White and soft-neutral surfaces provide the primary reading environment.
2. Typography is clean and disciplined, with a restrained monospace face for identifiers, state labels and technical metadata.
3. The canvas uses a distinct spatial field with a subtle grid or coordinate reference, not a full-screen circuit-board texture.
4. Procedure objects have consistent geometry and explicit semantic labels.
5. Colour encodes meaning, not decoration. Use a limited semantic palette for activity, decision, human/agent responsibility, authority, evidence and exception.
6. Depth is restrained and functional: layers, grouping and focus, not ornamental 3D effects.
7. Navigation, text content and repository links remain normal accessible HTML outside the WebGL scene.

### 3.2 Distinction from Agentic-Operation

Do not reuse its visual composition, design system, hero treatment, domain-map metaphor or signature graphic language. In particular, do not make a six-domain organisation map the AOP homepage's primary visual.

AOP's identity is the procedure and its governed execution structure. Its graphical grammar is therefore procedural: ordered steps, decision branches, actors, authority boundaries and evidence relationships.

### 3.3 Layout system

Desktop:
- Compact persistent header with AOP identity and primary navigation.
- Concise introduction establishing the purpose of AOP.
- Dominant but bounded Procedure Canvas, occupying approximately 60–70% of the initial content viewport.
- Contextual inspector adjacent to or below the canvas.
- Clear legend and a small control set: zoom, fit, reset, layer visibility and guided walkthrough.
- Supporting content below for repository entry points, lifecycle, assurance distinctions and persona journeys.

Tablet:
- Canvas remains central and usable.
- Inspector becomes a collapsible side panel or bottom sheet.
- Navigation and canvas controls remain reachable without overlap.

Mobile:
- Do not squeeze the full desktop scene into a miniature.
- Present a readable, vertically navigable procedure sequence with expandable step details.
- Provide a simplified canvas where practical, with a non-WebGL fallback as the baseline.
- Keep selected object, details and navigation state synchronised.

## 4. Procedure Canvas information model

The canvas uses explicit semantic object types:

| Object | Visual treatment | Meaning |
|---|---|---|
| Intent / trigger | Entry marker or labelled boundary | Why the procedure starts and under what condition |
| Stage | Grouped region or lane | A meaningful phase of the procedure |
| Procedure step | Rectangular activity node | A defined unit of work |
| Decision | Distinct branching node | A condition that determines a path |
| Human role | Human actor marker | Accountable or participating human |
| Agent | Agent actor marker | Delegated non-human actor |
| Skill | Attached capability/action unit | Reusable skill invoked by an agent |
| Authority boundary | Boundary band or gate | Permitted scope, limit, approval or escalation |
| Evidence | Linked evidence marker | Record required to substantiate action or outcome |
| Outcome | Terminal state marker | Expected or observed completion result |
| Exception / escalation | Explicit exception path | Failure, uncertainty, rejection or human intervention |

Not every procedure contains every object type. The worked example demonstrates the grammar; it must not imply that the legend is a mandatory schema.

## 5. Interaction model

### Explore
- Pan and zoom the canvas; fit the full procedure to view.
- Select an object to inspect its details.
- Highlight upstream inputs and downstream dependencies.
- Follow decision branches.
- Toggle semantic layers such as actors, authority, evidence and exception paths.
- Start a guided walkthrough that advances focus through the procedure.

### Inspect
Selection opens a contextual inspector containing applicable source-grounded fields:
- object identifier and type;
- purpose / description;
- preceding and succeeding relationships;
- responsible role or agent;
- input and output references;
- decision condition and branch outcomes;
- authority and constraints;
- evidence expectations;
- source repository and canonical artefact link.

The inspector distinguishes normative requirements, illustrative example data and implementation-specific details.

### Learn
Provide a guided walkthrough using a reproducible worked example from aop-examples. Identify synthetic or steward-run data and preserve existing limitations on claims about adoption, production readiness and operational effectiveness.

The walkthrough is explanatory. It must not invoke the reference harness or perform delegated work.

## 6. Three.js implementation architecture

Use Three.js as a rendering layer for the canvas, not as the application architecture.

- **Semantic data:** versioned static JSON describing nodes, typed relationships, lanes, labels and source references.
- **Scene adapter:** transforms semantic data into scene objects, geometry, edges, labels and spatial groupings.
- **Interaction controller:** handles selection, focus, camera movement, layer visibility and walkthrough state.
- **Inspector UI:** accessible HTML components driven by the same selected-object state.
- **Navigation and page shell:** existing shared HTML/CSS/JS shell, retained and restyled as required.
- **Fallback renderer:** DOM/SVG or structured HTML representation of the same semantic data, available when WebGL is unavailable or reduced-motion preferences require it.

Three.js is not the source of truth for procedure content. Normative semantics must not be encoded only in geometry, colour or animation. The same data supports the canvas, inspector, accessible representation and automated tests.

### Rendering approach
- Prefer an orthographic or near-orthographic camera for readable procedure topology.
- Use modest depth to separate stages and semantic layers.
- Use instancing or batched geometry where appropriate; avoid unnecessary scene complexity.
- Render labels as accessible HTML overlays or another crisp, scalable approach. Essential text must not depend on texture-rendered labels.
- Use deterministic layout so the same procedure has a stable arrangement.
- Animate only meaningful transitions such as focus, branch traversal or layer reveal.
- Respect prefers-reduced-motion and provide a static state.
- Handle resize, context loss and WebGL unavailability gracefully.
- Avoid remote 3D assets or external runtime services for the core experience.

### Performance and resilience
Set measurable budgets during implementation. Initial requirements:
- no WebGL dependency for access to core site content;
- lazy-load Three.js and canvas assets when the canvas approaches the viewport;
- initial text and navigation render independently of Three.js;
- no uncaught console errors on supported browsers;
- responsive operation on ordinary laptop and mobile hardware;
- no continuous animation while the scene is idle;
- fallback exposes the same essential nodes, relationships and details.

## 7. Homepage composition

1. **Purpose:** AOP as the structured, governed procedure for delegated work.
2. **Procedure Canvas:** central interactive experience, initially showing a representative AOP structure.
3. **How to read the canvas:** concise explanation of steps, decisions, actors, authority and evidence.
4. **From SOP to AOP:** conceptual transformation, linked to authoritative foundations and specification.
5. **Explore the lifecycle:** observe, model, specify/compile, execute within authority, evaluate and improve. Show repository ownership without making it the hero graphic.
6. **Choose a path:** executive, process owner, architect, engineer, assurance and contributor journeys.
7. **Assurance and evidence:** distinguish conformance, evaluation and registry publication.
8. **Explore the AOP organisation:** repository directory and governance links as supporting navigation, not the primary visual metaphor.

The homepage canvas uses a carefully selected, compact exemplar. It must not pretend to visualise the entire repository estate or every possible AOP dimension.

## 8. Site-wide application

Extend the visual language consistently to the page shell, navigation, footer, typography, content headings, callouts, tables, code, source attribution, tools workbench, architecture and pipeline explanations, repository directory and governance pages.

Do not force every page into a 3D canvas. Use Three.js only where spatial relationships materially improve understanding. Content pages remain fast, readable and primarily semantic HTML.

## 9. Authority, provenance and semantic integrity

- aop-foundations remains authoritative for concepts and definitions.
- aop-spec remains authoritative for normative AOP requirements.
- aop-architecture remains authoritative for the reference architecture.
- aop-context-graph, aop-toolkit and aop-reference-harness retain distinct implementation responsibilities.
- aop-conformance, aop-evaluation and aop-registry remain distinct assurance and publication domains.
- aop-adoption and aop-examples retain separate playbook and worked-example responsibilities.
- aop-governance and .github remain authoritative for their respective governance and contribution scopes.

Every illustrative canvas object must be traceable to an example data source or canonical source reference. The canvas must not invent normative requirements or imply execution authority.

## 10. Delivery increments

| Increment | Deliverable | Exit condition |
|---|---|---|
| D1 | This UI design blueprint | Visual direction, semantic grammar, interaction model and constraints reviewed |
| D2 | Static visual prototype | Layout, canvas grammar, inspector and responsive states reviewable without Three.js |
| D3 | Three.js proof of interaction | Selection, focus, branch traversal, layer toggles and fallback demonstrated on one example |
| D4 | Homepage implementation | New front door integrated with existing routes and repository authority links |
| D5 | Site-wide visual alignment | Shared shell and relevant pages consistently restyled |
| D6 | Accessibility, performance and publication assurance | Automated and manual acceptance checks pass; publication verified |

Do not begin D3 before D1 is accepted. Do not replace the current homepage or remove stable routes as part of the prototype.

## 11. Acceptance criteria

### Design
- AOP has a recognisably distinct visual identity from agentic-operation.github.io.
- The procedure, not the organisation's repository map, is the primary graphical metaphor.
- The canvas communicates steps, decisions, actors, authority and evidence without decorative effects.
- The design is legible and usable at desktop, tablet and mobile sizes.

### Semantic integrity
- Visual objects map to explicit semantic data.
- Normative, illustrative and implementation-specific information are distinguishable.
- Canonical repository links and authority boundaries remain visible.
- No unsupported claims of production readiness, certification, adoption or effectiveness are introduced.

### Technical
- Three.js is isolated as a rendering layer.
- Essential content remains available without WebGL.
- Selection and inspector state remain synchronised.
- Reduced-motion preferences are respected.
- The scene is deterministic, responsive and idle-efficient.
- No external 3D asset dependency is required for the core experience.

### Delivery discipline
- D1 and D2 are reviewable before production implementation.
- Existing route URLs and repository inventory remain stable unless separately approved.
- Generated source and published HTML remain in sync through the canonical build process.
- Build, browser, accessibility and performance evidence is attached to implementation PRs.

## 12. Decisions requested

1. Adopt the Procedure Canvas as the defining AOP visual metaphor.
2. Use a clean technical-editorial interface with a restrained spatial canvas, not a full-screen circuit-board design.
3. Use Three.js only as a progressive rendering layer over source-grounded semantic data.
4. Make the static/mobile accessible procedure representation a first-class experience, not a degraded afterthought.
5. Deliver a static visual prototype before implementing the Three.js interaction layer.
