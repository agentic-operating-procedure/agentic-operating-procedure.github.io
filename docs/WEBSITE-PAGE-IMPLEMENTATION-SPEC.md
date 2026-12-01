# Website Page-Level Implementation Specification

**Change record:** CR-AO-WEB-001  
**Deliverable:** D2, Page-Level Implementation Specification  
**Status:** Proposed for review  
**Baseline:** Organisation-to-Website Alignment Matrix, merged PR #31  
**Website:** https://agentic-operating-procedure.github.io/

## 1. Purpose and authority

This specification translates the approved organisation-to-website alignment matrix into an implementable page, navigation, content and data contract.

The website is the public-facing interface to the Agentic Operating Procedure GitHub organisation. The organisation repositories remain authoritative for their declared domains. The website is a discovery, explanation, learning and navigation layer.

This deliverable specifies the changes to make. It does not implement them.

## 2. Verified implementation baseline

The current website repository already contains useful infrastructure that should be retained and evolved rather than replaced:

- `tools/build_pages.py` is the canonical page generator.
- `js/shell.js` owns the shared navigation and page shell.
- `data/ecosystem.json` is the repository inventory consumed by the estate explorer.
- `data/versions.json` is the current version/head/pushed-date projection.
- `data/site-inventory.json` is generated from the page metadata in the generator.
- `agent-discovery.json` and `llms.txt` expose machine-readable discovery and authority boundaries.
- `estate.html` and `js/estate-explorer.js` expose repository, version and page inventory.
- The original homepage direction is the restored editorial front door with the schematic six-domain system map, persona journeys, lifecycle, tools and evidence sections. The full-screen Three.js board from PR #29 is not the approved design.

The existing inventory currently contains 14 organisation-level entries: the `.github` profile repository and 13 substantive domain repositories. The website repository is the publication layer and is not counted as a domain repository.

The current navigation is grouped as Explore, Apply, Tools and Govern. The page inventory contains 14 routes, including five browser tools. This is a useful foundation, but it does not yet expose the full repository architecture as clearly as the approved matrix requires.

## 3. Implementation principles

1. Preserve the restored editorial design, visual identity, accessible interactions and useful existing page content.
2. Improve information architecture and source traceability before introducing new visual complexity.
3. Retain static HTML generation and the current lightweight JavaScript approach unless a separately approved change demonstrates a need to replace it.
4. Keep the existing page URLs stable wherever possible. If a route is renamed, provide a redirect or durable alias.
5. Make repository ownership visible at the point where a concept, specification, architecture component, tool, assurance claim or adoption resource is presented.
6. Do not copy normative content into the site as if the site were its source. Summarise, explain and link to canonical sources.
7. Distinguish normative specification, reference architecture, implementation, conformance, evaluation, registry publication and adoption evidence.
8. Never imply that a browser demonstration is a production execution service.
9. Never infer independent adoption, certification, production readiness or operational effectiveness from a successful local test or synthetic exemplar.
10. Keep human navigation and machine discovery generated from a consistent inventory wherever practical.

## 4. Target navigation

Use a compact grouped navigation. Avoid a ten-item flat top bar.

| Navigation group | Primary routes | Repository authorities represented |
|---|---|---|
| **Understand** | Home, Concepts, Foundations and Landscape links | `aop-foundations`, `aop-landscape` |
| **Specify and design** | Specification, Architecture / Pipeline | `aop-spec`, `aop-architecture` |
| **Engineer** | Operational grounding, Tools Workbench, Reference Runtime | `aop-context-graph`, `aop-toolkit`, `aop-reference-harness` |
| **Assure and publish** | Conformance, Evaluation, Registry and Estate | `aop-conformance`, `aop-evaluation`, `aop-registry` |
| **Adopt and learn** | Adoption, Worked Examples / Exemplar | `aop-adoption`, `aop-examples` |
| **Govern** | Governance, Repository Directory, Contribute | `aop-governance`, `.github` |

The grouped labels are user-facing navigation categories, not repository boundaries. Existing tool routes remain accessible through Tools Workbench and relevant contextual links. The repository directory remains a direct route to all 14 organisation-level entries.

### Navigation behaviour

- Keep the shared navigation consistent across every page.
- Clearly indicate the active route and preserve keyboard operation.
- On narrow screens, provide a usable collapsed navigation without hiding the current location.
- Ensure every menu item has a meaningful destination and no placeholder links.
- The organisation GitHub link must remain easy to reach from the header or footer.
- Provide a visible route to contribution guidance from Governance and the repository directory.

## 5. Page-level specification

### 5.1 Home — `index.html`

**Purpose:** Organisational front door and orientation.

Required content:
- A clear statement of what the Agentic Operating Procedure organisation exists to define, enable and assure.
- A precise distinction between Agentic Operations as the broader operating model and AOP as the procedure specification and governed execution artefact.
- A short explanation of how the organisation's repositories work together.
- Persona/objective journeys for:
  - Executive and transformation leaders.
  - Operations and process owners.
  - Enterprise and solution architects.
  - Developers and agent engineers.
  - Risk, assurance and audit stakeholders.
  - Contributors and AI/machine consumers.
- The lifecycle with repository ownership attached to each stage.
- Direct entry points to the specification, architecture, toolkit, reference harness, conformance, evaluation, adoption and examples.
- A concise view of the organisation's repository domains and link to the complete directory.
- An evidence/status section that distinguishes specification, tested implementation, synthetic demonstration and prospective adoption.

Preserve the existing editorial layout and schematic system-map concept. The map must clarify the actual repository architecture and should not become a full-screen canvas or obscure normal page navigation.

### 5.2 Concepts — `concepts.html`

**Authority:** `aop-foundations`; differentiation references `aop-landscape`.

Required content:
- Definition and scope of AOP.
- Conceptual hierarchy and terminology.
- Relationship and boundary between SOP, AOP, agent, skill, step, authority and evidence.
- Trust and delegation principles, with normative clauses linked to `aop-spec`.
- Clear source attribution for each definition or model.
- Links to foundations source, landscape and normative specification.

### 5.3 Specification — `specification.html`

**Authority:** `aop-spec`.

Required content:
- Normative status and current published version, only when verified against the source release.
- Eight dimensions and the structure of an AOP.
- Identifiers, schemas, skill contract and clause families.
- Security and authority requirements.
- Direct links to canonical schema, clauses, fixtures, release and change history.
- A visible statement that the GitHub specification is normative and this page is an explanatory index.

Do not derive a normative version from the website build date or an unverified version projection.

### 5.4 Pipeline / Architecture — `pipeline.html`

**Authority:** `aop-architecture`, with stage-specific sources `aop-context-graph`, `aop-toolkit` and `aop-reference-harness`.

Required content:
- Reference architecture and trust boundaries.
- Observation and context grounding.
- Modelling and variant/decision extraction.
- Compilation and validation.
- Bounded execution and evidence capture.
- Feedback, evaluation and controlled change.
- At each stage, identify the owning repository and link to its implementation or specification.
- Clearly distinguish the conceptual lifecycle from any one tool's implementation sequence.

### 5.5 Estate / Repository Directory — `estate.html`

**Authorities:** live organisation inventory and each repository's own README authority declarations.

Required content:
- All 13 substantive domain repositories plus `.github`.
- Repository name, title, declared authority, summary, group, direct URL and available version/head/date projection.
- Explicit note that the website repository is the presentation layer and not a domain repository.
- Search/filter and a clear distinction between unavailable metadata and missing repositories.
- Link to the source README and releases where available.
- Separate site publication inventory from repository inventory.

Integrity requirements:
- Repository count is derived from `data/ecosystem.json`, not hard-coded.
- Version projection membership is compared with the inventory.
- A missing version is shown as unavailable, not interpreted as unreleased or broken.
- The page must not silently omit repositories that lack version data.
- Grouping must not imply authority beyond the repository's declared scope.

### 5.6 Governance — `governance.html`

**Authority:** `aop-governance` for programme-level records; `.github` for organisation-wide contribution and community guidance.

Required content:
- Governance scope and boundaries.
- ADR, CR and finding lifecycle.
- Accepted decisions and active/open work, with status taken from source records.
- Programme-level governance versus repository-local change control.
- Release and contribution pathways.
- Links to contribution, security and conduct files.

Do not present a proposed or open CR as an accepted decision.

### 5.7 Tools Workbench — `tools.html`

**Authorities:** tool-specific implementation repositories and the relevant normative or assurance sources.

Required content:
- Catalogue of each browser tool with purpose, source implementation, input/output boundary and limitations.
- Clear distinction between browser-side demonstrators and canonical Python/SDK/runtime implementations.
- Links to source code, documentation and tests.
- Guidance on which tool to use for which task.
- Explicit warning that browser tools do not grant execution authority or establish production readiness.

### 5.8 Adoption — `adoption.html`

**Authority:** `aop-adoption`.

Required content:
- Six-stage procedural engineering playbook.
- Operating modes and maturity model, with exact terminology attributed to the source.
- Roles, evidence, stage gates and organisational change considerations.
- Links to canonical playbook and source artefacts.
- Distinguish a proposed adoption pathway from demonstrated adoption.

### 5.9 Exemplar and Replay — `exemplar.html`, `replay.html`

**Authority:** `aop-examples`; runtime evidence may link to `aop-reference-harness` and evaluation evidence to `aop-evaluation`.

Required content:
- Worked 5G RAN anomaly-management example and end-to-end walkthrough.
- Clear provenance and data-generation description.
- Explicit steward-run and synthetic/deterministic data status.
- Held-out cohort results described only with their cohort and evidence limitations.
- No claim of live independent adoption or production effectiveness.
- Links to the canonical example, runtime and evaluation evidence.

### 5.10 Decision-Rights Ladder — `ladder.html`

**Authority:** `aop-foundations` for conceptual hierarchy and `aop-spec` for normative authority requirements.

Required content:
- Explain what the interactive aid calculates.
- Link to the precise source clauses and model.
- Label the browser tool as an explanatory aid, not an authority source.
- Keep its assumptions and limitations visible.

### 5.11 Guardrail Playground — `playground.html`

**Authority:** `aop-reference-harness` for runtime guardrail behaviour and `aop-spec` for normative requirements.

Required content:
- State which engine or implementation is being exercised.
- State whether the browser tool calls, ports or reproduces the canonical runtime logic.
- Identify fixture/data provenance and test coverage.
- Show that the browser tool is not an operational runtime and cannot authorise real actions.

### 5.12 Validator — `validator.html`

**Authority:** `aop-spec` for schemas/clauses and `aop-conformance` for profiles and conformance test ownership.

Required content:
- Identify the exact schema and rule/profile version implemented.
- Explain which checks are covered and which are not.
- Link to canonical fixtures and conformance profile.
- Distinguish a local browser validation result from a formal conformance certificate.

### 5.13 Visualizer — `visualizer.html`

**Authority:** `aop-architecture` for architecture and `aop-examples` for the synthetic corpus.

Required content:
- Identify source artefacts and data set.
- Explain what the visualisation represents and omits.
- Link each major stage to its owning repository.
- State that visual layout is explanatory, not normative.

### 5.14 Registry and Evaluation exposure

These are currently underrepresented as distinct destinations in the site navigation. They must be discoverable from the Assure and Publish group and the Estate page, even if initial content is a concise source-linked landing section rather than a new standalone HTML page.

- **Registry:** link to `aop-registry`; explain immutable publication, resolution and provenance. Do not conflate publication with conformance.
- **Evaluation:** link to `aop-evaluation`; explain baseline and shadow-mode evaluation. Do not conflate conformance with effectiveness.

A standalone page should be introduced only if the source material and user journey justify it.

## 6. Data and generation contract

### 6.1 Repository inventory

`data/ecosystem.json` remains the structured source consumed by the website for the repository directory. The estate sync process should keep it reconciled with the live organisation inventory and repository metadata.

The data model must preserve, at minimum:
- repository slug;
- display title;
- declared authority;
- navigation/discovery group;
- concise source-grounded summary;
- canonical GitHub URL.

The website should not maintain a second manually curated list of repositories in page markup or JavaScript.

### 6.2 Version projection

`data/versions.json` remains a projection of source repository version, head and last-pushed date. It is not an authority register and must not be used to infer conformance, maturity, production status or adoption.

### 6.3 Site inventory and machine discovery

`data/site-inventory.json`, `agent-discovery.json` and `llms.txt` should be generated from the same page and repository data wherever feasible.

They must:
- list all published pages and tools;
- link to canonical repositories and machine-readable artefacts;
- state the website's secondary discovery role;
- identify the normative specification and governance sources;
- preserve tool limitations and the prohibition on inferring execution authority;
- be checked for route and link integrity.

### 6.4 Source traceability

For each substantive page, provide an explicit source-repository link and, where possible, source document or release link. Page metadata should identify its owning repository or repositories. Cross-cutting explanatory pages must declare their source dependencies.

## 7. Proposed implementation sequence

Implement in small reviewable increments after this specification is approved.

| Increment | Scope | Principal files | Exit condition |
|---|---|---|---|
| I1 | Shared navigation and footer, repository-domain grouping, active-route and mobile behaviour | `js/shell.js`, `tools/build_pages.py`, shared CSS | Every route has consistent, accessible navigation and clear organisation entry |
| I2 | Homepage organisational front door and source-linked domain map | `tools/build_pages.py`, homepage styles and relevant data | Homepage journeys and lifecycle trace to actual repository authorities |
| I3 | Estate and machine-discovery alignment | `data/ecosystem.json`, generator, `js/estate-explorer.js`, manifest generation | All 14 organisation-level entries reconciled; pages/tools and repository links validated |
| I4 | Page content source attribution and domain reconciliation | Concepts, specification, pipeline, adoption, governance and exemplar pages | Every substantive topic has source attribution and no conflicting authority claim |
| I5 | Tool provenance and assurance distinctions | Tools, playground, validator, visualizer, ladder, replay | Each tool has explicit source, scope, limitations and evidence links |
| I6 | End-to-end validation and publication | CI, generated artefacts, estate sync and Pages deployment | CI passes; generated inventory is complete; live site matches approved sources |

Each increment must retain the original editorial design direction and avoid unrelated rewrites.

## 8. Validation and acceptance criteria

### Content and source integrity
- Every domain repository in the live organisation inventory is represented in the estate directory.
- Every substantive page identifies its owning source repository or repositories.
- Normative claims resolve to `aop-spec`.
- Governance claims resolve to `aop-governance` or the appropriate organisation/repository record.
- Conformance and evaluation remain separate.
- Registry publication is not described as certification.
- Demonstration status and synthetic data limitations remain explicit.

### Navigation and accessibility
- Every route is reachable through navigation, contextual links or the repository directory.
- No broken internal links, dead menu items or unlabelled controls.
- Keyboard navigation and visible focus are preserved.
- Responsive navigation is usable at narrow and wide viewports.
- Existing direct URLs remain valid.

### Data and build integrity
- Repository inventory and version projection reconciliation are explicit.
- Generated page inventory matches actual published pages.
- Tool destinations resolve to published pages.
- Machine discovery manifests match the generated site and preserve authority policy.
- Estate sync does not overwrite hand-maintained source material with stale or incomplete projections.
- Re-running the generator produces no uncommitted or unexplained differences.

### Publication
- Site assurance and cross-browser checks pass.
- Pages deployment succeeds.
- Published content and links match the approved repository source.
- The scheduled/manual estate-sync to Pages deployment trigger remains intact.

## 9. Out of scope

- Replacing the static-site architecture.
- Introducing a new JavaScript framework or heavyweight visualisation library.
- Reintroducing the full-screen Three.js circuit-board homepage.
- Rewriting canonical content in the source repositories.
- Changing AOP normative semantics, schemas or conformance clauses.
- Claiming independent adoption, certification or production readiness without source evidence.
- Changing the operating model or merging the Agentic-Operation organisation's scope into this site.

## 10. Review decision requested

Approve this page-level implementation specification as D2 of CR-AO-WEB-001. The next implementation PR should then begin with I1, shared navigation and page-shell alignment, followed by the homepage and estate changes in the sequence above.
