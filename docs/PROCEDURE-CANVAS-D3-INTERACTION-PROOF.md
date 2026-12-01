# CR-AO-WEB-002 — D3 Three.js interaction proof

**Status:** Submitted for review  
**Depends on:** Merged D1 blueprint and D2 static prototype  
**Implementation:** Isolated route at `prototypes/procedure-canvas-3d.html`

## Purpose

Demonstrate that Three.js can add useful spatial interaction to the AOP Procedure Canvas while preserving a semantic data model and an accessible non-WebGL route through the same content.

This increment is a technical proof, not the homepage implementation.

## Included

- A separate JSON semantic model for one synthetic operational-request procedure.
- Three.js scene construction from typed nodes and typed relationships.
- Distinct geometry and restrained colour for trigger, step, decision, authority, agent, human, evidence and outcome.
- Selection by pointer hit-testing and a synchronised HTML inspector.
- Camera fit/reset, pointer orbit and wheel zoom.
- Semantic layer toggles for actors, authority and evidence.
- A keyboard-operable HTML procedure index that exposes the same semantic nodes and drives the inspector.
- Reduced-motion mode that skips WebGL initialisation and retains the HTML index.
- Graceful fallback when WebGL, network access or the optional Three.js module is unavailable.
- Explicit synthetic-data and non-runtime boundaries.

## Architecture

`data/procedure-example.json` is the semantic source for the demonstration. `js/procedure-canvas-3d.js` adapts that data to a Three.js scene and updates ordinary HTML inspector/index elements. The scene graph is disposable presentation state; it is not authoritative procedure data.

The Three.js module is dynamically imported at runtime from a pinned versioned CDN URL. This is deliberately isolated to the D3 proof and is not a dependency of the website shell or the static D2 prototype. If the module cannot be loaded, the page retains the accessible index and inspector. Before D4, the dependency strategy must be decided: vendor/pin a local build artifact or adopt a controlled build pipeline. The CDN import must not silently become a permanent site-wide dependency.

## Known limitations and review points

- The sample is synthetic and illustrative. It is not a normative AOP instance or evidence of live operation.
- The 3D scene is a spatial interaction proof, not a production-grade graph editor or execution environment.
- The current layout is fixed in the semantic data. General graph layout, large-graph performance and authoring are out of scope.
- Pointer orbit and zoom are demonstrated; touch gesture refinement, keyboard camera controls and broader assistive-technology testing remain D6 assurance work.
- Text sprites are supplementary scene labels. The HTML procedure index and inspector remain the accessible text representation.
- WebGL context-loss recovery and cross-browser device testing remain outstanding.
- No local browser test or Pages publication verification is claimed by this change.

## Acceptance review

1. Does the spatial rendering make procedural relationships easier to understand than the static D2 representation?
2. Are object types distinguishable without relying on colour alone?
3. Does selecting a 3D object reliably update the HTML inspector and selected state?
4. Do actor, authority and evidence layers behave predictably?
5. Does the accessible index provide equivalent object selection when WebGL is absent or reduced motion is preferred?
6. Is the CDN dependency acceptable as a temporary isolated proof, with a local dependency strategy required before D4?
7. Does the visual treatment remain distinct from the Agentic-Operation website?

## Explicit non-goals

- Replacing the homepage or existing routes.
- Modifying the shared shell or site-wide design system.
- Invoking agents, skills, APIs or the reference harness.
- Validating or certifying AOP documents.
- Inferring authority, adoption, production readiness or operational effectiveness.
