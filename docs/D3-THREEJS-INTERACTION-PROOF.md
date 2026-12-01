# CR-AO-WEB-002 · D3 Three.js interaction proof

**Status:** Submitted for review  
**Base:** `main` at merged D2 commit `6137387b99c34a36524d7c0dfb6ef954abf48a4c`  
**Preview route:** `/prototypes/procedure-canvas-3d.html`

## Intent

Demonstrate spatial navigation and semantic interaction for the accepted Procedure Canvas using the existing D2 illustrative procedure. This is a bounded proof, not a homepage implementation.

## Included

- A separate D3 prototype route; D2 remains unchanged.
- An explicit JSON semantic model derived from the D2 procedure objects and inspector content.
- Three.js scene adapter for spatial nodes and typed relationships.
- Pointer orbit, wheel zoom, fit/reset, object selection and contextual inspector synchronisation.
- Selection-based relationship emphasis and explicit permitted/review path tracing.
- Actor, authority and evidence layer visibility.
- Persistent semantic HTML object list as the accessible representation and fallback.
- A model integrity test covering identifiers, positions, relationship endpoints, required inspector fields and branch paths.

## Isolation

- No homepage, shared shell, navigation, generated pages, stable routes or existing tool changes.
- No runtime harness, agent invocation, skill execution, workflow engine, API calls or operational state.
- The D2 prototype remains the baseline static experience.
- No normative AOP claims are introduced. Data is marked illustrative and identifies D2 as its source.
- Three.js is dynamically loaded from a version-pinned public CDN for this proof only. If it cannot load or WebGL is unavailable, the semantic list and inspector remain available. A later production decision must resolve dependency hosting and integrity policy before site integration.

## Interaction proof

| Interaction | Expected behaviour |
|---|---|
| Drag | Orbit the procedure scene |
| Scroll | Zoom the camera |
| Select a 3D object | Synchronise inspector and accessible list |
| Select a semantic list item | Select and focus the corresponding scene object |
| Select an object | Emphasise its immediate relationships |
| Trace permitted path | Highlight trigger → assessment → decision → agent → outcome |
| Trace review path | Highlight trigger → assessment → decision → human → outcome |
| Toggle semantic layer | Hide/show agent and human, authority, or evidence objects |
| Fit/reset | Restore deterministic scene framing and default selection |

## Validation

- `node tests/procedure-canvas.test.mjs` validates the data model.
- The existing site-assurance workflow syntax-checks `js/*.js` and builds the static site.
- The browser assurance suite now exercises the D3 route in Chromium, Firefox and WebKit: semantic object availability, explicit WebGL/fallback state, decision-path traversal, semantic-layer state, keyboard object selection, critical axe findings and responsive overflow. Results must be read from the actual workflow run; the model test alone does not establish browser behaviour.
- Pointer orbit, drag-versus-click behaviour, wheel zoom, touch gesture quality and WebGL visual fidelity still require hands-on review in a graphical browser. Automated route checks do not claim these aspects are fully validated.

## Review boundary

D3 proves the rendering and interaction approach on one illustrative procedure. It does not authorise D4 homepage replacement, site-wide restyling, dependency self-hosting, or production integration. Those remain separate review decisions.
