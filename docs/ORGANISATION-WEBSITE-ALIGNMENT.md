# Organisation-to-Website Alignment Matrix

**Change record:** CR-AO-WEB-001  
**Deliverable:** D1, Organisation-to-Website Alignment Matrix and Information Architecture  
**Status:** Proposed for review  
**Baseline:** GitHub organisation `agentic-operating-procedure`, repository inventory on 1 December 2026  
**Website:** https://agentic-operating-procedure.github.io/

## 1. Purpose

The website is the public-facing user interface of the Agentic Operating Procedure GitHub organisation. It is not an independent publication with a parallel information architecture, nor a replacement for the repositories.

Its job is to help people understand the programme, find the authoritative material, use the tools and examples, and follow the organisation's work. The GitHub repositories remain the sources of truth for their respective domains.

This document establishes traceability between the organisation's repository estate and the website's information architecture before further homepage or page-shell implementation.

## 2. Governing principles

1. **Organisation-first:** site structure reflects the actual purpose and relationships of the organisation's repositories.
2. **Repository authority:** each repository remains authoritative only for the scope it declares. Website summaries do not supersede repository content.
3. **Traceable representation:** every substantive site topic has an identifiable owning repository or is explicitly identified as cross-cutting editorial material.
4. **No invented authority:** the site must not create new normative definitions, requirements, maturity claims, certification claims, or implementation guarantees.
5. **Useful synthesis:** the site may explain relationships and provide guided journeys, but must link to the canonical source for detail.
6. **Audience-led navigation:** users can enter by objective or persona without obscuring the underlying repository ownership.
7. **Estate currency:** repository names, descriptions, links, release state and surfaced artefacts must be reconciled against the live organisation estate.
8. **Honest status:** stable, draft, steward-run, planned, certified and production claims must reflect source evidence and must not be inferred from a page being published.

## 3. Organisation inventory and website mapping

The following inventory reflects the 13 substantive repositories present in the organisation at the baseline date. The `.github` repository is included as the organisation-wide contribution and profile source; the website repository is the presentation and publication layer.

| Repository | Repository authority | Website destination / role | Required visitor outcome |
|---|---|---|---|
| [aop-foundations](https://github.com/agentic-operating-procedure/aop-foundations) | Concept definition, six-level hierarchy, glossary, boundaries and founding paper | **Understand AOP**; Concepts / Foundations | Explain what an AOP is, how it differs structurally from an SOP, and the governing conceptual hierarchy |
| [aop-landscape](https://github.com/agentic-operating-procedure/aop-landscape) | External differentiation, prior art and standards landscape | **Understand AOP**; Landscape / Differentiation | Understand what AOP adds, what adjacent disciplines already do, and the standards grounding |
| [aop-spec](https://github.com/agentic-operating-procedure/aop-spec) | Normative eight dimensions, procedure structure, identifiers, schemas, skill contract, security and conformance clauses | **Specify an AOP**; Specification | Find the normative contract, schemas, clauses, fixtures and versioning rules |
| [aop-architecture](https://github.com/agentic-operating-procedure/aop-architecture) | Layered reference architecture, trust architecture, pipeline, deployment topologies and threat model | **Design the system**; Architecture / Pipeline | Understand the end-to-end engineering architecture and its trust boundaries |
| [aop-context-graph](https://github.com/agentic-operating-procedure/aop-context-graph) | Context Graph of Work entity model, case schema, stitching, Digital Twin of Operations, drift and observation posture | **Ground in observed work**; Context Graph / Operational grounding | Understand how real work is captured, stitched, contextualised and monitored for drift |
| [aop-toolkit](https://github.com/agentic-operating-procedure/aop-toolkit) | SOP parser, variant miner, decision-rule extractor, compiler, linter, CLI and SDK | **Build and engineer**; Toolkit / Developer resources | Discover how to parse, mine, compile and lint AOP artefacts using the implementation tools |
| [aop-reference-harness](https://github.com/agentic-operating-procedure/aop-reference-harness) | Runtime loop, external guardrail, credential broker, escalation, evidence bundle, case record and end-to-end gate | **Execute safely**; Reference harness / Guardrail | Understand bounded execution and inspect the reference implementation and its evidence |
| [aop-registry](https://github.com/agentic-operating-procedure/aop-registry) | Immutable publication, resolution, content digests and provenance-chain verification | **Discover published AOPs**; Registry | Find published, versioned AOP artefacts and inspect their provenance |
| [aop-conformance](https://github.com/agentic-operating-procedure/aop-conformance) | AOP document and harness profiles, must-fail fixtures and certification process | **Verify conformance**; Conformance | Distinguish conformance testing from operational effectiveness and inspect the applicable profiles |
| [aop-evaluation](https://github.com/agentic-operating-procedure/aop-evaluation) | Human baseline extraction, shadow-mode evaluation, metric definitions and promotion-band reading | **Evaluate outcomes**; Evaluation | Understand how agent decisions are compared with human baselines and how evidence informs promotion |
| [aop-adoption](https://github.com/agentic-operating-procedure/aop-adoption) | Six-stage procedural engineering playbook, maturity model, adoption scenarios and organisational change | **Adopt AOP**; Adoption | Plan a responsible transition from SOPs to AOPs with stage gates, roles and evidence |
| [aop-examples](https://github.com/agentic-operating-procedure/aop-examples) | Complete reproducible worked demonstrations, 5G RAN anomaly management exemplar and contribution drafts | **Learn by example**; Exemplar / Worked examples | Follow a reproducible end-to-end example and distinguish demonstrated mechanism from live-pilot claims |
| [aop-governance](https://github.com/agentic-operating-procedure/aop-governance) | Estate-level ADRs, CRs, findings, lifecycle, release policy, templates, programme plan and repository map | **Govern and contribute**; Governance | Understand how the programme changes, how decisions are recorded and how to contribute |
| [.github](https://github.com/agentic-operating-procedure/.github) | Organisation profile, contribution guidance, conduct, security and contribution templates | **About / Contribute**; Organisation and contributor guidance | Find the organisation's public introduction and contribution rules |
| [agentic-operating-procedure.github.io](https://github.com/agentic-operating-procedure/agentic-operating-procedure.github.io) | Website presentation, page generation, synced estate artefacts, browser tools and publication workflows | **Website implementation**; not a domain authority | Access the organisation's public-facing interface; understand that its content is rendered from authoritative estate sources |

## 4. Proposed information architecture

The following is a navigation model, not a proposal to create new repository boundaries.

### Primary navigation

1. **Home** — organisation purpose, AOP value proposition, principal journeys and direct routes into the estate.
2. **Understand** — foundations, concepts, hierarchy, glossary, differentiation and standards landscape.
3. **Specify** — normative model, eight dimensions, procedure structure, identifiers, schemas and security clauses.
4. **Architecture** — layered architecture, trust boundaries, observe-model-compile-execute lifecycle, deployment topologies and threat model.
5. **Engineer** — Context Graph of Work, toolkit, SDK, reference harness and developer resources.
6. **Assure** — conformance profiles, test fixtures, evaluation, human baseline, evidence and registry.
7. **Adopt** — procedural engineering playbook, maturity model, adoption scenarios and organisational change.
8. **Examples** — reproducible worked examples, walkthroughs and interactive replay.
9. **Governance** — programme governance, CRs, ADRs, findings, releases and contribution.
10. **Repository directory** — complete estate inventory with ownership, status, release/version where available, and direct GitHub links.

The exact number and labels of top-level navigation items may be refined during the design phase, but the source mapping and domain distinctions in this matrix must be preserved.

### Homepage responsibilities

The homepage should operate as an organisational front door. It should:

- state the purpose and scope of Agentic Operating Procedure accurately;
- distinguish the AOP specification from the broader Agentic Operations operating mode;
- introduce the key conceptual and engineering principles without attempting to reproduce all documentation;
- offer clear entry journeys for executive / organisational leaders, process and operations practitioners, enterprise and solution architects, developers / implementers, assurance and risk stakeholders, and AI agents / machine consumers;
- expose the end-to-end lifecycle and show which repositories own its constituent parts;
- point to the normative specification, architecture, toolkit, reference harness, conformance, evaluation, adoption and worked examples;
- surface the actual repository estate and its authoritative links;
- distinguish reference implementation evidence from claims of independent adoption or production readiness.

The original homepage's clean, editorial presentation, lifecycle, persona journeys and evidence-led approach remain the preferred visual direction. This alignment work does not authorise a return to the full-screen circuit-board homepage.

## 5. Cross-repository relationships the site must preserve

The website should explain these dependencies and authority boundaries without collapsing them into one generic workflow:

- **Concept → specification:** `aop-foundations` defines the concept; `aop-spec` defines the normative model.
- **Specification → architecture:** `aop-architecture` explains the system design and must defer to `aop-spec` where normative requirements are concerned.
- **Observed work → compilation:** `aop-context-graph` owns the observed-work substrate; `aop-toolkit` consumes it to mine and compile AOPs.
- **Compilation → execution:** `aop-toolkit` produces artefacts; `aop-reference-harness` executes them under the declared authority and security controls.
- **Execution → publication:** `aop-registry` publishes and resolves immutable artefacts and provenance; it does not define their content or certify them.
- **Conformance ≠ effectiveness:** `aop-conformance` tests whether artefacts meet declared profiles; `aop-evaluation` examines decision quality and outcomes against a human baseline.
- **Adoption → examples:** `aop-adoption` owns the migration playbook; `aop-examples` provides reproducible demonstrations, without implying an independently adopted live pilot.
- **Governance across the estate:** `aop-governance` governs programme-level change and decisions; individual repositories retain their own repository-level change control.
- **External positioning:** `aop-landscape` supports differentiation and standards context; it does not own the AOP concept or implementation.

## 6. Existing website page reconciliation

The restored site currently has pages and tools including `index.html`, `concepts.html`, `specification.html`, `pipeline.html`, `estate.html`, `governance.html`, `tools.html`, `adoption.html`, `exemplar.html`, `ladder.html`, `playground.html`, `validator.html`, `visualizer.html` and `replay.html`.

These are useful presentation routes, but their names alone do not prove organisational alignment. The implementation phase must reconcile them as follows:

| Existing route | Alignment requirement |
|---|---|
| Home | Organisational front door, not an isolated product landing page |
| Concepts | Ground in `aop-foundations`; link to `aop-landscape` for differentiation |
| Specification | Render or link to `aop-spec`; clearly identify normative source and version |
| Pipeline | Ground the stages and interfaces in `aop-architecture`, `aop-context-graph`, `aop-toolkit` and `aop-reference-harness` |
| Estate | Enumerate the actual organisation repositories and their declared authority; include `.github` and identify the website repository separately |
| Governance | Ground lifecycle, CR/ADR/FND and contribution information in `aop-governance` and `.github` |
| Tools | Identify each tool's owning implementation, purpose, limitations and source; avoid implying a browser demo is the canonical implementation |
| Adoption | Ground playbook and maturity content in `aop-adoption` |
| Exemplar / Replay | Ground the 5G RAN exemplar in `aop-examples`; retain its steward-run and synthetic-data qualifications |
| Ladder | Ground the six-level hierarchy in `aop-foundations` |
| Validator | Identify the schema and clauses in `aop-spec` and the conformance profile/test ownership in `aop-conformance` |
| Visualizer | Identify the architecture and source artefacts it visualises; do not imply the visualisation is normative |
| Playground | Identify the reference harness and guardrail as the authority; clearly label any browser port or demonstration boundary |

Pages may be combined, renamed or added where that improves usability. No existing useful content should be discarded merely to fit the proposed navigation.

## 7. Audience-to-journey mapping

| Audience | Primary question | Recommended journey | Canonical sources |
|---|---|---|---|
| Executive / operating-model leader | Why does the organisation need AOP and what changes? | Home → Understand → Adopt → Examples | Foundations, Landscape, Adoption, Examples |
| Operations / process practitioner | How do I move from an SOP to an operationally grounded AOP? | Understand → Operational grounding → Adopt → Examples | Foundations, Context Graph, Adoption, Examples |
| Enterprise / solution architect | How does the model fit together and where are trust boundaries? | Understand → Specify → Architecture → Engineer | Foundations, Spec, Architecture, Context Graph |
| Developer / implementer | How do I build, validate and execute an AOP? | Specify → Engineer → Assure → Examples | Spec, Toolkit, Reference Harness, Conformance, Examples |
| Risk / assurance / audit | What is authorised, enforced, evidenced and tested? | Specify → Architecture → Assure → Governance | Spec, Architecture, Harness, Conformance, Evaluation, Governance |
| Programme steward / contributor | How do I propose, review and release changes? | Governance → Repository directory → Contribution guidance | Governance, .github, owning repository |
| AI agent / machine consumer | Where are the canonical contracts and machine-readable artefacts? | Repository directory → Specification / Registry / Tooling | Spec, Registry, Toolkit, Conformance |

## 8. Content and data ownership model

| Information displayed | Source of truth | Website treatment |
|---|---|---|
| Concept definitions and glossary | `aop-foundations` | Summarise with direct source links; do not redefine |
| Normative clauses, schemas, identifiers and versions | `aop-spec` | Link to canonical clauses and versioned machine-readable artefacts |
| Architecture and trust boundaries | `aop-architecture` | Explain visually with source traceability |
| Repository inventory and ownership | Live GitHub organisation plus repository README authority declarations | Generate or reconcile the directory from the organisation inventory; preserve repository-declared scope |
| Release and publication status | Owning repository releases/tags and `aop-registry` where applicable | Display only when source evidence exists |
| Governance decisions and change status | `aop-governance` | Link to canonical CRs, ADRs and findings |
| Tool behaviour | Owning implementation repository and its tests | Demonstrate with clear scope and implementation links |
| Conformance claims | `aop-conformance` profiles and results | State profile, version, artefact digest and result where available |
| Evaluation and outcome claims | `aop-evaluation` reports and baseline evidence | Separate measured results from targets or hypotheses |
| Adoption claims | `aop-adoption` and evidence from adopters | Never infer adoption from a worked example |
| Worked exemplar status | `aop-examples` | Retain explicit steward-run, synthetic-data and pilot-status qualifications |
| Organisation introduction and contribution rules | `.github` | Link to profile and contributor guidance |

The website's own repository owns presentation, page generation, browser-side adaptations, synchronisation and deployment. It does not become the source of truth for any of the domains above.

## 9. Alignment findings and implementation implications

The initial reconciliation establishes the following points for implementation:

1. The organisation has 13 substantive domain repositories. The site must not present a reduced or invented estate as the complete organisation.
2. The `.github` repository is an important organisation-level source for profile and contribution guidance and must be surfaced.
3. The site repository is a rendering and publication layer, not a fourteenth domain repository.
4. The current page set has useful coverage, but a page-to-repository traceability check is required before content is considered aligned.
5. The site must distinguish the normative specification, reference architecture, runtime implementation, conformance assessment, evaluation and registry. These are separate authorities.
6. The 5G RAN exemplar is explicitly steward-run and based on synthetic deterministic data. The site must not present it as evidence of an independently adopted live pilot.
7. The existing automatic estate synchronisation is a useful mechanism, but successful synchronisation alone does not prove semantic or navigational alignment. The generated site needs completeness, link-integrity and ownership checks.

## 10. Acceptance criteria for this deliverable

- [x] Inventory reconciled against the organisation's repository search result.
- [x] Repository authority summaries grounded in the current repository READMEs.
- [x] Organisation profile and contribution repository included.
- [x] Website repository distinguished from domain authorities.
- [x] Proposed navigation mapped to repository ownership.
- [x] Existing website routes mapped to their required source authorities.
- [x] Audience journeys and cross-repository relationships recorded.
- [x] Content ownership and status-claim rules established.
- [ ] Organisation steward review and approval.
- [ ] Follow-on implementation CR/PR scoped from approved matrix.

## 11. Explicitly out of scope

This deliverable does not implement the homepage, redesign the visual system, rewrite page content, alter repository READMEs, change normative AOP semantics, or change estate synchronisation. Those changes follow only after this alignment matrix is reviewed and approved.

---

**Review decision requested:** approve this organisation-to-website mapping as the baseline for the next CR-AO-WEB-001 implementation stage, or identify specific repository, ownership, audience or navigation corrections before implementation.
