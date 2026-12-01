# D3 manual interaction evidence record

**Related change request:** [CR-AO-WEB-003, issue #41](https://github.com/agentic-operating-procedure/agentic-operating-procedure.github.io/issues/41)  
**Execution tracker:** [Issue #44](https://github.com/agentic-operating-procedure/agentic-operating-procedure.github.io/issues/44)  
**Protocol:** [D3 interaction assurance and dependency readiness](D3-INTERACTION-ASSURANCE-AND-DEPENDENCY-READINESS.md)  
**Target route:** `/prototypes/procedure-canvas-3d.html`

> This file is a blank recording template, not test evidence. Every result below starts as `NOT TESTED`. Change a result only after direct observation on the recorded environment. Do not infer manual results from CI, screenshots of another run, or a different commit.

## How to use this template

1. Copy the complete **Environment record** section once for each environment: desktop pointer, physical touch, keyboard-only, and reduced-motion.
2. Record the exact candidate commit SHA and the URL actually tested. Do not write `main` alone as the tested revision.
3. Record all 20 test IDs independently. Use only `PASS`, `FAIL`, `BLOCKED`, or `NOT TESTED`.
4. For `FAIL`, include reproduction steps, expected and observed behaviour, severity, evidence reference, and linked defect issue or explicit disposition.
5. For `BLOCKED` or `NOT TESTED`, state why, identify an owner, and give a concrete follow-up.
6. Attach or link evidence that can be reviewed without exposing credentials, personal data, or unrelated information.
7. Keep this manual evidence separate from automated browser assurance and manual assistive-technology evidence.

## Result and severity vocabulary

| Field | Allowed values | Meaning |
|---|---|---|
| Result | `PASS` | Expected behaviour directly observed on this environment |
| Result | `FAIL` | Observed behaviour differs materially from the expected result |
| Result | `BLOCKED` | Test could not be executed because a stated prerequisite or environment was unavailable |
| Result | `NOT TESTED` | No execution evidence has been recorded |
| Severity | Blocker / Major / Moderate / Minor | Use the definitions in the protocol; severity applies to a finding, not a passing test |

---

## Environment record

> Duplicate this section for each independently tested environment. Do not combine physical desktop and physical touch evidence.

### Environment identity

- Environment type: [Desktop mouse / Desktop trackpad / Physical touch / Keyboard-only / Reduced-motion]
- Tester:
- Test date and time (UTC):
- Candidate commit SHA:
- Exact preview or local test URL:
- Device make and model:
- OS name, version and build:
- Browser name and exact version:
- Display resolution:
- Browser viewport:
- Browser zoom:
- Input hardware:
- Reduced-motion preference (enabled / disabled / not applicable):
- Network conditions or relevant extensions:
- Other relevant configuration:

### Individual test results

| Test ID | Result | Observed behaviour / reproduction steps | Severity if failed | Evidence reference | Defect issue / disposition | Retest result |
|---|---|---|---|---|---|---|
| D3-M01 Initial load | NOT TESTED | | | | | |
| D3-M02 Pointer orbit | NOT TESTED | | | | | |
| D3-M03 Click selection | NOT TESTED | | | | | |
| D3-M04 Drag/click boundary | NOT TESTED | | | | | |
| D3-M05 Wheel zoom | NOT TESTED | | | | | |
| D3-M06 Trackpad input | NOT TESTED | | | | | |
| D3-M07 Fit/reset | NOT TESTED | | | | | |
| D3-M08 Semantic index selection | NOT TESTED | | | | | |
| D3-M09 Path tracing | NOT TESTED | | | | | |
| D3-M10 Layer controls | NOT TESTED | | | | | |
| D3-M11 Resize/orientation | NOT TESTED | | | | | |
| D3-M12 Touch single gesture | NOT TESTED | | | | | |
| D3-M13 Touch multi-gesture | NOT TESTED | | | | | |
| D3-M14 Reduced motion | NOT TESTED | | | | | |
| D3-M15 WebGL unavailable | NOT TESTED | | | | | |
| D3-M16 Module/network failure | NOT TESTED | | | | | |
| D3-M17 WebGL context loss | NOT TESTED | | | | | |
| D3-M18 Visual legibility | NOT TESTED | | | | | |
| D3-M19 Repeated use | NOT TESTED | | | | | |
| D3-M20 Keyboard alternative | NOT TESTED | | | | | |

### Environment summary

- Overall result (summarise; do not replace individual outcomes):
- Tests passed:
- Tests failed:
- Tests blocked:
- Tests not tested:
- Blocker findings:
- Major findings:
- Moderate findings:
- Minor findings:
- Follow-up owner(s):
- Follow-up action and target date:
- Related issue / PR references:
- Evidence links:
- Tester sign-off and date:

---

## Consolidated D3 evidence index

> Maintain one row per environment record. Link to the completed record or evidence attachment. Do not use this index as a substitute for the individual test results above.

| Environment | Candidate commit | Device / OS | Browser / version | Date (UTC) | Record link | Status summary |
|---|---|---|---|---|---|---|
| Desktop with physical mouse or trackpad | NOT RECORDED | NOT RECORDED | NOT RECORDED | NOT RECORDED | | NOT TESTED |
| Physical touch device | NOT RECORDED | NOT RECORDED | NOT RECORDED | NOT RECORDED | | NOT TESTED |
| Keyboard-only | NOT RECORDED | NOT RECORDED | NOT RECORDED | NOT RECORDED | | NOT TESTED |
| Reduced-motion preference | NOT RECORDED | NOT RECORDED | NOT RECORDED | NOT RECORDED | | NOT TESTED |

## Assurance separation and acceptance boundary

- **Automated browser assurance:** report workflow run, commit and browser matrix separately. Automated results do not prove physical pointer/touch ergonomics or visual legibility.
- **Manual graphical interaction:** report only observations captured using this record and the D3-M01–D3-M20 protocol.
- **Manual assistive technology:** NVDA/Firefox and VoiceOver/Safari remain governed by `docs/accessibility/manual-assistive-technology-validation.md`; this template does not record or imply completion of those checks.
- Do not make a WCAG conformance claim from these records.
- Do not declare D3 accepted in this file. Acceptance and D4 eligibility remain decisions under [CR-AO-WEB-003, issue #41](https://github.com/agentic-operating-procedure/agentic-operating-procedure.github.io/issues/41).
- The procedure JSON remains the semantic source. Three.js remains a replaceable presentation adapter. This site does not execute procedures or confer operational authority.
