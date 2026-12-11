#!/usr/bin/env python3
"""Generate the static HTML pages of the site from a page spec.

Every page shares the same shell (header, nav, footer) and links the same
CSS + engine JS. Content pages are written here as structured HTML so the
site is fully static: no build step beyond this generator, no client-side
framework, no external dependencies.
"""
import json
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
DATA = SITE / 'data'
PAGES = {
"index.html": ("""<section class="home-hero aop-home-hero"><div class="home-hero-copy"><span class="home-kicker">Agentic Operating Procedure · procedural engineering</span><h1>Make delegated work explicit, bounded and inspectable.</h1><p class="lead">Standard operating procedures describe how work should be performed. Delegating parts of that work to agents adds questions of context, domain knowledge, decision rights, permitted actions and evidence. AOP provides a way to engineer those elements into a governed procedure, rather than treating the agent as an extra step in a workflow.</p><div class="home-actions"><a class="btn primary" href="#aop-construct">Understand the AOP construct</a><a class="btn" href="https://github.com/agentic-operating-procedure/aop-spec" target="_blank" rel="noopener noreferrer">Read the normative specification</a></div></div></section>
<section class="home-section aop-introduction" id="aop-construct" aria-labelledby="aop-construct-heading"><div class="home-section-heading"><span class="home-kicker">From SOP to AOP</span><h2 id="aop-construct-heading">A procedure is more than a sequence of tasks.</h2><p>AOP realizes an SOP as an explicit, structured model of work. It carries the operational steps together with the domain knowledge, methodology, know-how, rules, policies, decision gates, authority boundaries and evidence needed to govern execution.</p></div><div class="grid cols-3"><div class="card"><h3>Procedure model</h3><p><strong>SOP is realized by AOP.</strong> The procedure makes context, variants, conditions, responsibilities and expected outcomes explicit. It describes why and under what conditions work proceeds, not only the order of tasks.</p></div><div class="card"><h3>Delegated execution</h3><p><strong>AOP orchestrates AGENT_SKILL.</strong> An AGENT_SKILL implements one or more SOP_STEPs. An AGENT executes the AOP within its declared authority; a skill implements work but does not grant permission to perform it.</p></div><div class="card"><h3>Attributable run record</h3><p><strong>AGENT_RUN records execution.</strong> It captures the run and its SKILL_INVOCATIONs, decisions, authority outcomes and supporting evidence so that execution can be inspected and evaluated.</p></div></div></section>
<section class="home-section aop-lifecycle-intro" aria-labelledby="aop-lifecycle-heading"><div class="home-section-heading"><span class="home-kicker">The engineering lifecycle</span><h2 id="aop-lifecycle-heading">Move from observed work to governed execution.</h2><p>AOP engineering starts with the work as it actually occurs. The procedure is modelled and specified before bounded execution is introduced; evaluation and publication remain distinct assurance activities.</p></div><div class="grid cols-3"><div class="card"><h3>01 · Observe and model</h3><p>Capture operational context, cases, outcomes, variation, domain semantics and human decisions.</p></div><div class="card"><h3>02 · Specify and compile</h3><p>Define procedure steps, skills, decision rules, authority, controls and evidence against the normative model.</p></div><div class="card"><h3>03 · Execute and assure</h3><p>Run within declared boundaries, evaluate against a defined baseline, then publish verifiable artefacts and improve the procedure.</p></div></div><p class="home-evidence-note"><a href="pipeline.html">Explore the full AOP lifecycle and assurance pipeline →</a></p></section>
<section class="procedure-canvas-section procedure-explorer" aria-labelledby="procedure-canvas-heading" data-procedure-explorer>
  <div class="procedure-canvas-heading"><div><span class="home-kicker">Worked procedure · 5G radio access network</span><h2 id="procedure-canvas-heading">Explore the RAN anomaly-management procedure.</h2><p>Follow five observed anomaly profiles, inspect the action and approval paths, and examine the domain knowledge, authority and evidence that govern each response.</p></div><span class="procedure-model-status">WORKED EXAMPLE · SYNTHETIC CORPUS · NON-RUNTIME</span></div>
  <div class="procedure-explorer-context"><div><span>PROCEDURE</span><strong data-procedure-context="procedure">5G RAN anomaly management</strong></div><div><span>MODEL</span><strong data-procedure-context="model">45 cases · 5 profiles · 5 variants</strong></div><div><span>AUTHORITY</span><strong data-procedure-context="authority">Governed handoff · dispatch approval · prohibited actions</strong></div><div><span>SOURCE</span><strong data-procedure-context="source">RB-RAN-014@v8 · ADR-0014</strong></div></div>
  <div class="procedure-explorer-tabs" role="tablist" aria-label="Procedure exploration views">
    <button type="button" role="tab" id="procedure-tab-journey" aria-controls="procedure-panel-journey" aria-selected="true" tabindex="0" data-procedure-view="journey">Guided journey</button>
    <button type="button" role="tab" id="procedure-tab-map" aria-controls="procedure-panel-map" aria-selected="false" tabindex="-1" data-procedure-view="map">Procedure map</button>
    <button type="button" role="tab" id="procedure-tab-knowledge" aria-controls="procedure-panel-knowledge" aria-selected="false" tabindex="-1" data-procedure-view="knowledge">Knowledge &amp; governance</button>
  </div>
  <div class="procedure-explorer-layout">
    <div class="procedure-explorer-main">
      <section id="procedure-panel-journey" class="procedure-view-panel" role="tabpanel" aria-labelledby="procedure-tab-journey" data-procedure-panel="journey">
        <div class="procedure-view-heading"><div><span class="procedure-view-kicker">START HERE</span><h3>Follow a procedure path</h3><p>Choose one of the five observed profiles and step through its governed response.</p></div><div class="procedure-path-switch" role="group" aria-label="Choose an anomaly profile"></div></div>
        <div class="procedure-journey-progress"><span id="procedure-journey-count">Step 1 of 5</span><div><span id="procedure-journey-progress"></span></div></div>
        <div id="procedure-journey-steps" class="procedure-journey-steps" role="group" aria-label="Ordered procedure stages"></div>
        <div class="procedure-journey-controls"><button type="button" class="btn" id="procedure-journey-previous" disabled>Previous</button><button type="button" class="btn primary" id="procedure-journey-next">Next step</button></div>
      </section>
      <section id="procedure-panel-map" class="procedure-view-panel" role="tabpanel" aria-labelledby="procedure-tab-map" data-procedure-panel="map" hidden>
        <div class="procedure-view-heading"><div><span class="procedure-view-kicker">INTERACTIVE STRUCTURE</span><h3>See the procedure as a connected flow</h3><p>Select any element to inspect its role, constraints and relationships.</p></div></div>
        <div id="procedure-map" class="procedure-map" role="group" aria-label="Interactive procedure map"></div>
        <div class="procedure-map-legend"><span><i></i> Activity</span><span><i class="type-decision"></i> Decision</span><span><i class="type-actor"></i> Actor</span><span><i class="type-evidence"></i> Evidence</span></div>
      </section>
      <section id="procedure-panel-knowledge" class="procedure-view-panel" role="tabpanel" aria-labelledby="procedure-tab-knowledge" data-procedure-panel="knowledge" hidden>
        <div class="procedure-view-heading"><div><span class="procedure-view-kicker">SEMANTIC DEPTH</span><h3>What makes the procedure meaningful?</h3><p>The procedure binds context semantics, observed variants, reusable skills, authority and evidence.</p></div></div>
        <div id="procedure-knowledge" class="procedure-knowledge"></div>
        <div class="procedure-relationship-section"><h4>Declared relationships</h4><p>Relationship types distinguish sequence, constraints, branching and evidence. They are not interchangeable connectors.</p><div id="procedure-relationships" class="procedure-relationships"></div></div>
      </section>
      <p class="procedure-explorer-status" id="procedure-explorer-status" role="status" aria-live="polite">Loading the illustrative procedure model…</p>
    </div>
    <aside class="procedure-inspector" aria-live="polite" aria-labelledby="procedure-inspector-title">
      <div class="procedure-inspector-head"><span id="procedure-inspector-type">PROCEDURE ELEMENT</span><h3 id="procedure-inspector-title">Cell anomaly detected</h3><p id="procedure-inspector-summary">Select a journey step or map element to inspect its role and governed behaviour.</p></div>
      <dl class="procedure-inspector-fields procedure-inspector-core">
        <div><dt>Responsible actor</dt><dd id="procedure-inspector-actor">Network monitoring and NOC operations.</dd></div>
        <div><dt>Expected result</dt><dd id="procedure-inspector-output">Case reference and attributable initial context.</dd></div>
      </dl>
      <details class="procedure-inspector-detail" id="procedure-inspector-authority">
        <summary>Authority and controls</summary>
        <dl class="procedure-inspector-fields"><div><dt>Control / condition</dt><dd id="procedure-inspector-control">Bind the case to a cell and preserve source identity and event time.</dd></div></dl>
      </details>
      <details class="procedure-inspector-detail" id="procedure-inspector-evidence">
        <summary>Inputs and evidence</summary>
        <dl class="procedure-inspector-fields"><div><dt>Inputs</dt><dd id="procedure-inspector-inputs">Alarm records, cell identity and KPI observations.</dd></div></dl>
      </details>
      <details class="procedure-inspector-detail" id="procedure-inspector-semantics">
        <summary>Semantic relationships and provenance</summary>
        <dl class="procedure-inspector-fields"><div><dt>Relationships</dt><dd id="procedure-inspector-relationships">Entry point for all five observed profiles.</dd></div></dl>
        <div class="procedure-inspector-source"><b>Source alignment</b><span id="procedure-inspector-source">RB-RAN-014@v8 · AP-RAN-014@v0.2.2 · ADR-0014</span></div>
      </details>
    </aside>
  </div>
  <p class="procedure-boundary"><strong>Evidence boundary.</strong> Steward-run reference example using 45 deterministic synthetic cases. It demonstrates rule fidelity and mechanism correctness, not live-network performance, independent adoption or operational improvement. See the <a href="https://github.com/agentic-operating-procedure/aop-examples/blob/main/docs/aop-5g-anomaly-management-walkthrough-examples-scope.md" target="_blank" rel="noopener noreferrer">worked walkthrough</a> and <a href="https://github.com/agentic-operating-procedure/aop-examples" target="_blank" rel="noopener noreferrer">example repository</a>.</p>
</section>
<section class="home-section procedure-reading"><div class="home-section-heading"><span class="home-kicker">How to read the procedure</span><h2>Read the semantics, not just the diagram.</h2><p>The canvas is a view of structured procedure data. Each object has a defined role, and each relationship carries meaning beyond its visual connection.</p></div><div class="grid cols-3"><div class="card"><h3>Structure and decisions</h3><p>A trigger establishes why work begins. Steps describe work. Decision gates evaluate conditions and route the procedure through explicit branches.</p></div><div class="card"><h3>Actors and authority</h3><p>Agent and human activities are distinct. Authority controls define the boundary of permitted work; an agent can evaluate a boundary but cannot create its own authority. Skills are represented when declared by the source model.</p></div><div class="card"><h3>Evidence and outcomes</h3><p>Evidence records capture decisions and rationale. Outcomes make completion explicit. Review and escalation paths preserve human judgement where the procedure requires it.</p></div></div><p class="home-evidence-note">Not every AOP uses every object type shown here. Typed relationships describe sequence, constraint, branching and evidence; their visual lines are not interchangeable.</p></section>
<section class="home-section procedure-engineering"><div class="home-section-heading"><span class="home-kicker">From SOP to AOP</span><h2>Engineer from observed work to governed delegation.</h2><p>Transformation begins with the work as performed, not with an assumed agent workflow. The engineering lifecycle makes variation, decisions, authority and evidence explicit before bounded execution is considered.</p></div><div class="grid cols-3"><div class="card"><h3>01 · Observe work</h3><p>Ground the procedure in cases, context, outcomes and human decisions.</p><a href="https://github.com/agentic-operating-procedure/aop-context-graph" target="_blank" rel="noopener noreferrer">Context Graph of Work →</a></div><div class="card"><h3>02 · Discover variation</h3><p>Identify procedural variants, recurring decisions, constraints and reusable skills.</p><a href="https://github.com/agentic-operating-procedure/aop-toolkit" target="_blank" rel="noopener noreferrer">Procedural engineering toolkit →</a></div><div class="card"><h3>03 · Specify and assure</h3><p>Express the procedure against the normative contract, then test conformance and evaluate outcomes separately.</p><a href="https://github.com/agentic-operating-procedure/aop-spec" target="_blank" rel="noopener noreferrer">Normative specification →</a> · <a href="https://github.com/agentic-operating-procedure/aop-conformance" target="_blank" rel="noopener noreferrer">Conformance →</a> · <a href="https://github.com/agentic-operating-procedure/aop-evaluation" target="_blank" rel="noopener noreferrer">Evaluation →</a></div></div></section>
<section class="home-section home-journey-section" aria-labelledby="home-journeys-heading"><div class="home-section-heading"><span class="home-kicker">Start with your objective</span><h2 id="home-journeys-heading">Choose the work you need to do.</h2><p>Each journey connects a practical question to a learning sequence, the repositories that own the relevant detail, and tools that help inspect it. Follow the steps in order or enter at the point most relevant to your work.</p></div><div class="grid cols-3 home-personas">
<article class="card home-card"><span class="home-card-label">Business leadership and transformation</span><h3><a href="adoption.html">Understand the proposition and adoption path</a></h3><p>Assess what changes when procedures become engineered, governed structures for delegated work.</p><ol class="home-journey-steps"><li><a href="concepts.html">Understand the AOP construct</a></li><li><a href="pipeline.html">Follow the engineering lifecycle</a></li><li><a href="https://github.com/agentic-operating-procedure/aop-adoption" target="_blank" rel="noopener noreferrer">Review adoption scenarios and maturity</a></li><li><a href="governance.html">Understand decision rights and governance</a></li></ol><p class="home-journey-boundary">Evidence boundary: adoption guidance and synthetic demonstrations do not establish validated ROI, independent adoption or production outcomes.</p></article>
<article class="card home-card"><span class="home-card-label">Operations and process ownership</span><h3><a href="exemplar.html">Engineer a governed procedure</a></h3><p>Move from observed work and case context to explicit variants, decision rules, authority and evidence.</p><ol class="home-journey-steps"><li><a href="exemplar.html">Follow the 5G worked example</a></li><li><a href="https://github.com/agentic-operating-procedure/aop-context-graph" target="_blank" rel="noopener noreferrer">Ground work in operational context</a></li><li><a href="https://github.com/agentic-operating-procedure/aop-toolkit" target="_blank" rel="noopener noreferrer">Discover variants and procedural knowledge</a></li><li><a href="specification.html">Express the procedure against the specification</a></li></ol><p class="home-journey-tools"><a href="playground.html">Guardrail Playground</a> · <a href="replay.html">Exemplar Replay</a></p><p class="home-journey-boundary">Evidence boundary: the RAN example is synthetic and steward-run; it is not live-network or operational-performance evidence.</p></article>
<article class="card home-card"><span class="home-card-label">Enterprise architecture and R&amp;D architecture</span><h3><a href="concepts.html">Trace the architecture and trust boundaries</a></h3><p>Connect the conceptual model to context, runtime components, deployment patterns and provenance.</p><ol class="home-journey-steps"><li><a href="concepts.html">Establish the foundational concepts</a></li><li><a href="pipeline.html">Trace the lifecycle architecture</a></li><li><a href="https://github.com/agentic-operating-procedure/aop-architecture" target="_blank" rel="noopener noreferrer">Inspect the reference architecture</a></li><li><a href="https://github.com/agentic-operating-procedure/aop-context-graph" target="_blank" rel="noopener noreferrer">Explore operational context and relationships</a></li><li><a href="https://github.com/agentic-operating-procedure/aop-reference-harness" target="_blank" rel="noopener noreferrer">Inspect runtime and trust controls</a></li></ol><p class="home-journey-tools"><a href="visualizer.html">Pipeline Visualizer</a> · <a href="ladder.html">Decision-Rights Ladder</a></p><p class="home-journey-boundary">Evidence boundary: reference architecture and implementation artefacts are not proof of production deployment or topology assurance.</p></article>
<article class="card home-card"><span class="home-card-label">Engineering and platform implementation</span><h3><a href="specification.html">Build against the contracts</a></h3><p>Move from normative requirements through tooling and runtime components to conformance fixtures and worked implementations.</p><ol class="home-journey-steps"><li><a href="specification.html">Read the normative clauses and schemas</a></li><li><a href="https://github.com/agentic-operating-procedure/aop-toolkit" target="_blank" rel="noopener noreferrer">Use the procedural engineering toolkit</a></li><li><a href="validator.html">Inspect the bounded site Validator</a></li><li><a href="https://github.com/agentic-operating-procedure/aop-reference-harness" target="_blank" rel="noopener noreferrer">Study the reference harness</a></li><li><a href="https://github.com/agentic-operating-procedure/aop-conformance" target="_blank" rel="noopener noreferrer">Review conformance profiles and fixtures</a></li><li><a href="https://github.com/agentic-operating-procedure/aop-examples" target="_blank" rel="noopener noreferrer">Reproduce the worked example</a></li></ol><p class="home-journey-tools"><a href="validator.html">AOP Validator</a> · <a href="playground.html">Guardrail Playground</a></p><p class="home-journey-boundary">Evidence boundary: a site-tool pass is limited to implemented checks; it is not complete certification.</p></article>
<article class="card home-card"><span class="home-card-label">Risk, assurance and audit</span><h3><a href="governance.html">Trace claims to decisions and evidence</a></h3><p>Keep normative requirements, conformance, evaluation, registry publication and exemplar evidence distinct.</p><ol class="home-journey-steps"><li><a href="governance.html">Start with accepted decisions and change controls</a></li><li><a href="specification.html">Verify normative requirements</a></li><li><a href="https://github.com/agentic-operating-procedure/aop-conformance" target="_blank" rel="noopener noreferrer">Inspect conformance evidence</a></li><li><a href="https://github.com/agentic-operating-procedure/aop-evaluation" target="_blank" rel="noopener noreferrer">Inspect evaluation protocols and results</a></li><li><a href="https://github.com/agentic-operating-procedure/aop-registry" target="_blank" rel="noopener noreferrer">Verify registry publication and provenance</a></li><li><a href="exemplar.html">Review the exemplar and its limitations</a></li></ol><p class="home-journey-tools"><a href="ladder.html">Decision-Rights Ladder</a> · <a href="replay.html">Exemplar Replay</a></p><p class="home-journey-boundary">Evidence boundary: conformance, evaluation, registry publication and synthetic rule-fidelity evidence answer different questions.</p></article>
<article class="card home-card"><span class="home-card-label">Marketing and industry positioning</span><h3><a href="https://github.com/agentic-operating-procedure/aop-landscape" target="_blank" rel="noopener noreferrer">Explain the category and its differentiation</a></h3><p>Build a credible account of the problem, adjacent disciplines, differentiators, illustrative value and current evidence.</p><ol class="home-journey-steps"><li><a href="concepts.html">Understand what AOP is and is not</a></li><li><a href="https://github.com/agentic-operating-procedure/aop-landscape" target="_blank" rel="noopener noreferrer">Review differentiation, prior art and standards landscape</a></li><li><a href="exemplar.html">Use the worked example as an illustration</a></li><li><a href="adoption.html">Understand organisational adoption</a></li><li><a href="governance.html">Check approved claims and decision boundaries</a></li></ol><p class="home-journey-boundary">Evidence boundary: do not present synthetic demonstration as customer adoption, market validation or production effectiveness.</p></article>
<article class="card home-card"><span class="home-card-label">Contributor and ecosystem participant</span><h3><a href="governance.html">Find the right source and contribution path</a></h3><p>Identify repository ownership, accepted decisions, contribution rules and the local workflow for the domain you intend to improve.</p><ol class="home-journey-steps"><li><a href="https://github.com/agentic-operating-procedure/.github" target="_blank" rel="noopener noreferrer">Read organisation contribution guidance</a></li><li><a href="governance.html">Review governance and accepted decisions</a></li><li><a href="estate.html">Find the owning repository</a></li><li><a href="https://github.com/agentic-operating-procedure" target="_blank" rel="noopener noreferrer">Open the organisation and repository README</a></li></ol><p class="home-journey-boundary">Source boundary: repository-local guidance and accepted governance records supersede website summaries.</p></article>
</div></section>
<section class="home-section machine-discovery" aria-labelledby="machine-discovery-heading"><div class="machine-discovery-copy"><span class="home-kicker">For automated and AI consumers</span><h2 id="machine-discovery-heading">Use the machine-readable discovery contract.</h2><p>Automated consumers should not infer a human persona journey or treat discovery as authority. Start with the site orientation, reconcile the manifest and version projection, then verify normative and governance claims in their owning repositories.</p><p class="machine-discovery-links"><a class="btn primary" href="llms.txt">Read llms.txt</a> <a class="btn" href="agent-discovery.json">Inspect agent-discovery.json</a> <a class="btn" href="data/site-inventory.json">Site inventory</a> <a class="btn" href="data/versions.json">Version projection</a></p><p class="home-journey-boundary">Discovery does not grant permission, normative authority, execution rights or production readiness.</p></div></section>
<section class="home-section"><div class="home-section-heading"><span class="home-kicker">From operational work to governed execution</span><h2>A lifecycle supported by distinct repository responsibilities.</h2><p>The lifecycle is a conceptual view. Each implementation component has a defined source and authority.</p></div><div class="home-lifecycle"><div class="home-phase-grid">
<details class="home-phase" open><summary><span class="home-phase-num">01</span><strong>Observe</strong><span class="home-phase-tag">Ground in work</span></summary><p>Capture work context, cases, outcomes, constraints and human decisions.</p><a href="https://github.com/agentic-operating-procedure/aop-context-graph" target="_blank" rel="noopener noreferrer">Context Graph of Work →</a></details>
<details class="home-phase"><summary><span class="home-phase-num">02</span><strong>Model</strong><span class="home-phase-tag">Structure variation</span></summary><p>Identify procedural variants, steps, decision rules, evidence and authority boundaries.</p><a href="https://github.com/agentic-operating-procedure/aop-foundations" target="_blank" rel="noopener noreferrer">Foundations and concepts →</a></details>
<details class="home-phase"><summary><span class="home-phase-num">03</span><strong>Specify and compile</strong><span class="home-phase-tag">Make explicit</span></summary><p>Express the procedure against the normative model, then derive and validate executable artefacts.</p><a href="specification.html">Specification and schemas →</a></details>
<details class="home-phase"><summary><span class="home-phase-num">04</span><strong>Execute</strong><span class="home-phase-tag">Act within bounds</span></summary><p>Apply the reference runtime, guardrails, delegated authority, escalation and evidence capture.</p><a href="https://github.com/agentic-operating-procedure/aop-reference-harness" target="_blank" rel="noopener noreferrer">Reference harness →</a></details></div></div><div class="home-feedback"><strong>↺ Evaluate, publish and improve</strong><p>Conformance checks declared requirements; evaluation examines decision quality and outcomes; the registry publishes immutable artefacts. These responsibilities are distinct.</p><a href="pipeline.html">Explore the lifecycle and shadow mode →</a></div></section>
<section class="home-section"><div class="home-section-heading"><span class="home-kicker">Explore the workbench</span><h2>Use the browser tools as learning and validation aids.</h2><p>These tools help inspect concepts and examples. They do not provide production execution or grant authority.</p></div><div class="grid cols-3 home-tools">
<a class="card home-tool" href="playground.html"><span class="home-tool-icon">01</span><h3>Guardrail Playground</h3><p>Explore proposed actions, context facts and guardrail dispositions.</p></a><a class="card home-tool" href="validator.html"><span class="home-tool-icon">02</span><h3>AOP Validator</h3><p>Validate example procedure documents against available rules.</p></a><a class="card home-tool" href="visualizer.html"><span class="home-tool-icon">03</span><h3>Pipeline Visualizer</h3><p>Trace lifecycle stages and synthetic exemplar decisions.</p></a><a class="card home-tool" href="ladder.html"><span class="home-tool-icon">04</span><h3>Decision-Rights Ladder</h3><p>Explore risk dimensions and authority floors.</p></a><a class="card home-tool" href="replay.html"><span class="home-tool-icon">05</span><h3>Exemplar Replay</h3><p>Inspect a synthetic governed run and its evidence trail.</p></a><a class="card home-tool home-tool-all" href="tools.html"><span class="home-tool-icon">↗</span><h3>All browser tools</h3><p>Review each tool's purpose, source and limitations.</p></a></div></section>
<section class="home-section home-proof"><div class="home-section-heading"><span class="home-kicker">Assurance and evidence</span><h2>Do not conflate the evidence types.</h2><p>Each assurance activity answers a different question and is owned by a different source domain.</p></div><div class="grid cols-3"><div class="card"><h3>Conformance</h3><p>Does a procedure or implementation satisfy a declared profile and its test requirements?</p><a href="https://github.com/agentic-operating-procedure/aop-conformance" target="_blank" rel="noopener noreferrer">Conformance source →</a></div><div class="card"><h3>Evaluation</h3><p>How does agent-supported work compare with a human baseline under a defined evaluation protocol?</p><a href="https://github.com/agentic-operating-procedure/aop-evaluation" target="_blank" rel="noopener noreferrer">Evaluation source →</a></div><div class="card"><h3>Registry publication</h3><p>Can a published artefact be resolved and its immutable identity and provenance verified?</p><a href="https://github.com/agentic-operating-procedure/aop-registry" target="_blank" rel="noopener noreferrer">Registry source →</a></div></div><p class="home-evidence-note">The 5G exemplar uses synthetic data. Demonstration results do not establish independent adoption, live operational effectiveness or production readiness.</p></section>
<section class="home-section home-bottom"><span class="home-kicker">Authority and contribution</span><h2>This site is the interface, not the authority.</h2><p>Use the repository map to discover the work. Verify normative requirements in <a href="https://github.com/agentic-operating-procedure/aop-spec" target="_blank" rel="noopener noreferrer">aop-spec</a>, governance decisions in <a href="https://github.com/agentic-operating-procedure/aop-governance" target="_blank" rel="noopener noreferrer">aop-governance</a>, and each other domain's declared source repository.</p><div class="home-bottom-actions"><a class="btn primary" href="estate.html">Explore all repositories</a><a class="btn" href="https://github.com/agentic-operating-procedure" target="_blank" rel="noopener noreferrer">AOP on GitHub</a><a class="btn" href="governance.html">Governance and contribution</a></div><div id="versions" class="home-version-row" aria-label="Published source version badges"></div></section>
""", ['version-badges']),

"tools.html": ("""
<div class="hero tools-hero"><span class="pill">Interactive workbench</span><h1>Choose a tool by the work in front of you.</h1><p class="lead">The AOP workbench provides five focused instruments for examining decisions, procedure structure, lifecycle representations, authority constraints and evidence. Each tool operates on its published local data and implemented checks.</p><p>These instruments support exploration and engineering review. They are not a production execution environment, and their outputs do not replace the normative specification or independent assurance.</p></div>
<section class="page-section tools-presets" aria-labelledby="tool-presets-heading">
  <div class="section-heading"><span class="page-eyebrow">Guided starting points</span><h2 id="tool-presets-heading">Start with a concrete question.</h2><p>Each preset opens the relevant instrument with a representative example loaded. The result demonstrates one limited property of the AOP toolchain, not a general assurance claim.</p></div>
  <div class="grid cols-2 tools-catalog">
    <a class="card tools-card" href="playground.html?preset=bounded-action"><span class="tools-number">PRESET 01 · ACTION DISPOSITION</span><h3>Bounded action</h3><p>Test a cell-restart proposal within a low-severity, in-scope case context.</p><span class="tools-meta"><b>Instrument</b> Guardrail Playground</span><span class="tools-meta"><b>Demonstrates</b> A permitted action evaluated against declared context and guardrails.</span><span class="tools-link">Load bounded action →</span></a>
    <a class="card tools-card" href="playground.html?preset=out-of-scope-action"><span class="tools-number">PRESET 02 · ACTION DISPOSITION</span><h3>Out-of-scope action</h3><p>Propose an action that is absent from the AOP's permitted action set.</p><span class="tools-meta"><b>Instrument</b> Guardrail Playground</span><span class="tools-meta"><b>Demonstrates</b> Escalation without execution when a proposal falls outside the permitted set.</span><span class="tools-link">Load out-of-scope action →</span></a>
    <a class="card tools-card" href="playground.html?preset=human-decision-required"><span class="tools-number">PRESET 03 · ACTION DISPOSITION</span><h3>Human decision required</h3><p>Inspect a field-dispatch proposal that crosses the human-approval boundary.</p><span class="tools-meta"><b>Instrument</b> Guardrail Playground</span><span class="tools-meta"><b>Demonstrates</b> Approval-required disposition; the browser does not contact an approver.</span><span class="tools-link">Load approval boundary →</span></a>
    <a class="card tools-card" href="validator.html?preset=invalid-specification"><span class="tools-number">PRESET 04 · RULE CONFORMANCE</span><h3>Invalid specification</h3><p>Load a published must-fail AOP fixture and inspect its validator diagnostics.</p><span class="tools-meta"><b>Instrument</b> AOP Validator</span><span class="tools-meta"><b>Demonstrates</b> A structural or semantic conformance failure against implemented checks.</span><span class="tools-link">Load invalid specification →</span></a>
    <a class="card tools-card" href="replay.html?preset=evidence-inspection"><span class="tools-number">PRESET 05 · TRACE AND EVIDENCE</span><h3>Evidence inspection</h3><p>Open a synthetic case with an approval-required dispatch and inspect its decision path and evidence bundle.</p><span class="tools-meta"><b>Instrument</b> Exemplar Replay</span><span class="tools-meta"><b>Demonstrates</b> A synthetic execution trace and evidence presentation, not a live run record.</span><span class="tools-link">Inspect exemplar evidence →</span></a>
  </div>
</section>
<section class="page-section tools-section" aria-labelledby="tool-tasks-heading">
  <div class="section-heading"><span class="page-eyebrow">Select by task</span><h2 id="tool-tasks-heading">What do you need to investigate?</h2><p>Start with the question. The tool description identifies what you provide, what it does and what you can inspect afterwards.</p></div>
  <div class="grid cols-2 tools-catalog">
    <a class="card tools-card" href="playground.html"><span class="tools-number">01 · TEST A DECISION</span><h3>Guardrail Playground</h3><p>Would a proposed action be permitted under the selected procedure context and guardrails?</p><span class="tools-meta"><b>Input</b> A bound AOP variant, case facts and proposed action.</span><span class="tools-meta"><b>Operation</b> Evaluate the proposal against local authority and guardrail rules.</span><span class="tools-meta"><b>Inspect</b> Verdict, rule basis, diagnostics and decision history.</span><span class="tools-link">Test a decision →</span></a>
    <a class="card tools-card" href="validator.html"><span class="tools-number">02 · CHECK A PROCEDURE</span><h3>AOP Validator</h3><p>Does an AOP document satisfy the structural and semantic checks implemented by this validator?</p><span class="tools-meta"><b>Input</b> A pasted AOP JSON document or a published fixture.</span><span class="tools-meta"><b>Operation</b> Run the available schema-subset and semantic validation.</span><span class="tools-meta"><b>Inspect</b> Validation verdict and specific diagnostics.</span><span class="tools-link">Validate a procedure →</span></a>
    <a class="card tools-card" href="visualizer.html"><span class="tools-number">03 · UNDERSTAND THE LIFECYCLE</span><h3>Pipeline Visualizer</h3><p>How are observations and procedure representations related across the engineering lifecycle?</p><span class="tools-meta"><b>Input</b> A selected case from the synthetic 5G corpus.</span><span class="tools-meta"><b>Operation</b> Navigate observe, model, compile and execute representations.</span><span class="tools-meta"><b>Inspect</b> Stage-specific views, artefacts and supporting evidence.</span><span class="tools-link">Explore the lifecycle →</span></a>
    <a class="card tools-card" href="ladder.html"><span class="tools-number">04 · INSPECT AUTHORITY CONSTRAINTS</span><h3>Decision-Rights Ladder</h3><p>What minimum authority class follows from the risk characteristics of a proposed decision?</p><span class="tools-meta"><b>Input</b> Values across the five declared risk dimensions.</span><span class="tools-meta"><b>Operation</b> Derive the minimum authority constraint from those values.</span><span class="tools-meta"><b>Inspect</b> The resulting authority floor and its contributing dimensions.</span><span class="tools-link">Explore decision rights →</span></a>
    <a class="card tools-card" href="replay.html"><span class="tools-number">05 · TRACE A CASE AND ITS EVIDENCE</span><h3>Exemplar Replay</h3><p>What happened in the worked case, how was the decision reached and what evidence was recorded?</p><span class="tools-meta"><b>Input</b> A selected synthetic exemplar case.</span><span class="tools-meta"><b>Operation</b> Step through snapshot, variant match, action authorisation and evidence.</span><span class="tools-meta"><b>Inspect</b> Ordered decision steps, provenance, authority checks and evidence bundle.</span><span class="tools-link">Trace a case →</span></a>
  </div>
</section>
<section class="page-section tools-boundary" aria-labelledby="tool-selection-heading">
  <div class="section-heading"><h2 id="tool-selection-heading">Before using the instruments</h2><p>Each tool has a deliberately limited evidential role. Interpret its output according to the operation performed, not as a general assurance claim.</p></div>
  <div class="grid cols-2">
    <div class="card"><h3>Validation is bounded</h3><p>The Validator reports only the checks implemented in this published version. A passing result is not complete certification or proof that every normative requirement has been met.</p><a href="specification.html">Read the normative specification →</a></div>
    <div class="card"><h3>Examples are synthetic</h3><p>The Playground and Replay use local guardrail logic and synthetic procedure/case data. The Visualizer presents a synthetic 5G corpus, not a live operational pipeline.</p><a href="exemplar.html">Review the worked example and its limitations →</a></div>
    <div class="card"><h3>Authority is not granted here</h3><p>The Ladder derives a minimum authority constraint from selected risk inputs. It does not approve an action, assign a role or grant an agent authority.</p><a href="governance.html">Understand decision authority and governance →</a></div>
    <div class="card"><h3>Results are not operational evidence</h3><p>Browser-tool results do not establish production readiness, live effectiveness, independent evaluation or certification. No tool on this page executes enterprise or network actions.</p><a href="estate.html#coverage">Review published conformance and evaluation sources →</a></div>
  </div>
</section>
<section class="page-section reference-actions"><h2>Continue to the source material</h2><p>Use the tools to explore the concepts, then consult the repositories that own the normative model, engineering methods, conformance profiles and evaluation protocols.</p><div class="reference-actions"><a href="concepts.html">AOP concepts</a> · <a href="specification.html">Normative specification</a> · <a href="estate.html">Repository estate</a> · <a href="governance.html">Governance</a></div></section>
""", []),

"concepts.html": ("""
<div class="hero"><h1>Concepts</h1>
<p class="lead">The six-level hierarchy, the eight mandatory dimensions, the governing principle, and the trust architecture.</p></div>

<h2>The six-level hierarchy</h2>
<div id="hierarchy"></div>

<h2>The eight mandatory dimensions</h2>
<p>Every AOP populates all eight. An AOP that omits one is not a degraded AOP; it is not an AOP.</p>
<div id="dimensions" class="grid cols-2"></div>

<h2 id="trust">The trust architecture</h2>
<p>Four assurance mechanisms, and the order matters: prevent is structural, verify is independent, oversee is human, audit is total.</p>
<div class="grid cols-2" data-section="trust-architecture"></div>

<h2>The governing principle</h2>
<div class="card"><h3>The procedure governs the agent</h3>
<p>The agent operates within the authority, the constraints and the assurance requirements the AOP establishes. It cannot self-authorise: the authority check is performed by a component outside the model context, so the agent cannot influence the outcome of the check that governs it.</p>
<p>This is the single technical commitment on which the rest of the estate rests. Every other design decision is downstream of it.</p></div>

<h2>The compile-and-run loop</h2>
<pre>   observe --&gt; model --&gt; compile --&gt; execute
      ^                               |
      |                               v
      +--------- observed cases &lt;--- evidence</pre>
<p>Execution evidence becomes new observation; the AOP stays true to the work because it is continuously re-derived from the work. Loop hygiene rules (origin tagging, the protected human reservoir) keep the baseline from learning the agent's own behaviour.</p>

<h2>Relationship to the Zero-Trust Agent Framework</h2>
<p><a href="https://github.com/Zero-TAF" target="_blank" rel="noopener">Zero-TAF</a> is the recognised trust framework whose runtime realisation AOP profiles: Zero-TAF defines the trust semantics (no implicit trust; the decision as the protected unit; per-task signed mandates); this programme binds them into procedural execution. The mapping direction is one-way and recorded in <a href="https://github.com/agentic-operating-procedure/aop-governance" target="_blank" rel="noopener">aop-governance</a> (CR-038).</p>
""", ['render-concepts']),

"specification.html": ("""
<div class="hero"><h1>The normative specification</h1>
<p class="lead">Clause families with stable identifiers, machine-readable schemas, and a reference validator. Normative text uses RFC 2119 key words; conformance is clause-by-clause.</p>
<div id="versions" style="margin-top:20px; display:flex; gap:8px; flex-wrap:wrap"></div></div>

<h2>Clause families</h2>
<div id="clauseFamilies" class="grid cols-2"></div>

<h2>The schemas</h2>
<p>Three machine-readable schemas, validated by the reference implementation in Python and by this site's JavaScript port (parity-verified against the fixture set).</p>
<div id="schemas"></div>

<h2>Conformance tiers</h2>
<p>Every suite is binary: no partial conformance, no waiveable checks. Tiers are named claims over cumulative suite supersets.</p>
<div id="tiers"></div>

<h2>Interact with the specification</h2>
<p><a class="btn primary" href="validator.html">Validate an AOP document</a> &nbsp; <a class="btn" href="ladder.html">Explore the decision-rights ladder</a></p>
""", ['render-specification']),

"pipeline.html": ("""
<header class="hero page-intro page-intro-lifecycle"><p class="page-eyebrow">Specify / Lifecycle architecture</p><h1>The compile-and-run pipeline</h1>
<p class="lead">Observe, model, compile, execute: a closed loop, not a relay. Execution evidence becomes new observation; the AOP stays true to the work.</p><p class="page-intro-note">A conceptual view of the lifecycle, its control points and the evidence required at each stage. The page explains the model; implementation authority remains with the source repositories.</p></header>
<section class="page-section lifecycle-overview" aria-labelledby="lifecycle-overview-heading"><div class="section-heading"><span class="section-index">01 / LIFECYCLE</span><h2 id="lifecycle-overview-heading">From observed work to governed execution</h2><p>Follow the four stages and inspect the outputs that should be produced before work advances.</p></div><div id="pipeline"></div></section>
<section class="page-section lifecycle-shadow" aria-labelledby="shadow-mode-heading"><div class="section-heading"><span class="section-index">02 / PROMOTION GATE</span><h2 id="shadow-mode-heading">Shadow mode: the bridge into execution</h2><p>Observation-only evaluation provides evidence for a controlled promotion decision.</p></div><div class="lifecycle-explanation"><p>The compiled AOP first runs in observation-only mode against live cases: the guardrail decides what it would do, nothing executes, and every decision is compared with the choice the human actually made. Promotion to bounded execution is a decision made against the pre-registered agreement band, not against confidence.</p><p>Shadow-mode agreement is not, by itself, proof of production readiness. Promotion requires the predeclared evaluation criteria, independent review, governance approval and the applicable operational safeguards.</p></div></section>
<section class="page-section lifecycle-actions" aria-labelledby="lifecycle-actions-heading"><div class="section-heading"><span class="section-index">03 / CONTINUE</span><h2 id="lifecycle-actions-heading">Explore the lifecycle in practice</h2><p>Move from the conceptual sequence to a worked trace or a governed case.</p></div><p><a class="btn primary" href="visualizer.html">Visualise the exemplar through the pipeline</a> &nbsp; <a class="btn" href="replay.html">Replay a governed run</a></p></section>
""", ['render-pipeline']),

"estate.html": ("""
<div class="hero"><span class="home-kicker">Source and publication inventory</span><h1>Explore the AOP ecosystem.</h1>
<p class="lead">A reconciled view of the authoritative repository estate, the published website surface and its interactive tools. This site is a discovery layer. Normative authority remains with source repositories and governance records.</p>
<div id="versions" style="margin-top:20px; display:flex; gap:8px; flex-wrap:wrap"></div><div id="estate-reconciliation" class="estate-stats"></div></div>
<section class="estate-section"><h2>Authoritative repositories</h2><p>Browse by responsibility, authority or repository name. The inventory and version projection are checked for matching repository membership.</p>
<div class="estate-controls"><label for="estate-search">Search repositories</label><input id="estate-search" type="search" placeholder="Search by name, role, description…"><label for="estate-filter">Filter by responsibility</label><select id="estate-filter"><option value="">All responsibilities</option></select></div><div id="estate-repositories" class="grid cols-3 estate-cards"></div></section>
<section class="estate-section"><h2>Published website inventory</h2><p>Pages and tools are counted separately. Tool destinations are a subset of the published page inventory, not additional pages.</p><div id="estate-publications" class="grid cols-3"></div></section>
<section class="estate-section"><h2>Conformance coverage</h2><p>The requirement-to-fixture coverage map states what is tested and, just as deliberately, what is not.</p><div id="coverage"></div></section>
""", ['render-estate-explorer']),
"adoption.html": ("""
<div class="hero"><h1>Adoption</h1>
<p class="lead">The six-stage playbook, the five operating modes, the maturity model, and the organisational shift from corridor execution to exception ownership.</p></div>
<h2>The six stages</h2>
<div id="stages"></div>
<h2>The operating modes</h2>
<p>Modes attach per action class. Authority classes in the AOP cap the modes: no mode lets an executor act more permissively than the ratified rules allow, and model confidence is never a proxy for authority.</p>
<div id="modes"></div>
<h2>The maturity model</h2>
<div id="maturity"></div>
""", ['render-adoption']),

"exemplar.html": ("""
<div class="hero"><h1>The 5G exemplar</h1>
<p class="lead">A telecom service provider managing a complex 5G mobile network: classic SOP in, governed AOP out, humans and AI agents working anomaly management together.</p></div>
<h2>The transformation</h2>
<div id="transform"></div>
<h2>Current reproduction: rule fidelity</h2>
<div class="card"><h3>RAN AOP v0.2.2 · steward-run synthetic evidence</h3>
<p>The current source chain is SOP <code>RB-RAN-014@v8</code>, governance decision <code>ADR-0014</code>, and compiled AOP <code>AP-RAN-014@v0.2.2</code>. The compiled AOP remains <b>draft, not released and not effective</b>.</p>
<div class="grid cols-2">
  <div><b>45</b><p>deterministic synthetic cases in the development cohort</p></div>
  <div><b>255</b><p>per-action comparisons (265 action observations)</p></div>
  <div><b>1.0</b><p>agreement rate</p></div>
  <div><b>0</b><p>authority violations</p></div>
  <div><b>15</b><p>conservative deviations</p></div>
  <div><b>10</b><p>G1-authorised deltas, classified separately</p></div>
</div>
<p>The shadow report is observation-only: nothing was executed. These results support steward-run rule fidelity and mechanism correctness for the synthetic corpus. They do not establish held-out generalisation, independent adoption, live-network performance, operational effectiveness or approval for operational use.</p>
<p><a href="https://github.com/agentic-operating-procedure/aop-examples/blob/main/compiled/AP-RAN-014-v022.json" target="_blank" rel="noopener noreferrer">Compiled AOP v0.2.2</a> · <a href="https://github.com/agentic-operating-procedure/aop-examples/blob/main/reports/shadow-latest.json" target="_blank" rel="noopener noreferrer">Shadow report</a> · <a href="https://github.com/agentic-operating-procedure/aop-governance/blob/main/decisions/ADR-0014.md" target="_blank" rel="noopener noreferrer">ADR-0014</a></p></div>
<h2>Interact</h2>
<p><a class="btn primary" href="replay.html">Replay a governed run</a> &nbsp; <a class="btn" href="visualizer.html">See the pipeline on this data</a></p>
<h2>Canonical bindings</h2>
<p>Every baseline metric binds to a published <code>dea:metric-*</code> record in the OpenDEA metrics catalog, and the process is lodged as a contribution to the OpenDEA business-process catalog. Five canonical references, zero declared gaps remaining on the metrics side; the process entity assignment is pending the catalog's maintainer reclassification.</p>
""", ['render-exemplar']),

"governance.html": ("""
<div class="hero"><h1>Governance</h1>
<p class="lead">Decision, change request, finding: three artefact classes, one decision authority, and a reviewer-independence layer that disciplines claims.</p></div>
<h2>The three artefact classes</h2>
<div class="grid cols-3">
  <div class="card"><h3>ADR</h3><p>What was decided, and why. Immutable once accepted; superseding creates a new ADR.</p></div>
  <div class="card"><h3>Change request</h3><p>A proposed change to the estate, the model, or a published artefact. Repository creation is a CR, not an edit.</p></div>
  <div class="card"><h3>Finding</h3><p>What an investigation found, with the evidence. How the programme distinguishes verified from asserted.</p></div>
</div>
<h2>Reviewer independence and claims discipline</h2>
<div class="card"><p>Normative changes carry review from outside the authoring path. Two-approval quorum with <b>recorded dissent that travels with dependent claims</b>. Appeals through findings. Public claims cite version, profile, cohort, protocol, result and limitations. Invalidated claims are withdrawn in the place they were published.</p></div>
<h2>Decision rights</h2>
<p>Decision authority for structural change rests with the programme owner. Agents surface options with consequences; they do not decide. Every structural change is audited against the cascade checklist and lands through a change request with the cross-check recorded.</p>
<h2>The full record</h2>
<p>The complete CR register (CR-001 to CR-037) with landing states and named remainders is published in <a href="https://github.com/agentic-operating-procedure/aop-governance/blob/main/docs/cr-register.md" target="_blank" rel="noopener">aop-governance</a>, and the raw register file is synced into this site's data.</p>
<pre id="crRegister" style="max-height:420px; overflow:auto"></pre>
""", ['render-governance']),
}

PAGES['playground.html'] = ("""
<div class="hero"><h1>Guardrail Playground</h1>
<p class="lead">Propose actions against the real guardrail engine with the 5G exemplar AOP bound. Edit the case facts, inject a hostile untrusted fact, propose a shell route, flood a budget: the decision you see is the certified decision sequence, unmodified.</p></div>
<div id="tool-root"></div>
<p style="color:var(--ink-soft); font-size:13.5px">Untrusted facts are invisible to the decision point (NM-STR-16). Prohibited routes fail at the permitted-set check (NM-CON-1). Irreversible actions are raised to approval (NM-AUT-8). Budgets escalate beside the authority check (NM-CRD-4).</p>
""", [])
PAGES['validator.html'] = ("""
<div class="hero"><h1>AOP Validator</h1>
<p class="lead">Applies the schema subset and semantic checks (CC clauses) implemented in this site release. Its JavaScript implementation is parity-checked against the Python reference on published fixtures; a passing result is not complete normative certification.</p></div>
<div id="tool-root"></div>
""", [])
PAGES['visualizer.html'] = ("""
<div class="hero"><h1>Pipeline Visualizer</h1>
<p class="lead">The 45-case 5G corpus through observe, model, compile and execute: stitched decision points, compiled rules with thresholds and ratified status, and a live decision replay using the real guardrail engine.</p></div>
<div id="tool-root"></div>
""", [])
PAGES['ladder.html'] = ("""
<div class="hero"><h1>Decision-Rights Ladder</h1>
<p class="lead">Set the five risk axes and watch the minimum authority class derive live. This is NM-AUT-5/6 made interactive: the higher the position on any axis, the higher the floor.</p></div>
<div id="tool-root"></div>
""", [])
PAGES['replay.html'] = ("""
<div class="hero"><h1>Exemplar Replay</h1>
<p class="lead">Step through a governed run: snapshot, variant match, per-action authority with observed provenance, the evidence bundle an approver would see, and the append-only case record.</p></div>
<div id="tool-root"></div>
""", [])

def page(title, body, scripts=(), stamp=''):
    scripts_html = ''.join(f'<script type="module" src="{s}"></script>' for s in scripts)
    description = ("Explore the Agentic Operating Procedure through guided procedure journeys, interactive decision paths, knowledge and governance, normative specification and engineering resources."
                   if title == "Home" else
                   "The governance layer for delegated operational execution by agents: specifications, learning tools and worked examples.")
    page_class = {'Pipeline': 'site-main page-archetype page-lifecycle'}.get(title, 'site-main')
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} — Agentic Operating Procedure</title>
<link rel="stylesheet" href="css/site.css?v={stamp}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<meta name="description" content="{description}">

<script>window.__errs = []; window.addEventListener('error', (e) => window.__errs.push('error: ' + e.message + ' @ ' + (e.filename || '') + ':' + e.lineno)); window.addEventListener('unhandledrejection', (e) => window.__errs.push('rejection: ' + (e.reason && e.reason.message ? e.reason.message : String(e.reason))));</script>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%231d4ed8'/%3E%3Ctext x='16' y='21' font-family='Arial' font-size='13' font-weight='800' fill='white' text-anchor='middle'%3EA%3C/text%3E%3C/svg%3E">
</head>
<body>
{scripts_html}
<main id="main-content" class="{page_class}">
{body}
</main>
</body>
</html>"""

import datetime
_STAMP = datetime.datetime.now(datetime.UTC).strftime('%Y%m%d%H%M')

SCRIPTS = {
  'index.html': ['js/shell.js', 'js/render-pages.js', 'js/procedure-explorer.js'],
  'tools.html': ['js/shell.js', 'js/render-tools.js'],
  'concepts.html': ['js/shell.js', 'js/render-concepts.js', 'js/render-pages.js'],
  'specification.html': ['js/shell.js', 'js/render-pages.js'],
  'pipeline.html': ['js/shell.js', 'js/render-pages.js'],
  'estate.html': ['js/shell.js', 'js/estate-explorer.js'],
  'adoption.html': ['js/shell.js', 'js/render-pages.js'],
  'exemplar.html': ['js/shell.js', 'js/render-pages.js'],
  'governance.html': ['js/shell.js', 'js/render-pages.js'],
  'playground.html': ['js/shell.js', 'js/tool-playground.js'],
  'validator.html': ['js/shell.js', 'js/tool-validator.js'],
  'visualizer.html': ['js/shell.js', 'js/tool-visualizer.js'],
  'ladder.html': ['js/shell.js', 'js/tool-ladder.js'],
  'replay.html': ['js/shell.js', 'js/tool-replay.js'],
}

# Generated publication inventory: derive the page list from the canonical page source.
SITE_PAGE_META = {
  'index.html': ('Home', 'Procedure Explorer', 'Guided exploration of the AOP procedure model, decision paths, knowledge and governance.'),
  'tools.html': ('Tools Workbench', 'Tools', 'Guided catalogue of the five interactive tools.'),
  'concepts.html': ('Concepts', 'Learn', 'Core concepts and trust architecture.'),
  'specification.html': ('Specification', 'Normative', 'Normative clause families and schemas.'),
  'pipeline.html': ('Pipeline', 'Apply', 'Observe, model, compile and execute lifecycle.'),
  'estate.html': ('Ecosystem Explorer', 'Discover', 'Repository and publication inventory.'),
  'adoption.html': ('Adoption', 'Apply', 'Adoption stages, operating modes and maturity.'),
  'exemplar.html': ('5G Exemplar', 'Demonstration', 'Synthetic worked example and limitations.'),
  'governance.html': ('Governance', 'Govern', 'Decision authority, CRs and findings.'),
  'playground.html': ('Guardrail Playground', 'Tool', 'Decision testing with guardrails.'),
  'validator.html': ('AOP Validator', 'Tool', 'Document validation.'),
  'visualizer.html': ('Pipeline Visualizer', 'Tool', 'Lifecycle tracing.'),
  'ladder.html': ('Decision-Rights Ladder', 'Tool', 'Authority-floor exploration.'),
  'replay.html': ('Exemplar Replay', 'Tool', 'Case and evidence replay.'),
}
(DATA / 'site-inventory.json').write_text(json.dumps({
  'pages': [{'path': name, 'title': SITE_PAGE_META[name][0], 'category': SITE_PAGE_META[name][1],
             'description': SITE_PAGE_META[name][2]} for name in PAGES],
  'tools': [{'path': name, 'title': SITE_PAGE_META[name][0], 'description': SITE_PAGE_META[name][2]}
            for name in ('playground.html','validator.html','visualizer.html','ladder.html','replay.html')],
  'reconciliation': {'generated_page_count': len(PAGES), 'tool_count': 5,
                     'tool_destinations_are_pages': all(name in PAGES for name in ('playground.html','validator.html','visualizer.html','ladder.html','replay.html'))}
}, indent=2))


# Machine-readable agent discovery and resource manifest.
import json as _json
from datetime import date as _date
_ecosystem = _json.loads((DATA / 'ecosystem.json').read_text()) if (DATA / 'ecosystem.json').exists() else {'organization': 'agentic-operating-procedure', 'repositories': []}
_versions = _json.loads((DATA / 'versions.json').read_text()) if (DATA / 'versions.json').exists() else {}
_site_inventory = {
    'pages': [{'path': name, 'title': SITE_PAGE_META[name][0], 'category': SITE_PAGE_META[name][1],
               'description': SITE_PAGE_META[name][2]} for name in PAGES],
    'tools': [{'path': name, 'title': SITE_PAGE_META[name][0], 'description': SITE_PAGE_META[name][2]}
              for name in ('playground.html','validator.html','visualizer.html','ladder.html','replay.html')],
    'reconciliation': {
        'generated_page_count': len(PAGES),
        'tool_count': 5,
        'tool_destinations_are_pages': all(name in PAGES for name in ('playground.html','validator.html','visualizer.html','ladder.html','replay.html')),
    },
}
_tool_descriptions = {
    'playground.html': {'id': 'guardrail-playground', 'purpose': 'Explore proposed actions, context facts and guardrail dispositions.', 'limitations': 'Educational browser simulation; not a production execution service.'},
    'validator.html': {'id': 'aop-validator', 'purpose': 'Validate example AOP documents against the available schemas and rules.', 'limitations': 'Site validator scope is limited to the schemas and rules shipped with this release.'},
    'visualizer.html': {'id': 'pipeline-visualizer', 'purpose': 'Explore lifecycle data and synthetic exemplar decisions.', 'limitations': 'Demonstration data; does not observe live operational systems.'},
    'ladder.html': {'id': 'decision-rights-ladder', 'purpose': 'Explore minimum authority class from declared risk-axis assessments.', 'limitations': 'Interactive aid; normative authority is defined by source specification.'},
    'replay.html': {'id': 'exemplar-replay', 'purpose': 'Inspect a synthetic governed execution and evidence trail.', 'limitations': 'Synthetic exemplar; not a production runtime or operational evidence.'},
}
_repository_catalog = _ecosystem.get('repositories', [])
_repository_slugs = {repo.get('slug') for repo in _repository_catalog}
_version_slugs = set(_versions)
_repository_inventory_matches = _repository_slugs == _version_slugs
_repository_versions_match = _repository_inventory_matches and all(
    bool(_versions.get(slug, {}).get('version')) for slug in _repository_slugs
)
_repository_heads_match = _repository_inventory_matches and all(
    bool(_versions.get(slug, {}).get('head')) for slug in _repository_slugs
)
_repository_pushed_dates_match = _repository_inventory_matches and all(
    bool(_versions.get(slug, {}).get('pushed')) for slug in _repository_slugs
)
_page_paths = {page['path'] for page in _site_inventory['pages']}
_agent_manifest = {
  'manifest_version': '1.1.0',
  'generated_at': _date.today().isoformat(),
  'name': 'Agentic Operating Procedure (AOP) public discovery manifest',
  'organization': _ecosystem.get('organization', 'agentic-operating-procedure'),
  'description': 'Discovery index for human- and agent-readable AOP resources. The website is a secondary discovery and learning layer; source repositories and governance records retain authority.',
  'discovery': {
    'manifest': '/agent-discovery.json',
    'llms_txt': '/llms.txt',
    'site_inventory': '/data/site-inventory.json',
    'repository_inventory': '/data/ecosystem.json',
    'version_projection': '/data/versions.json',
  },
  'authority_policy': {
    'normative': 'The aop-spec repository and its versioned releases.',
    'governance': 'The aop-governance repository, accepted decision records and change-request disposition.',
    'repository_authority': 'Each repository has the authority role declared in repository_inventory.',
    'website': 'Secondary discovery and explanation only; not normative and not an execution authority.',
    'tools': 'Browser tools are educational/validation aids. They do not provide production execution or grant authority.',
    'agent_rule': 'Do not infer normative authority, permission to execute, or production readiness from a website page, tool result, version badge or manifest entry.',
  },
  'source_repositories': [
    {**repo, 'version': _versions.get(repo['slug'], {}).get('version'),
     'head': _versions.get(repo['slug'], {}).get('head'),
     'pushed': _versions.get(repo['slug'], {}).get('pushed')}
    for repo in _repository_catalog
  ],
  'pages': _site_inventory['pages'],
  'tools': [
    {**page, **_tool_descriptions.get(page['path'], {})}
    for page in _site_inventory['tools']
  ],
  'reconciliation': {
    'repository_count': len(_repository_catalog),
    'version_projection_count': len(_versions),
    'repository_inventory_matches_versions': _repository_inventory_matches,
    'repository_versions_match_version_projection': _repository_versions_match,
    'repository_heads_match_version_projection': _repository_heads_match,
    'repository_pushed_dates_match_version_projection': _repository_pushed_dates_match,
    'repository_snapshots_match_version_projection': (
      _repository_inventory_matches and _repository_versions_match
      and _repository_heads_match and _repository_pushed_dates_match
    ),
    'page_count': len(_site_inventory['pages']),
    'tool_count': len(_site_inventory['tools']),
    'tool_destinations_are_pages': all(tool['path'] in _page_paths for tool in _site_inventory['tools']),
  }
}
(DATA / 'site-inventory.json').write_text(_json.dumps(_site_inventory, indent=2))
(SITE / 'agent-discovery.json').write_text(_json.dumps(_agent_manifest, indent=2))

_llms = [
  '# Agentic Operating Procedure (AOP)', '',
  '> AOP is a framework for specifying, governing, executing and assuring delegated work by agents. This site is a discovery and learning layer; normative authority remains in the source repositories and governance records.', '',
  '## Discovery and source authority', '',
  '- [Agent discovery manifest](agent-discovery.json): machine-readable resources, repository roles, tools and limitations.',
  '- [Repository inventory](data/ecosystem.json): source repository catalogue.',
  '- [Version projection](data/versions.json): versions and source commit snapshots.',
  '- [Site inventory](data/site-inventory.json): published pages and browser tools.',
  '- [Governance](https://github.com/agentic-operating-procedure/aop-governance): accepted decisions, CRs and findings.',
  '- [Normative specification](https://github.com/agentic-operating-procedure/aop-spec): authoritative AOP specification and schemas.', '',
  '## Source repository map', '',
]
for _repo in _repository_catalog:
    _llms.append(
      f"- [{_repo['title']}]({_repo['url']}): authority role {_repo['authority']}. {_repo['summary']}"
    )
_llms.extend(['', '## Published pages', ''])
for _page in _site_inventory['pages']:
    _llms.append(f"- [{_page['title']}]({_page['path']}): {_page['description']}")
_llms.extend(['', '## Browser tools', ''])
for _tool in _site_inventory['tools']:
    _details = _tool_descriptions.get(_tool['path'], {})
    _llms.append(
      f"- [{_tool['title']}]({_tool['path']}): {_details.get('purpose', _tool['description'])} "
      f"Boundary: {_details.get('limitations', 'See the tool page for scope and limitations.')}"
    )
_llms.extend([
  '', '## Agent operating boundaries', '',
  '- Use the manifest to discover resources, not to infer permission or authority.',
  '- Verify normative claims against the specification repository and governance decisions.',
  '- Treat browser tools and exemplar data as educational or validation aids, not production services or live operational evidence.',
  '- Preserve source version, commit, provenance, cohort and limitations when reporting claims.',
  '- Treat repository version, commit and pushed-date fields as snapshots from the version projection; check reconciliation before relying on them.',
  '- Do not claim that the website, its manifest or its tools authorize execution.',
  ''
])
(SITE / 'llms.txt').write_text('\n'.join(_llms) + '\n')
for name, (body, _unused) in PAGES.items():
    scripts = SCRIPTS[name]
    title = 'Home' if name == 'index.html' else name.replace('.html', '').replace('-', ' ').capitalize()
    stamped = [f'{src}?v={_STAMP}' for src in scripts]
    (SITE / name).write_text(page(title.capitalize(), body, stamped, _STAMP))
    print('wrote', name)
