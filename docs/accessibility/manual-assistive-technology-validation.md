# Manual Assistive-Technology Validation

## Purpose and assurance boundary

This protocol defines human validation of the AOP website using screen readers and keyboard interaction. It supplements, but does not replace, the automated Chromium, Firefox and WebKit browser-assurance suite and axe-core audits.

A completed automated run is not evidence that a screen-reader user can understand or operate the site. Likewise, a successful manual pass on the combinations below is not, by itself, a formal WCAG conformance claim or certification.

This protocol is limited to the website's presentation and interaction layer. It must not be used to infer or modify AOP normative semantics, guardrail policy, decision authority, execution permissions, runtime behavior or the authority of source estate artefacts.

## Required test combinations

Run both primary combinations where the relevant platforms are available:

| Combination | Screen reader | Browser | Platform |
|---|---|---|---|
| Windows desktop | NVDA (current stable release at test time) | Firefox (current stable release at test time) | Supported Windows release |
| Apple desktop | VoiceOver (OS-provided version) | Safari (OS-provided version) | Supported macOS release |

Record exact versions and platform build in the evidence record. Do not silently substitute a different browser or screen reader. If a required combination cannot be tested, mark it BLOCKED or NOT TESTED and record why.

Use a clean browser profile where practical. Record relevant screen-reader verbosity or navigation settings if changed from defaults. Test at 100% zoom first; repeat any reported issue at the viewport or zoom level where it occurred.

## Test method

For each combination:

1. Start the screen reader before opening the site.
2. Navigate without a mouse for the keyboard-only checks.
3. Use screen-reader browse/reading navigation and form-control navigation as appropriate.
4. Confirm that spoken output communicates the same meaningful information as the visible interface.
5. Exercise the actual control and verify the resulting state, not merely the announcement.
6. Record the exact page, control, action, expected result, observed result and reproducibility.
7. Repeat a failure once after returning to the initial state. Do not mark a failure as passed because it disappears after an unexplained retry.

Use the following result values: **PASS**, **FAIL**, **BLOCKED**, **NOT TESTED**. A test is PASS only when both the expected interaction and the meaningful assistive-technology output are observed.

## Shared site checks

Perform these checks on the homepage and each tool page:

| ID | Check | Expected result |
|---|---|---|
| AT-01 | Load page and identify page title and primary heading | Page identity and primary heading are announced and meaningful |
| AT-02 | Navigate landmarks | Primary navigation and main content landmarks are discoverable and distinguishable |
| AT-03 | Navigate headings | Heading structure provides a meaningful route through the page; no unexplained heading-level jumps that impair orientation |
| AT-04 | Navigate links and controls | Interactive elements expose meaningful names, roles and states |
| AT-05 | Keyboard traversal | Focus order is logical, visible focus is perceivable, and no keyboard trap occurs |
| AT-06 | Primary navigation | Expand/collapse navigation groups using keyboard; expanded links are reachable and announced |
| AT-07 | Tooltip | Focus the tooltip-bearing link; its explanatory text is available through its accessible description without requiring hover |
| AT-08 | Responsive layout | At 390 px, 768 px and desktop width, content remains usable at the tested zoom; no essential control is obscured or unreachable |
| AT-09 | Status and dynamic content | Relevant state changes are announced once, clearly and without requiring the user to rediscover the changed content |
| AT-10 | Reduced motion | With the operating-system or browser reduced-motion preference enabled, non-essential motion is suppressed or reduced and no information depends on animation |

For dynamic announcements, listen for both missing and excessive announcements. Repeated, stale or unsolicited announcements are defects even when the underlying text is technically exposed.

## Tool-specific journeys

Run each journey on its corresponding page. Use the current published UI and fixture data. Do not invent or change fixture expectations to make a test pass.

| Page | ID | Action | Expected result |
|---|---|---|---|
| Guardrail Playground | AT-11 | Navigate to the proposal control and activate **Propose to the guardrail** | The control has a meaningful accessible name; the resulting verdict is discoverable and its meaning is conveyed |
| Guardrail Playground | AT-12 | Activate the hostile-fact control | The changed result is discoverable; the control's purpose and resulting state are clear |
| AOP Validator | AT-13 | Navigate to the fixture selector and choose a different fixture | The selector has a meaningful label; the selected fixture and resulting validation verdict are discoverable |
| Pipeline Visualizer | AT-14 | Navigate to **Pipeline stage** and select **compile** | The selector's label and selected value are announced; the compiled decision-rules content becomes discoverable |
| Decision-Rights Ladder | AT-15 | Change the risk selector to **irreversible** | The selected value is announced and the resulting APPROVAL-REQUIRED authority floor is discoverable |
| Exemplar Replay | AT-16 | Activate **Next**, then **Back** | Both controls expose meaningful names and states; the current replay step is announced without requiring a full-page reread |

If a control is disabled in the initial state, verify that its disabled state is communicated and that keyboard navigation behaves as expected. Do not force activation or modify application state through developer tools.

## Defect classification

Record each finding with a practical impact:

- **Blocker**: a core journey or essential information is unavailable to the tested assistive-technology user.
- **Major**: a core interaction is possible only through a materially confusing, unreliable or inaccessible workaround.
- **Moderate**: orientation, naming, state feedback or navigation is materially degraded but a reasonable route remains.
- **Minor**: a non-blocking inconsistency or polish issue.

Every FAIL must include reproduction steps and observed output. Where possible, include a short, privacy-safe transcript of the relevant spoken output. Do not include personal, customer or production data in evidence.

## Completion criteria

The manual validation activity is complete only when:

- Both required combinations have a recorded result, or any unavailable combination is explicitly marked BLOCKED with an owner and follow-up.
- AT-01 through AT-16 have individual results for each tested combination. Mark inapplicable checks with a reason rather than omitting them.
- Every FAIL has a tracked issue or an explicitly accepted, documented disposition.
- Blocker and Major findings are resolved and retested before the site is described as manually validated for the affected journey.
- The evidence record identifies tester, date, exact versions, tested commit, results and unresolved limitations.

A partial pass must be reported as partial. Do not label the website fully accessible, WCAG-conformant or screen-reader certified based only on this protocol.

---

## Manual validation evidence record

Copy this section for each tested combination and complete it during the test. Keep one record per screen-reader/browser/platform combination.

### Environment

- Tester:
- Test date (UTC):
- Tested site URL:
- Tested commit SHA:
- Operating system and build:
- Screen reader and exact version:
- Browser and exact version:
- Display resolution and zoom:
- Screen-reader settings changed from defaults:
- Test notes:

### Results

| Test ID | Result (PASS / FAIL / BLOCKED / NOT TESTED) | Observed output and reproduction notes | Finding / issue reference |
|---|---|---|---|
| AT-01 | NOT TESTED | | |
| AT-02 | NOT TESTED | | |
| AT-03 | NOT TESTED | | |
| AT-04 | NOT TESTED | | |
| AT-05 | NOT TESTED | | |
| AT-06 | NOT TESTED | | |
| AT-07 | NOT TESTED | | |
| AT-08 | NOT TESTED | | |
| AT-09 | NOT TESTED | | |
| AT-10 | NOT TESTED | | |
| AT-11 | NOT TESTED | | |
| AT-12 | NOT TESTED | | |
| AT-13 | NOT TESTED | | |
| AT-14 | NOT TESTED | | |
| AT-15 | NOT TESTED | | |
| AT-16 | NOT TESTED | | |

### Summary

- Overall result: NOT TESTED
- Blocker findings:
- Major findings:
- Moderate findings:
- Minor findings:
- Follow-up issue references:
- Retest required:
- Limitations and combinations not tested:
- Tester sign-off:
