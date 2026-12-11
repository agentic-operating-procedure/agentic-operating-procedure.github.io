# CR-AO-WEB-004 — Persona-led navigation and content architecture

**Status:** Proposed for review  
**Change class:** Information architecture, content discovery and machine-readable resource integrity  
**Baseline:** PR #78 merge, commit 396f5558cc7485f01465f2c210f6798b347d6c21  
**Target:** https://agentic-operating-procedure.github.io/  
**Scope:** Stage 1 site and resource inventory; Stage 2 persona/content gap analysis and navigation blueprint

## 1. Purpose

Make the AOP website more effective as a discovery, learning and source-navigation interface for business, operational, marketing, architecture, engineering, assurance and contributor audiences, while preserving the authority of the source repositories.

The change is not a visual redesign and does not replace the existing static-site architecture. It establishes evidence-based journeys that connect a visitor's question to the appropriate explanation, authoritative repository, tool, evidence type and limitation.

The website remains a secondary discovery and explanation layer. It does not become a normative source, governance authority, production execution service or evidence of operational effectiveness.

## 2. Verified baseline

The inventory was read from the repository main branch at the PR #78 merge commit.

### 2.1 Publication architecture

| Element | Current implementation | Decision |
|---|---|---|
| Page generation | tools/build_pages.py | Retain as canonical generator |
| Shared shell and navigation | js/shell.js | Retain; refine destinations and journey framing |
| Shared styling | css/site.css | No wholesale rewrite in this change |
| Repository projection | data/ecosystem.json | Retain as repository catalogue input |
| Version projection | data/versions.json | Retain as version and commit snapshot input |
| Page/tool inventory | data/site-inventory.json | Retain as canonical published-route inventory |
| Human/agent discovery | agent-discovery.json and llms.txt | Reconcile and improve |
| Publication checks | tools/assurance.py | Extend to cover discovery freshness and consistency |
| Browser assurance | tests/browser-assurance.mjs | Extend for journey routes, discovery links and claim boundaries |

The site uses static HTML, a small shared JavaScript shell and generated data. No client-side application framework is required for the proposed work.

### 2.2 Published routes

The current site inventory contains 14 routes: nine information pages and five individual browser tools.

| Route | Current purpose | Page role |
|---|---|---|
| index.html | Homepage, AOP orientation and interactive RAN procedure explorer | Entry and orientation |
| concepts.html | Concepts, hierarchy and trust architecture | Conceptual foundation |
| specification.html | Normative clause families and schemas | Normative reference index |
| pipeline.html | Observe, model, compile and execute lifecycle | Lifecycle and architecture |
| estate.html | Repository inventory, versions and publication coverage | Repository catalogue |
| adoption.html | Adoption stages, operating modes and maturity | Adoption playbook |
| exemplar.html | 5G RAN worked example and evidence limitations | Worked example |
| governance.html | ADRs, CRs, findings and decision rights | Governance reference |
| tools.html | Guided tool catalogue and presets | Tool directory |
| playground.html | Guardrail action-disposition simulation | Interactive instrument |
| validator.html | AOP document validation | Interactive instrument |
| visualizer.html | Lifecycle and synthetic case exploration | Interactive instrument |
| ladder.html | Risk dimensions and minimum authority floor | Interactive instrument |
| replay.html | Synthetic case, decision path and evidence inspection | Interactive instrument |

The repository also contains the circuit-map subsite and Procedure Canvas prototypes. These are not part of the 14-route canonical site inventory. Their publication status and intended audience should remain explicit; they must not silently become competing primary entry points.

### 2.3 Navigation

The shared shell currently exposes six groups:

1. Understand
2. Specify
3. Engineer
4. Assure & publish
5. Adopt & learn
6. Govern

These groups already map coherently to the organisation's source domains. Retain them and preserve stable internal routes. The improvement should be in the quality and depth of the visitor journeys, not in adding more top-level navigation groups.

### 2.4 Repository inventory

The organisation inventory contains 14 repositories: the organisation profile repository and 13 substantive domain repositories.

| Repository | Declared role | Primary website connection |
|---|---|---|
| .github | Organisation profile, contribution, security and community policy | Governance and contribution |
| aop-foundations | AOP definition, SOP distinction, conceptual hierarchy, glossary and non-goals | Concepts |
| aop-landscape | Differentiation claims, prior art and standards landscape | Industry positioning and concepts |
| aop-spec | Normative eight-dimension model, schemas, skill contract, security and conformance clauses | Specification and Validator |
| aop-architecture | Layered reference architecture, trust architecture, pipeline, topologies and threat model | Pipeline and architecture journey |
| aop-context-graph | Operational entities, relationships, case schema, stitching, twin, drift and observation posture | Operational grounding |
| aop-toolkit | SOP parser, variant miner, decision-rule extractor, compiler, linter and CLI | Engineering journey |
| aop-reference-harness | Runtime loop, guardrail, credential broker, escalation, evidence bundle and case record | Runtime and Playground context |
| aop-conformance | Conformance profiles, must-fail fixtures, adversarial suite and certification process | Assurance journey |
| aop-evaluation | Metrics, human baseline, shadow-mode comparison and promotion protocol | Evaluation and evidence |
| aop-registry | Immutable publication, resolution, lifecycle state and provenance-chain verification | Registry publication |
| aop-adoption | Six-stage playbook, maturity model, scenarios and organisational change | Adoption |
| aop-examples | 5G RAN worked exemplar, reproduction gate and contribution drafts | Exemplar and Replay |
| aop-governance | ADRs, CRs, findings, lifecycle, release policy and programme controls | Governance |

The website repository itself is the publication layer, not a fifteenth domain authority.

### 2.5 Machine-readable discovery

The discovery layer exposes:

- agent-discovery.json
- llms.txt
- data/site-inventory.json
- data/ecosystem.json
- data/versions.json

The discovery manifest correctly states that normative authority belongs to aop-spec, programme governance belongs to aop-governance, repository authority is declared by each source repository, and website tools do not grant authority.

A consistency defect exists in the current projections. The manifest is dated 2026-11-30 and its source commit snapshots disagree with the 2026-12-10 version projection for six repositories: aop-governance, aop-foundations, aop-spec, aop-reference-harness, aop-evaluation and aop-examples. Repository membership reconciles, but commit-level freshness does not.

The current publication assurance checks compare repository membership with the version projection. They do not compare each manifest head, version and pushed date with the corresponding version-projection record. The manifest should be generated from the existing repository, version and page inventories rather than maintaining a second manually refreshed snapshot.

The llms.txt resource list is useful but does not provide a complete, direct route to every domain authority. It should be made consistent with the discovery manifest without duplicating normative content.

## 3. Existing persona journeys: assessment

The homepage already has six persona entry points. Retain and improve these rather than creating duplicate journeys.

| Existing audience | Current entry | Assessment and required improvement |
|---|---|---|
| Executive / Transformation | Plan adoption → Adoption | Add the AOP proposition, lifecycle, organisational implications, adoption scenarios, governance and explicit evidence limitations. |
| Operations / Process Owner | Engineer a procedure → 5G Exemplar | Connect observed work and case context to Context Graph, procedural engineering, specification, guardrails and evidence. Make the synthetic nature of the example prominent. |
| Enterprise / Solution Architect | Understand the architecture → Concepts | Connect foundations to reference architecture, trust boundaries, Context Graph, runtime and deployment topologies. Concepts alone is too narrow a destination. |
| Developer / Agent Engineer | Build to the specification → Specification | Include schemas, Agent Skill contract, toolkit, reference harness, conformance fixtures and worked implementation. Make this the R&D and platform-engineering path as well. |
| Risk / Assurance / Audit | Assess claims and evidence → Estate | Route through governance, normative requirements, conformance, evaluation, registry and exemplar limitations. Repository discovery alone is insufficient. |
| Contributor / AI Agent | Work from authoritative sources → Governance | Keep a human contributor journey, but separate it from machine consumption. AI agents should use the manifest and llms.txt as machine-readable entry points, not be treated as a human persona. |

### 3.1 Missing audience: marketing and industry positioning

There is no explicit marketing, product-positioning or industry-education journey. This audience needs to understand the category, differentiation from adjacent disciplines, the problem AOP addresses, the value proposition, credible examples and the boundary between current evidence and future positioning.

The aop-landscape repository is the authoritative source for differentiation, prior art and standards crosswalks. It should be brought into a visible industry-positioning journey, supported by foundations, the worked example, adoption guidance and governance. Marketing material must not turn synthetic demonstration into claims of production effectiveness or market adoption.

Add this as a distinct human journey rather than folding it invisibly into the executive or contributor path.

### 3.2 Machine consumers are a separate access pattern

AI agents and automated systems should not be represented as another human persona card. Their path should be explicit and machine-readable:

1. Read llms.txt for the site-level orientation and operating boundaries.
2. Read agent-discovery.json for resource, repository and tool discovery.
3. Read data/site-inventory.json and data/ecosystem.json for published routes and source repositories.
4. Read data/versions.json for current source version and commit projections.
5. Verify normative claims against aop-spec and governance claims against aop-governance.
6. Preserve source version, provenance, cohort and limitations when using evidence.

The machine contract must state that discovery does not grant permission, normative authority or execution rights.

## 4. Proposed journey architecture

The seven human journeys below are curated paths through existing content and source repositories. They do not require seven new pages. The homepage remains the journey selector; each route should expose the next useful step and the authoritative source at the point of use.

| Journey | Recommended sequence | Source repositories | Useful browser instruments | Evidence and explicit boundary |
|---|---|---|---|---|
| Business leadership and transformation | Home → Concepts → Pipeline → Adoption → Governance | foundations, architecture, adoption, governance, landscape | Pipeline Visualizer; Exemplar Replay | Adoption guidance and synthetic demonstration. No validated ROI, independent adoption or production outcome claim. |
| Operations and process ownership | Home → 5G Exemplar → operational grounding → engineering pipeline → Specification | examples, context-graph, toolkit, spec, reference-harness | Guardrail Playground; Exemplar Replay; Pipeline Visualizer | Synthetic RAN cases and rule-fidelity evidence. Not live network or operational performance evidence. |
| Enterprise architecture and R&D architecture | Concepts → Pipeline → reference architecture → Context Graph → runtime and registry | foundations, architecture, context-graph, reference-harness, registry | Pipeline Visualizer; Decision-Rights Ladder | Reference architecture and implementation artefacts. Not proof of production deployment or topology assurance. |
| Engineering and platform implementation | Specification → toolkit → Validator → reference harness → conformance → examples | spec, toolkit, reference-harness, conformance, examples | AOP Validator; Guardrail Playground; Exemplar Replay | Schema, fixture and implementation checks within declared scope. A site-tool pass is not complete certification. |
| Risk, assurance and audit | Governance → Specification → Conformance → Evaluation → Registry → Exemplar | governance, spec, conformance, evaluation, registry, examples | AOP Validator; Decision-Rights Ladder; Exemplar Replay | Keep conformance, evaluation and registry publication distinct. Synthetic rule-fidelity evidence is not independent evaluation or operational effectiveness. |
| Marketing and industry positioning | Concepts → Landscape → Exemplar → Adoption → Governance | foundations, landscape, examples, adoption, governance | Pipeline Visualizer; Exemplar Replay | Differentiation and prior-art claims from landscape; synthetic exemplar as illustration only. No unsupported market, customer or production claims. |
| Contributor and ecosystem participant | Organisation profile → Governance → Repository Estate → owning repository README → contribution workflow | .github, governance and the relevant domain repository | Tools Workbench where relevant to the contribution | Source ownership, accepted decisions, contribution rules and repository-local evidence. A website summary does not supersede repository guidance. |

The machine-consumer path is defined separately in section 3.2.

### 4.1 Journey design contract

Each journey should answer, in order:

1. What question or job is the visitor trying to resolve?
2. What should they understand before proceeding?
3. Which source repository owns the next authoritative detail?
4. Which browser tool, if any, helps them inspect the concept?
5. What evidence can they legitimately take away?
6. What does that evidence not establish?
7. What is the next useful action?

A journey is not a collection of links. Each step needs a reason for being in the sequence and a clear hand-off to the next source or activity.

## 5. Tool and evidence boundaries

The tool catalogue and journey content must preserve the distinct evidential role of each instrument.

| Instrument | Question it answers | Evidence type | What it does not establish |
|---|---|---|---|
| Guardrail Playground | What disposition does the local guardrail logic return for this proposed action and context? | Local action-disposition simulation | No action execution, human approval routing or operational authority |
| AOP Validator | Does the supplied document satisfy the schemas and rules implemented in this site release? | Bounded structural and semantic validation diagnostics | Not complete normative certification or proof that every requirement is satisfied |
| Pipeline Visualizer | How do the selected synthetic observations and artefacts relate across lifecycle stages? | Synthetic lifecycle illustration | No live operational observation or production pipeline |
| Decision-Rights Ladder | What minimum authority floor follows from the selected risk dimensions? | Derived authority-floor illustration | No approval, role assignment or grant of authority |
| Exemplar Replay | What decision path and evidence are represented in the selected synthetic case? | Synthetic trace and evidence inspection | Not a live AGENT_RUN record or operational evidence |

The following assurance concepts must remain distinct in all journeys:

- **Conformance:** whether an artefact satisfies a declared specification or profile and its checks.
- **Evaluation:** how performance compares with a defined baseline under a stated protocol and cohort.
- **Registry publication:** whether an immutable artefact identity, lifecycle state and provenance chain can be resolved and verified.
- **Governance:** the accepted decisions, change-request dispositions and findings that control programme evolution.
- **Exemplar evidence:** evidence about the stated synthetic or illustrative case and its bounded claim class.

For the current RAN exemplar, the website must preserve the source chain RB-RAN-014@v8, ADR-0014 and AP-RAN-014@v0.2.2, and the stated development-cohort, synthetic, steward-run rule-fidelity boundary. It must not imply held-out generalisation, independent adoption, live-network performance, release or operational effectiveness.

### 5.1 Claims wording defect

The Validator currently has a wording inconsistency. The Workbench and discovery manifest describe its scope as limited to the schemas and rules shipped with the site release, while the success message says that the document satisfies the schema and every normative semantic check. Align the result wording with the bounded implementation scope. A passing result should name the implemented checks and avoid a universal normative-compliance claim.

The repository README should also describe the five instruments as interactive browser tools rather than using the ambiguous phrase “five live tools”.

## 6. Navigation and content architecture decisions

1. Retain the six existing navigation groups and stable routes.
2. Retain and deepen the six existing homepage journeys; add one distinct marketing and industry-positioning journey.
3. Separate the human contributor journey from machine-readable discovery.
4. Do not create a new page for each persona. Use curated paths across the existing page and repository estate.
5. Keep aop-landscape visible in the industry-positioning path and in the Understand navigation group.
6. Surface repository ownership and source links at the point where a page makes a conceptual, normative, architectural, implementation or assurance claim.
7. Make the distinction between the website, source repositories, browser tools and operational runtime explicit.
8. Use the existing page and repository inventories as the data basis for journey links. Avoid maintaining a second disconnected catalogue.
9. Preserve the site as static and progressively enhanced. No client-side framework or new rendering dependency is justified by this change.
10. Keep the Procedure Canvas as a distinctive homepage exploration, not a universal page template.

### 6.1 Page-level content contract

Every information page and tool page should expose, where applicable:

- Purpose and intended visitor question.
- Primary audience or journey context.
- Owning source repository and canonical artefact.
- Current source version or provenance when available.
- Related concepts and next-step resources.
- Tool relationship, if a tool is relevant.
- Evidence class and limitations.
- A clear statement when the page is explanatory rather than normative.

Do not add decorative metadata where it does not help a visitor make a decision or verify a claim.

## 7. Prioritised gap register

| Priority | Gap | Required resolution |
|---|---|---|
| P0 | Discovery manifest repository snapshots are stale relative to the version projection | Generate the manifest from the canonical inventories and check per-repository version, head and pushed-date equality |
| P1 | Persona cards lead to single destinations rather than coherent journeys | Implement the seven curated human journeys and the separate machine-consumer path |
| P1 | Marketing and industry-positioning journey is absent | Surface landscape differentiation, prior art, worked example and adoption guidance |
| P1 | Validator success wording overstates its bounded scope | Align success, failure and explanatory wording with implemented checks |
| P1 | Evidence concepts are discoverable but not consistently connected to visitor tasks | Add contextual source/evidence links and preserve conformance/evaluation/registry distinctions |
| P2 | llms.txt does not expose the full source-domain map | Align machine-readable orientation with the manifest and repository inventory |
| P2 | Auxiliary prototype routes are outside the canonical page inventory | Document their intended status and ensure they do not appear as primary site routes without an explicit decision |
| P2 | Page-to-repository relationships are partly embedded in HTML and JavaScript | Establish a maintainable page/source/tool relationship map without duplicating repository facts |

## 8. Delivery sequence

This change should be delivered in bounded, reviewable increments.

### D1 — Discovery integrity

- Generate agent-discovery.json from ecosystem, version and site inventories.
- Reconcile each repository's version, head and pushed date.
- Expand assurance to detect stale or missing repository snapshots.
- Align llms.txt with the full repository and page discovery model.
- Preserve the authority and machine-consumer boundary statements.

### D2 — Persona journeys

- Improve the existing six homepage journeys and add the missing marketing/industry-positioning journey.
- Give each journey a coherent sequence, not just one destination.
- Separate human contribution from machine discovery.
- Link each step to its authoritative repository, relevant tool and evidence boundary.

### D3 — Contextual source and evidence navigation

- Add source ownership and evidence links to the relevant page sections.
- Make conformance, evaluation, registry publication, governance and exemplar evidence distinguishable.
- Correct Validator claims and ambiguous README wording.

### D4 — Assurance and publication

- Add automated checks for journey destinations, source links, machine-discovery consistency and required boundary language.
- Extend browser assurance to cover journey discoverability, keyboard access, responsive behaviour and route integrity.
- Re-run the complete browser matrix and publication checks before merge.

No broad page redesign, route replacement, new runtime integration or claim of operational readiness is part of this change.

## 9. Acceptance criteria

- All 14 canonical routes remain available and their stable URLs are preserved.
- All 14 organisation repositories remain discoverable with their declared roles.
- The six navigation groups remain intact unless a separately reviewed change justifies a modification.
- The six existing human journeys are improved rather than duplicated; the marketing/industry journey is added as a distinct missing audience.
- Machine consumers have a clear manifest-first path separate from human persona navigation.
- Every journey identifies its source repositories, relevant tools, evidence type and limitations.
- The discovery manifest's repository version, head and pushed-date values match the version projection.
- llms.txt, agent-discovery.json, site-inventory.json, ecosystem.json and versions.json remain mutually consistent.
- Validator wording does not claim universal normative compliance from a bounded site check.
- Conformance, evaluation, registry publication, governance and exemplar evidence are not conflated.
- No journey implies production execution, authority grant, independent adoption or operational effectiveness without source evidence.
- Static publication, accessibility, responsive and Chromium/Firefox/WebKit browser assurance pass.

## 10. Review boundary

This document records the verified inventory and proposes the persona-led content architecture. It is a blueprint for review, not authorisation for broad implementation.

The next implementation proposal should be based on the accepted journey model and should begin with discovery integrity, since machine consumers depend on accurate source snapshots. Subsequent changes should be submitted as separate, reviewable pull requests.
