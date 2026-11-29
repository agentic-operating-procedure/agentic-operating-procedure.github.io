# CR-048 Assurance Evidence Record

## Purpose and status

This record consolidates the automated assurance evidence and identifies the human validation still required for the CR-048 site experience improvements.

**Overall status: Automated browser assurance passed; manual assistive-technology validation outstanding; CR-048 is not yet eligible for full assurance closure.**

This is an evidence index, not a conformance certification.

## Change provenance

The following merged increments form the CR-048 sequence:

| PR | Scope | Merge commit |
|---|---|---|
| [#10](https://github.com/agentic-operating-procedure/agentic-operating-procedure.github.io/pull/10) | Site-wide layout, design tokens and interaction consistency | `d9c93f0766c1a88a693df57bad4eee125942b7fa` |
| [#11](https://github.com/agentic-operating-procedure/agentic-operating-procedure.github.io/pull/11) | Build and publication layout assurance | `2593ce356e4473e96394fcb4b2f897ccfd4300cb` |
| [#12](https://github.com/agentic-operating-procedure/agentic-operating-procedure.github.io/pull/12) | Landing-page experience and persona journeys | Merge confirmed; merge SHA not recorded in this evidence index |
| [#13](https://github.com/agentic-operating-procedure/agentic-operating-procedure.github.io/pull/13) | Shared tool interaction and state consistency | `32d14540e173469eab666dc2b9f1fdc289dcdc8a` |
| [#14](https://github.com/agentic-operating-procedure/agentic-operating-procedure.github.io/pull/14) | Browser-level UX and accessibility assurance | `73793c60be2c8a5308c5015cba0c1f0d5000b565` |
| [#15](https://github.com/agentic-operating-procedure/agentic-operating-procedure.github.io/pull/15) | Browser assurance remediation and test reliability | `5c342741b1888d4ad94a463baa5dfe72e0276b41` |
| [#16](https://github.com/agentic-operating-procedure/agentic-operating-procedure.github.io/pull/16) | Accessible tool controls and browser interaction corrections | `770076bc0c11cb18ddc82695544e6c17e2c36317` |
| [#17](https://github.com/agentic-operating-procedure/agentic-operating-procedure.github.io/pull/17) | Keyboard and assistive-technology tooltip accessibility | `17783be28dd3a66ff563d4e4da7ce943635534c4` |
| [#18](https://github.com/agentic-operating-procedure/agentic-operating-procedure.github.io/pull/18) | Cross-browser UX and accessibility assurance | `e2015b29866e1bda4551ece950ad533a44c52648` |
| [#20](https://github.com/agentic-operating-procedure/agentic-operating-procedure.github.io/pull/20) | Manual assistive-technology validation protocol | `391f18ced2c15e9ab0a4b3411501c6c3cc388d6d` |

## Automated assurance evidence

### Three-engine browser assurance

The site-assurance workflow run [#22](https://github.com/agentic-operating-procedure/agentic-operating-procedure.github.io/actions/runs/46224901981), on PR #18 head commit `bbf4624cb6d8ff079e94a8b75202a8256712a496`, completed successfully.

All three matrix jobs passed:

- Chromium
- Firefox
- WebKit

The jobs ran the shared browser-assurance suite, including the six published pages, mobile/tablet/desktop viewport checks, representative interactions, keyboard checks, reduced-motion checks and axe audits.

Three engine-specific artifacts were uploaded by that run:

- `browser-assurance-chromium`
- `browser-assurance-firefox`
- `browser-assurance-webkit`

The artifacts are retained by GitHub Actions according to the workflow's artifact retention policy. The workflow run is the authoritative retrieval point.

### Earlier assurance gates

The preceding browser-assurance iterations resolved observed defects rather than suppressing tests. The sequence included tooltip keyboard exposure, accessible control naming, boolean-attribute handling, tool interaction assertions and runner evidence preservation.

The PR #17 site-assurance run #20 and changelog verification run #55 both passed. PR #18 cross-browser site-assurance run #22 and changelog verification run #57 both passed.

## Human assistive-technology validation

The procedure is defined in [ASSISTIVE-TECHNOLOGY-VALIDATION.md](ASSISTIVE-TECHNOLOGY-VALIDATION.md).

Required environments:

- NVDA with Firefox on Windows.
- VoiceOver with Safari on macOS.

Required journeys:

1. Home and navigation.
2. Guardrail Playground.
3. AOP Validator.
4. Pipeline Visualizer.
5. Decision-Rights Ladder.
6. Exemplar Replay.

**Status: Not yet evidenced.** No manual test results are asserted in this record. Each environment and journey must be recorded using the protocol's Passed, Failed, Partial or Not tested statuses. Automated Playwright and axe results are not substitutes for this work.

Any Failed or Partial result requires a reproducible observation and tracked disposition, followed by retest evidence against the corrected commit.

## Assurance boundaries

The site is a documentation, discovery and educational-tool surface. This assurance record concerns the usability and accessibility of that surface only.

Neither automated browser checks nor manual screen-reader testing:

- grant authority to execute an AOP;
- establish runtime execution correctness;
- change or certify normative AOP semantics;
- modify guardrail policy or execution authority; or
- establish publication authority.

This record does not claim WCAG conformance certification.

## Closure criteria

CR-048 may be considered for assurance closure only when:

- the merged implementation and required automated gates remain green;
- both required screen-reader/browser combinations have recorded results for all six journeys, or explicit Not tested dispositions with rationale;
- every Failed or Partial outcome has a tracked remediation or an accepted, documented disposition;
- remediations have been retested with provenance; and
- the final review explicitly distinguishes automated results, human validation and residual limitations.

Until those conditions are met, retain the status **Automated assurance passed; manual validation outstanding**.
