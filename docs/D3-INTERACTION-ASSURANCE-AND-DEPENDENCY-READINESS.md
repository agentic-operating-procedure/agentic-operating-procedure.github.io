# CR-AO-WEB-003 · D3 interaction assurance and dependency readiness

**Status:** Specification for review  
**Change request:** [CR-AO-WEB-003](https://github.com/agentic-operating-procedure/agentic-operating-procedure.github.io/issues/41)  
**Scope:** D3 Procedure Canvas only  
**Baseline:** merged D3 implementation and browser assurance through PR #40  
**Preview route:** `/prototypes/procedure-canvas-3d.html`

## 1. Purpose

This specification defines the human interaction checks and dependency decision required to close the D3 Three.js proof responsibly. It does not authorize D4 integration, homepage replacement, a site-wide redesign or a production runtime.

The semantic procedure model remains authoritative for the displayed objects and relationships. Three.js is a replaceable presentation adapter. The semantic HTML object list and inspector remain the non-WebGL interaction path.

## 2. Current implementation and evidence boundary

The current D3 page:
- Loads its semantic data from `data/procedure-canvas-example.json`.
- Dynamically imports Three.js `0.180.0` from jsDelivr at runtime.
- Uses pointer events for scene interaction, wheel input for zoom and HTML controls for paths, layers and reset/fit.
- Provides an HTML node list and inspector independent of the rendered scene.
- Sets `touch-action: none` on the canvas and includes reduced-motion and module/WebGL fallback handling.

The site-assurance workflow runs Chromium, Firefox and WebKit. Its D3 browser checks cover semantic object availability, fallback state, path traversal, layer state, keyboard object selection, critical axe findings and responsive overflow.

These automated checks do **not** establish:
- Reliable pointer capture and release across real devices.
- Correct click-versus-drag discrimination under varied input conditions.
- Usable wheel/trackpad zoom limits.
- Touch gesture ergonomics or multi-touch behaviour.
- Visual fidelity, scene legibility or performance on representative hardware.
- WebGL context-loss recovery.
- Screen-reader usability of the entire site.

The separate NVDA/Firefox and VoiceOver/Safari protocol in `docs/accessibility/manual-assistive-technology-validation.md` remains a distinct human activity. Its test records must not be silently marked complete by this D3 work.

## 3. Manual graphical interaction protocol

### 3.1 Test environments

Run the checks on the published preview route or a locally served build of the exact candidate commit. Record the exact URL and commit.

| Environment | Minimum purpose | Required record |
|---|---|---|
| Desktop with mouse | Pointer orbit, click/drag distinction, wheel zoom, fit/reset | OS/build, browser/version, display size, input device |
| Touch device | Single-touch gesture, multi-touch if supported, responsive controls | Device/model, OS/build, browser/version, viewport |
| Keyboard-only | HTML index, controls, focus visibility and operation without scene pointer input | OS/build, browser/version, input method |
| Reduced-motion | Confirm static/non-animated experience and semantic access | OS/browser preference and observed scene state |

Use current stable browser versions at test time. A missing device or unavailable browser is **BLOCKED** or **NOT TESTED**, not PASS. Do not substitute an emulator for a physical touch-device run without recording that limitation.

### 3.2 Test cases

Use the result values **PASS**, **FAIL**, **BLOCKED**, and **NOT TESTED**. A PASS requires the expected behaviour to be observed on the stated environment.

| ID | Test | Procedure | Expected result |
|---|---|---|---|
| D3-M01 | Initial load | Open the D3 route in a clean session | Scene status resolves; semantic index and inspector populate; no uncaught interaction error |
| D3-M02 | Pointer orbit | Drag horizontally and vertically within the scene | Scene rotates predictably; pointer capture is released; page does not accidentally select an object during a drag |
| D3-M03 | Click selection | Click a visible object without dragging | Corresponding semantic object is selected; inspector and HTML index show the same object |
| D3-M04 | Drag/click boundary | Repeat with short movement, long movement, pointer cancellation and release outside the original point | Gesture classification is stable; no stuck drag state or unintended selection |
| D3-M05 | Wheel zoom | Scroll in both directions through several increments | Zoom is reversible, bounded and does not lose the scene or make it unusable |
| D3-M06 | Trackpad input | Use a precision trackpad with normal and rapid scroll gestures | Zoom remains controlled; page scrolling behaviour is understandable and not unexpectedly trapped |
| D3-M07 | Fit/reset | Alter camera orientation/zoom, then activate Fit and Reset | View returns to the documented deterministic framing and default selection |
| D3-M08 | Semantic index selection | Select several HTML index items, including an object outside the current view | Inspector and selected state synchronise; any camera movement is predictable |
| D3-M09 | Path tracing | Activate permitted and review path controls | Only the declared path is emphasised; selected object and inspector state remain coherent |
| D3-M10 | Layer controls | Toggle actors, authority and evidence individually, then restore all | Visibility matches each control state; unrelated layers remain unaffected |
| D3-M11 | Resize/orientation | Resize desktop viewport and rotate touch device between portrait/landscape | Canvas resizes without clipping; camera aspect and controls remain usable |
| D3-M12 | Touch single gesture | On a physical touch device, drag within the scene | Gesture is stable and does not trigger unintended page navigation or selection |
| D3-M13 | Touch multi-gesture | Attempt pinch/zoom and any documented multi-touch gesture | Supported gestures behave as documented; unsupported gestures fail safely and are not implied by UI copy |
| D3-M14 | Reduced motion | Enable OS/browser reduced-motion preference and reload | No essential information depends on motion; static scene or accessible alternative remains usable |
| D3-M15 | WebGL unavailable | Use a supported test configuration with WebGL disabled/unavailable | Clear fallback appears; semantic index and inspector remain functional |
| D3-M16 | Module/network failure | Block the Three.js CDN request and reload | Clear failure state appears; HTML semantic experience remains functional |
| D3-M17 | WebGL context loss | Use browser tooling or a reproducible device method to trigger context loss | Failure is visible and recoverable or degrades to the semantic HTML experience without corrupting selection |
| D3-M18 | Visual legibility | Inspect desktop, tablet and mobile layouts at 100% zoom | Object labels, relationships, controls and inspector remain legible; no material overlap or clipped essential content |
| D3-M19 | Repeated use | Perform orbit, select, trace, toggle, reset and resize sequence repeatedly | No progressive degradation, stuck state or accumulating event behaviour |
| D3-M20 | Keyboard alternative | Complete object selection and all available actions without pointer interaction | All essential semantic information and actions remain reachable through HTML controls; focus is visible and logical |

### 3.3 Defect severity

- **Blocker:** core semantic information or the primary exploration journey is unavailable.
- **Major:** a key interaction is unreliable, causes unintended state changes, or has no reasonable accessible alternative.
- **Moderate:** a material usability or legibility issue exists but a viable route remains.
- **Minor:** non-blocking inconsistency or refinement.

Every FAIL records reproduction steps, environment, expected and observed result, severity, evidence reference and retest status. Blocker and Major findings must be resolved or explicitly dispositioned before D3 acceptance.

### 3.4 Evidence record template

Create one record per environment. Do not combine desktop and touch results into one generic pass.

**Environment**
- Tester:
- Test date/time (UTC):
- Candidate commit:
- Preview URL:
- Device and OS/build:
- Browser and exact version:
- Display/viewport and zoom:
- Pointer/touch hardware:
- Reduced-motion setting:
- Notes:

**Results**

| Test ID | Result | Observed behaviour / reproduction | Severity | Evidence reference | Retest |
|---|---|---|---|---|---|
| D3-M01–D3-M20 | NOT TESTED | | | | |

**Summary**
- Overall environment result:
- Blocker findings:
- Major findings:
- Moderate findings:
- Minor findings:
- Blocked/not-tested cases and reason:
- Follow-up issue/PR references:
- Tester sign-off:

## 4. Dependency options assessment

### 4.1 Current state

The prototype imports `three.module.js` from the pinned URL:

```text
https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js
```

The repository's current `package.json` does not declare Three.js as a dependency. The browser-assurance workflow installs Playwright and axe-core at workflow time. Therefore, the runtime CDN import is not yet represented as a repository-managed, reproducible build dependency.

### 4.2 Options

| Option | Benefits | Risks / obligations | Disposition |
|---|---|---|---|
| Runtime CDN import | Minimal repository/build changes; quick isolated proof | Runtime network dependency; external availability and policy; CSP coupling; supply-chain and cache considerations; no offline guarantee | Acceptable for isolated D3 proof only |
| Locally hosted pinned module | Runtime independence from third-party CDN; explicit deploy artifact | Must manage updates, provenance, licence notices, integrity and artifact review | Viable production direction |
| Controlled build pipeline emitting a local artifact | Dependency declared and lockfile-managed; reproducible install/build; local runtime artifact; reviewable upgrades | Adds build and CI maintenance; artifact generation and version-update policy required | **Preferred direction for any separately approved D4 integration** |

### 4.3 Recommendation

Retain the current pinned CDN import only for the isolated D3 proof. Before any D4 integration, prefer a controlled build pipeline that:
1. Declares Three.js as an exact dependency in the repository.
2. Commits and enforces the package lockfile.
3. Builds or copies the required module into a versioned local site asset.
4. Publishes the local artifact with the site; the browser does not fetch Three.js from a third-party CDN at runtime.
5. Preserves the applicable Three.js licence notice and records the upstream version/source.
6. Makes dependency upgrades explicit reviewable changes with CI and browser-assurance evidence.

This is a recommendation, not an implementation authorization. The precise bundling approach, output path, CSP policy and upgrade cadence must be confirmed in the D4 design decision. Do not add a production dependency or change the D3 import in this specification PR.

### 4.4 Decision checklist

Before approving a dependency strategy, record:
- Exact upstream package/version and source.
- Lockfile and reproducibility approach.
- Local artifact path and whether it is committed or generated during deployment.
- Licence and attribution handling.
- CSP requirements and any required script-origin changes.
- Offline and network-failure behaviour.
- Cache/version invalidation strategy.
- Security/update owner and upgrade cadence.
- CI checks that prove the deployed artifact matches the declared dependency.

## 5. Assurance reporting

Report the three evidence streams separately:

| Evidence stream | Source | What it can establish | Current state |
|---|---|---|---|
| Automated browser assurance | `site-assurance` workflow, Chromium/Firefox/WebKit | Covered scripted journeys, browser-level semantics and automated accessibility checks | Passed for the merged PR #40 baseline; rerun against any changed candidate |
| Manual graphical interaction | This document, D3-M01–D3-M20 | Real pointer/touch ergonomics, visual legibility and fallback behaviour on recorded devices | NOT TESTED until human evidence is attached |
| Manual assistive technology | `docs/accessibility/manual-assistive-technology-validation.md` | Observed NVDA/Firefox and VoiceOver/Safari interaction and announcements | Separate protocol; evidence remains NOT TESTED until executed |

Do not collapse these streams into a single “accessibility passed” or “fully validated” statement. Do not make a WCAG conformance or certification claim from this protocol.

## 6. D3 acceptance gate

D3 may be accepted as an interaction proof when:
- The automated three-browser suite passes on the candidate commit.
- At least one desktop pointer run and one physical touch-device run have evidence, or unavailable environments are explicitly BLOCKED with owner and follow-up.
- D3-M01–D3-M20 have individual outcomes for each tested environment.
- Blocker and Major findings are resolved or have an explicit, reviewable disposition.
- The semantic HTML index and inspector remain usable when WebGL or the Three.js module is unavailable.
- Dependency status is explicitly recorded as isolated CDN proof, with no implication that it is approved for site-wide production use.
- Manual assistive-technology status is reported independently and accurately.

D3 acceptance does not authorize D4. D4 requires a separate change request/design decision that uses the D3 evidence and approves the dependency strategy.

## 7. Explicit non-goals

- No homepage or shared-shell change.
- No D4 integration or route replacement.
- No production dependency installation or CDN-to-local migration.
- No procedure authoring or runtime execution.
- No agent, skill, workflow engine or operational API invocation.
- No changes to normative AOP semantics, guardrail policy, authority or execution permissions.
- No claims of manual testing, WCAG conformance or production readiness without corresponding evidence.

## 8. Review checklist

1. Are D3-M01–D3-M20 reproducible and sufficient for this bounded interaction proof?
2. Are desktop and physical touch-device evidence requirements proportionate and clear?
3. Is the fallback requirement adequate when WebGL or the Three.js module is unavailable?
4. Is the controlled-build/local-artifact direction appropriate for a future D4 integration?
5. Are the evidence streams and acceptance boundaries sufficiently distinct?
6. Does this document preserve the D3/D4 scope boundary?

---
**Authority note:** The semantic JSON model remains the source of procedure objects and relationships. The Three.js scene is derived presentation state. The site is an explanatory interface; it does not execute procedures or confer operational authority.
