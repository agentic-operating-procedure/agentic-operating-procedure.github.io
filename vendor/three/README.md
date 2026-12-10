# Vendored Three.js runtime

The Procedure Space renderer uses the official Three.js **r180 (npm version 0.180.0)** ES-module build.

- Upstream release: https://github.com/mrdoob/three.js/tree/r180
- Core module: https://github.com/mrdoob/three.js/blob/r180/build/three.core.min.js
- Main module: https://github.com/mrdoob/three.js/blob/r180/build/three.module.min.js
- The main module imports the sibling `three.core.min.js`; both files must be published together.
- No CDN or runtime network dependency is used.
- Licence: MIT, reproduced in this directory.

Keep the two JavaScript files from the same upstream release. Update them together and verify the full browser dependency load before changing the pinned version.
