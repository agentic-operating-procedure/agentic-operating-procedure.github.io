# CR-AO-WEB-003 — D5 Site-wide Visual Alignment

**Status:** Proposed for review  
**Deliverable:** D5.1 recon and D5.2 design blueprint  
**Baseline:** D4 Procedure Canvas homepage, merged PR #45  
**Target:** https://agentic-operating-procedure.github.io/  
**Change class:** Presentation, information architecture and shared interface consistency

## 1. Change intent

Establish a coherent site-wide visual system that extends the procedural-engineering identity introduced by the D4 homepage without turning every page into a Procedure Canvas.

The website remains the discovery, explanation, learning and navigation interface for the Agentic Operating Procedure organisation. Domain repositories remain authoritative for their respective concepts, normative contracts, implementations, assurance methods and governance records.

D5 is a presentation and usability workstream. It does not change AOP semantics, repository authority, runtime behaviour, publication policy or stable routes.

The design must remain visually distinct from https://agentic-operation.github.io/. Do not copy that site's composition, graphic language or visual system.

## 2. Recon baseline

The following findings were verified against the repository's `main` branch after PR #45 merged.

### 2.1 Publication and application structure

| Area | Current implementation | D5 implication |
|---|---|---|
| Page generation | `tools/build_pages.py` is the canonical static page generator | Preserve it as the page source; do not introduce a client-side application framework |
| Shared shell | `js/shell.js` injects the header, grouped navigation and footer | Evolve shared shell only after the design contract is approved |
| Shared styling | `css/site.css` contains tokens, shell/layout styles and accumulated page/workstream sections | Consolidate by responsibility in controlled steps; avoid a wholesale rewrite |
| Page inventory | `data/site-inventory.json` describes 14 published routes | Treat the inventory as the route coverage baseline |
| Browser assurance | `tests/browser-assurance.mjs` exercises browser UX, responsive and accessibility behaviours | Extend tests by archetype and shared component, not only by homepage |
| Publication assurance | `tools/assurance.py` validates route inventory, local links, document metadata and publication integrity | Preserve and extend the existing checks |

### 2.2 Published route inventory

The current inventory contains 14 routes:

| Route | Current role | Proposed archetype |
|---|---|---|
| `index.html` | Homepage and orientation | Entry / Procedure Canvas |
| `concepts.html` | Core concepts and trust architecture | Editorial knowledge |
| `specification.html` | Normative clause families and schemas | Normative reference |
| `pipeline.html` | Lifecycle pipeline | Lifecycle / architecture |
| `estate.html` | Repository and publication inventory | Discovery / catalogue |
| `adoption.html` | Adoption stages and maturity | Playbook / guidance |
| `exemplar.html` | Synthetic 5G worked example | Worked example |
| `governance.html` | Decision authority, CRs and findings | Governance reference |
| `tools.html` | Interactive tools workbench | Tool directory |
| `playground.html` | Guardrail decision testing | Interactive tool |
| `validator.html` | Document validation | Interactive tool |
| `visualizer.html` | Lifecycle tracing | Interactive tool |
| `ladder.html` | Decision-rights exploration | Interactive tool |
| `replay.html` | Case and evidence replay | Interactive tool |

The five interactive tools share the site shell but have different interaction and information needs. They should share framing, controls, status, help and responsive conventions without being forced into identical internal layouts.

### 2.3 Shared shell and navigation

The current shell provides six organisation-aligned navigation groups: Understand, Specify, Engineer, Assure & publish, Adopt & learn, and Govern. It uses native `details` and `summary` disclosure elements, active-route indication, Escape dismissal and click-outside dismissal.

The shell is already aligned to the organisation's repository domains. D5 should refine visual hierarchy, spacing, focus, active states, menu density and small-screen behaviour while retaining the six journeys and stable internal routes.

The footer currently includes publication and organisation links. Its content and visual hierarchy should be reviewed for clarity and accurate distinction between the AOP and Agentic-Operation organisations.

### 2.4 Styling baseline

The stylesheet begins with shared design tokens for surfaces, text, borders, semantic colours, typography, radii, shadows and content width. It then accumulates multiple sections associated with earlier workstreams and page-specific implementations, including homepage, tools, estate explorer, lifecycle and D4 Procedure Canvas.

The stylesheet contains multiple responsive breakpoints, including 420px, 600px, 620px, 640px, 700px, 720px, 900px, 1100px and 1101px, alongside reduced-motion rules. This is evidence of distributed responsive rules, not by itself proof that any breakpoint is defective.

D5 should rationalise responsive behaviour by design responsibility and tested layout needs. It must not mechanically replace all breakpoints with a single breakpoint set if that would regress a component.

### 2.5 Confirmed boundaries

- The D4 homepage and Procedure Canvas are the approved visual and interaction reference for procedural objects, restrained spatial depth and semantic colour.
- The Procedure Canvas is not a universal page template. Knowledge, reference, discovery, governance and tool pages have different task requirements.
- Three.js remains specific to the Procedure Canvas experience. D5 must not introduce 3D rendering into other pages merely for visual consistency.
- The site remains static and progressively enhanced. Core navigation, content and source links must work without WebGL or client-side visual enhancements.
- The existing route inventory, repository links, six navigation journeys and source-authority distinctions must be preserved.
- D5 must not imply certification, production readiness, operational effectiveness, live execution or delegated authority without appropriate evidence.

## 3. Design proposition

**A coherent procedural engineering environment, expressed through page forms suited to the work each page performs.**

The design should feel precise, calm, contemporary and technically literate. It should support sustained reading, inspection of structured information, navigation between authoritative sources and use of browser-based tools.

### 3.1 Visual character

1. Use white and soft-neutral reading surfaces with restrained contrast between page, section and working surfaces.
2. Use a disciplined typographic hierarchy. Sans-serif typography carries explanation; monospace is reserved for identifiers, version data, schema fields, source references and compact technical metadata.
3. Use semantic colour consistently for status and object meaning. Colour must not be the sole carrier of meaning.
4. Use borders, alignment, whitespace and restrained depth to establish structure. Avoid ornamental gradients, oversized rounded cards and dashboard-like card grids.
5. Use diagrams and graphical treatments only where they clarify a model, relationship, decision or procedure.
6. Keep content density proportional to task complexity. Normative and technical pages may be information-dense, but must remain navigable and legible.
7. Preserve the D4 Procedure Canvas as a distinctive spatial workspace rather than flattening it into generic site components.

### 3.2 Design system layers

The implementation blueprint shall define and apply the following layers:

- **Foundation tokens:** page and surface colours, text hierarchy, borders, semantic status palette, typography, spacing scale, content widths, radii, shadows and focus treatment.
- **Global shell:** brand lockup, six-group navigation, menu disclosure, active route, responsive header, page frame and footer.
- **Page framing:** eyebrow or category, page title, concise purpose statement, optional source/authority metadata, local contents navigation where useful.
- **Content primitives:** prose, section headings, lists, tables, code/schema blocks, notes, warnings, source references, diagrams, metadata and related-resource links.
- **Task components:** procedure/architecture visualisations, repository records, lifecycle stages, worked-example panels, governance records and tool workspaces.
- **Interaction states:** default, hover, focus-visible, active, selected, disabled, loading, success, warning, error and unavailable/fallback states, where applicable.

Token names and exact values are to be finalised during implementation planning. D5 must avoid adding parallel tokens where an existing token can be corrected and reused.

## 4. Page archetypes and layout contracts

### 4.1 Entry / Procedure Canvas

Applies to `index.html`.

- Retain the D4 composition, semantic model, inspector and mobile representation.
- Keep the concise purpose statement and clear route into the normative specification.
- Supporting content below the canvas should use the shared section and content primitives.
- Do not use the homepage as justification for adding a 3D canvas to other routes.

### 4.2 Editorial knowledge

Applies to `concepts.html`.

- Prioritise a readable text column, clear section hierarchy and meaningful cross-links.
- Use diagrams for conceptual relationships and boundaries, not decoration.
- Use callouts sparingly and distinguish definitions, explanatory notes and cautions.
- Provide local contents navigation when page length makes it useful.

### 4.3 Normative reference

Applies to `specification.html`.

- Make normative status and canonical source ownership explicit.
- Distinguish requirements, explanatory guidance, examples and non-normative notes.
- Give clauses, schema names and identifiers stable visual treatment.
- Make source links and version/provenance information easy to locate.
- Never style an explanatory summary as if it supersedes the normative repository.

### 4.4 Lifecycle / architecture

Applies to `pipeline.html`.

- Use a clear sequence or layered model with explicit inputs, transformations, outputs and control points.
- Support both a high-level overview and detailed explanation.
- Provide a semantic text equivalent for diagrams.
- Keep execution claims bounded by the actual architecture and implementation evidence.

### 4.5 Discovery / catalogue

Applies to `estate.html`.

- Prioritise scanning, filtering, comparison and navigation to source repositories.
- Use consistent repository identity, role, authority, status and version metadata where available.
- Distinguish live repository facts from generated projections and explanatory descriptions.
- Do not make a catalogue card the only accessible representation of repository data.

### 4.6 Playbook / guidance

Applies to `adoption.html`.

- Present stages, decisions, prerequisites, outputs and evidence in a progressive structure.
- Make guidance actionable without implying that completion of a stage proves adoption effectiveness.
- Provide links to canonical playbook and maturity-model sources.

### 4.7 Worked example

Applies to `exemplar.html`.

- Make synthetic, illustrative or source-derived status explicit near the example.
- Separate scenario assumptions, procedure structure, decision logic, evidence and observed outcome.
- Clearly distinguish demonstration from production evidence.
- Use consistent visual grammar for actors, authority, decisions and evidence.

### 4.8 Governance reference

Applies to `governance.html`.

- Prioritise record identity, lifecycle state, decision authority, rationale, evidence and links to canonical records.
- Distinguish proposed, accepted, superseded, rejected and unresolved states where those states are grounded in the source.
- Avoid dashboard styling that suggests live governance telemetry where the page is a static publication.

### 4.9 Tool directory and interactive tools

Applies to `tools.html`, `playground.html`, `validator.html`, `visualizer.html`, `ladder.html` and `replay.html`.

- The directory should explain each tool's purpose, input, output, limitations and source.
- Individual tools should share a common workspace frame: task title, concise instructions, input/working area, result/inspection area, status and reset/help affordances where relevant.
- Preserve tool-specific interaction models. Do not force all tools into a two-column layout.
- Provide clear empty, invalid, loading, success, warning and error states where applicable.
- Keep tool behaviour functional without visual enhancements that are not required for the task.

## 5. Shared shell and navigation contract

1. Preserve the six navigation groups and all current internal and external destinations unless a separately reviewed route change is approved.
2. Retain native semantic disclosure behaviour and keyboard access.
3. Make active route and active navigation group visually and programmatically identifiable.
4. Ensure focus-visible styling is clear against all shell surfaces.
5. On narrow screens, provide a predictable, operable menu without clipping or horizontal page overflow.
6. Keep the brand lockup concise and ensure it names Agentic Operating Procedure accurately.
7. Review footer wording and links so the AOP organisation and Agentic-Operation organisation cannot be mistaken for one another.
8. Avoid adding navigation depth that makes the six journeys harder to scan.

## 6. Responsive and accessibility contract

- Define tested layout ranges from component behaviour, not arbitrary breakpoint uniformity.
- Test at minimum narrow mobile (320px and 375px), mobile landscape / small tablet (640px), tablet (768px and 900px), and desktop (1280px and 1440px).
- No unintended horizontal page overflow at supported viewports.
- Navigation, controls and interactive tool functions must be keyboard operable.
- Focus must remain visible and follow a logical order.
- Use semantic HTML and accessible names; do not use generic elements as controls.
- Maintain readable contrast for text, controls, borders and focus indicators. Automated audits must be reviewed, not merely counted.
- Provide text or semantic equivalents for diagrams and graphical content.
- Respect `prefers-reduced-motion`; motion must not be required to understand content or operate controls.
- Preserve responsive mobile alternatives for the Procedure Canvas.
- Accessibility assurance must include critical and serious findings triage. A passing threshold must not conceal known, material defects.

## 7. Content, authority and provenance contract

- Every page must make its purpose clear within the initial reading viewport.
- Where normative, architectural, implementation or governance authority matters, identify the owning repository and link to the canonical artefact.
- Distinguish the website's explanatory content from source-of-truth repository content.
- Label synthetic and illustrative examples accurately.
- Use status, version, date and provenance fields only when grounded in source data.
- Do not imply that successful browser tests establish production readiness, adoption or business outcomes.
- Preserve machine-readable discovery and publication artefacts; visual changes must not silently change their meaning or source contract.

## 8. Delivery sequence

D5 shall be delivered through reviewable increments:

1. **D5.1 Recon and D5.2 blueprint (this PR):** document the verified baseline, page archetypes, shared design contract, boundaries and acceptance criteria.
2. **D5.3 Shared foundation and shell:** consolidate tokens and implement the approved global shell/page-frame refinements. No broad content rewrite.
3. **D5.4 Content archetypes:** align editorial, normative, lifecycle, discovery, playbook, worked-example and governance pages.
4. **D5.5 Tool workspaces:** align the tool directory and individual tools while preserving tool-specific behaviour.
5. **D5.6 Site-wide assurance and publication:** test routes, viewports, keyboard and assistive-technology semantics, contrast, reduced motion, source/publication synchronisation and regressions.

Each implementation increment must identify changed routes and components, preserve source ownership and provide browser evidence before merge.

## 9. Explicit exclusions

- No redesign or replacement of the D4 Procedure Canvas.
- No Three.js adoption outside the homepage Procedure Canvas.
- No new client-side framework or migration away from static generation.
- No changes to AOP concepts, normative specification, schemas, repository responsibilities or runtime architecture.
- No changes to stable routes or repository destinations without separate review.
- No new live telemetry, execution controls, agent invocation or delegated authority.
- No unsupported claims of certification, production readiness, adoption or operational effectiveness.
- No wholesale rewrite of all pages or stylesheet in one PR.

## 10. Acceptance criteria for this design deliverable

- [ ] Recon findings are traceable to the current repository implementation and route inventory.
- [ ] All 14 published routes are assigned to an explicit page archetype.
- [ ] The six navigation journeys and stable route contract are preserved.
- [ ] The D4 homepage remains the distinctive Procedure Canvas experience, not a universal template.
- [ ] Shared design layers, page archetypes and interaction states are sufficiently specified to guide implementation.
- [ ] Responsive and accessibility requirements are explicit and testable.
- [ ] Source authority, provenance and illustrative-example boundaries are explicit.
- [ ] D5 delivery increments and exclusions are clear.
- [ ] No production page, CSS, JavaScript, route or generated publication output is changed by this deliverable.

## 11. Recon evidence

Verified files on `main` at the time of this change:

- `tools/build_pages.py` — canonical page generator.
- `js/shell.js` — navigation, header and footer injection.
- `css/site.css` — shared tokens, shell/layout rules, page-specific styles and responsive rules.
- `data/site-inventory.json` — 14 published routes and five interactive tools.
- `tests/browser-assurance.mjs` — cross-browser UX and accessibility assurance.
- `tools/assurance.py` — publication inventory, local-link, document metadata and integrity checks.
- `index.html` and `js/procedure-canvas-home.js` — D4 homepage implementation.
- `data/procedure-canvas-example.json` — semantic source for the illustrative Procedure Canvas.

D4 implementation baseline: PR #45, merge commit `e3639f8efa41e8e071f82f773041289057c01a39`.
