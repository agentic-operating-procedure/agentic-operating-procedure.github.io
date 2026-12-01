# Three.js production dependency decision

**Decision:** self-host the version-pinned Three.js ES module used by the Procedure Canvas.

**Status:** accepted for D4 implementation; subject to the repository's normal review and merge process.

## Approved dependency

- Upstream project: [three.js](https://github.com/mrdoob/three.js)
- Upstream release tag: `r180` (Three.js `0.180.0`)
- Upstream tag object: `9e8635e2031c25859dc47ba07e72230dccb2682a` (annotated tag resolves to commit `0af9729d0c143a86a1d725d6e2c3ad83301f3f34`).
- Tag signature: upstream tag is unsigned (`verification.reason: unsigned`); this is recorded rather than treated as a cryptographically verified release signature.
- Upstream build artifact: `build/three.module.min.js`
- Upstream Git blob SHA: `20d3c112761a519c7780a5ccc9f72a40937fa83b`
- Local path: `vendor/three/three.module.min.js`
- Licence: MIT; the upstream licence is retained at `vendor/three/LICENSE`.

The vendored module is a single-file ES module for this release and does not import a separate runtime module. The local copy is used by the homepage and is not fetched from a third-party CDN at runtime.

## Runtime and supply-chain controls

1. The version is pinned to the upstream `r180` release. Floating CDN aliases and unversioned imports are prohibited.
2. The checked-in artifact and upstream Git blob identity provide traceability to the source release.
3. Preserve the upstream MIT licence with the vendored distribution.
4. Dependency updates require a scoped change that records the new upstream release, source identity, licence and regression evidence.
5. Review upstream security advisories and release notes before updates; do not auto-upgrade the vendored runtime.
6. The renderer is lazy-loaded only after the semantic procedure model and accessible object directory have been created.
7. If WebGL or the module fails, the semantic object directory and contextual inspector remain available. The renderer does not block the rest of the site.
8. No external service, API, agent, skill or operational runtime is invoked by the canvas.

## Scope

This decision applies to the public website's D4 Procedure Canvas. It does not establish a general organisation-wide JavaScript dependency policy, nor does it change the normative AOP specification or any repository's source authority.
