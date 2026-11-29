# Assistive-technology validation protocol

## Purpose

This protocol records human validation of representative AOP site journeys with screen readers. It complements, but does not replace, the automated Playwright and axe checks.

The site is a documentation and educational-tool surface. These checks assess whether people can perceive, navigate and operate that surface. They do not grant execution authority, validate an AOP at runtime, or establish normative conformance.

## Required test environments

Run and record both combinations:

- NVDA with Firefox on Windows.
- VoiceOver with Safari on macOS.

Record the operating-system version, screen-reader version, browser version, test date, tester and assistive-technology settings. If a required environment is unavailable, mark it **Not tested**, not Passed.

## Test journeys

For each environment, complete the following using the screen reader and keyboard. Do not use a mouse to complete the interaction steps.

1. **Home and navigation**
   - Identify the page title and primary heading.
   - Navigate landmarks and the primary navigation.
   - Expand and traverse the Explore navigation group.
   - Reach and understand the homepage tooltip content without relying on visual presentation.
2. **Guardrail Playground**
   - Identify the tool heading, controls and their accessible names.
   - Change a representative input and submit or activate the relevant control.
   - Hear the resulting status or announcement, including any validation or error state.
3. **AOP Validator**
   - Identify the fixture selector and validation action.
   - Select a fixture and run validation.
   - Determine whether the result and any errors are announced and navigable.
4. **Pipeline Visualizer**
   - Identify the pipeline-stage selector.
   - Change the stage and locate the updated explanatory content.
5. **Decision-Rights Ladder**
   - Identify the relevant controls and their labels.
   - Trigger a representative escalation and understand the resulting state.
6. **Exemplar Replay**
   - Identify the replay controls.
   - Move forward and backward and confirm that state changes are announced meaningfully.

For every journey, assess heading order, landmark navigation, control name/role/value, focus order, visible-focus correspondence, status announcements, error identification, and whether instructions remain understandable without visual context.

## Result criteria

Use only these statuses:

- **Passed**: the task was completed and the relevant information/state was conveyed without an unresolved barrier.
- **Failed**: a reproducible barrier prevented completion or materially obscured meaning.
- **Partial**: completion was possible, but a material announcement, label, focus or comprehension issue remains.
- **Not tested**: the environment or test was not exercised.

A journey passes only when its required steps are completed. Do not infer a pass from axe results, browser automation, visual inspection, or another assistive-technology combination.

## Evidence record

For each environment, record:

| Field | Value |
|---|---|
| Test date and time | |
| Tester | |
| Operating system and version | |
| Screen reader and version | |
| Browser and version | |
| Screen-reader settings relevant to the test | |
| Site commit / deployment tested | |

Record each journey:

| Journey | Status | Steps completed | Barrier / observation | Reproduction details | Issue reference |
|---|---|---|---|---|---|
| Home and navigation | Not tested | | | | |
| Guardrail Playground | Not tested | | | | |
| AOP Validator | Not tested | | | | |
| Pipeline Visualizer | Not tested | | | | |
| Decision-Rights Ladder | Not tested | | | | |
| Exemplar Replay | Not tested | | | | |

Attach concise notes or recordings only where permitted by the tester and organizational policy. Do not include personal or sensitive information in evidence.

## Exit criteria and governance

- Both required environment combinations have completed all six journeys, or outstanding tests are explicitly recorded as Not tested.
- Every Failed or Partial result has a reproducible description and a tracked issue or documented disposition.
- Retest evidence identifies the corrected commit and environment.
- The assurance summary distinguishes automated browser checks, automated axe findings and human assistive-technology results.

This protocol is not a WCAG conformance certification. Any conformance claim requires a separately scoped evaluation against the applicable standard and representative user needs.

Changes arising from this protocol must remain within the website's presentation and accessibility boundary. They must not alter AOP normative semantics, guardrail policy, execution authority, runtime behavior or publication authority.
