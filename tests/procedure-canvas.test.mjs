import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const model = JSON.parse(await readFile(new URL("../data/procedure-canvas-example.json", import.meta.url), "utf8"));
const rendererSource = await readFile(new URL("../js/procedure-canvas-home.js", import.meta.url), "utf8");
const standaloneRendererSource = await readFile(new URL("../js/procedure-canvas-3d.js", import.meta.url), "utf8");
const explorerSource = await readFile(new URL("../js/procedure-explorer.js", import.meta.url), "utf8");
const threeCoreSource = await readFile(new URL("../vendor/three/three.core.min.js", import.meta.url), "utf8");
const threeModuleSource = await readFile(new URL("../vendor/three/three.module.min.js", import.meta.url), "utf8");
assert.ok(threeCoreSource.includes("Copyright 2010-2025 Three.js Authors"), "vendored Three.js core must retain its upstream licence header");
assert.ok(threeModuleSource.includes("./three.core.min.js"), "pinned Three.js module must resolve its sibling core module");
assert.ok(standaloneRendererSource.includes("../vendor/three/three.module.min.js"), "standalone D3 proof must use the locally pinned Three.js module");
assert.ok(!standaloneRendererSource.includes("cdn.jsdelivr.net"), "standalone D3 proof must not depend on a public Three.js CDN");
assert.ok(rendererSource.includes("../vendor/three/three.module.min.js"), "legacy renderer source must retain its pinned Three.js module");
assert.ok(explorerSource.includes("MODEL_URL") && !explorerSource.includes("three.module.min.js"), "primary homepage explorer must be model-driven and independent of Three.js");
assert.ok(explorerSource.includes("data-procedure-view") && explorerSource.includes("procedure-journey-steps"), "primary explorer must implement its views and guided journey");
const ids = new Set(model.nodes.map(node => node.id));
assert.equal(model.status, "illustrative");
assert.equal(model.source.path, "prototypes/procedure-canvas.html");
assert.equal(ids.size, model.nodes.length, "node identifiers must be unique");
for (const node of model.nodes) {
  assert.ok(node.id && node.label && node.type, "each node needs an id, label and type");
  assert.equal(node.position.length, 3, "each node needs a 3D position");
  for (const field of ["summary","actor","inputs","control","output","relationships","sourceNote"]) assert.ok(node[field], node.id + " missing " + field);
}
for (const edge of model.relationships) {
  assert.ok(ids.has(edge.from) && ids.has(edge.to), "relationship endpoints must exist: " + edge.id);
}
for (const [name,path] of Object.entries(model.paths)) {
  assert.ok(path.length >= 3, name + " path must contain a meaningful traversal");
  path.forEach(id => assert.ok(ids.has(id), name + " path contains unknown node " + id));
}
assert.ok(model.paths.permitted.includes("agent"));
assert.ok(model.paths.review.includes("human"));
assert.ok(!model.nodes.some(node => node.execution || node.runtimeAction), "illustrative model must not declare runtime actions");
console.log("2D Procedure Explorer and semantic procedure model checks passed.");
