import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const model = JSON.parse(await readFile(new URL("../data/procedure-canvas-example.json", import.meta.url), "utf8"));
const ranModel = JSON.parse(await readFile(new URL("../data/ran-anomaly-management.json", import.meta.url), "utf8"));
const standaloneRendererSource = await readFile(new URL("../js/procedure-canvas-3d.js", import.meta.url), "utf8");
const explorerSource = await readFile(new URL("../js/procedure-explorer.js", import.meta.url), "utf8");
const threeCoreSource = await readFile(new URL("../vendor/three/three.core.min.js", import.meta.url), "utf8");
const threeModuleSource = await readFile(new URL("../vendor/three/three.module.min.js", import.meta.url), "utf8");
assert.ok(threeCoreSource.includes("Copyright 2010-2025 Three.js Authors"), "vendored Three.js core must retain its upstream licence header");
assert.ok(threeModuleSource.includes("./three.core.min.js"), "pinned Three.js module must resolve its sibling core module");
assert.ok(standaloneRendererSource.includes("../vendor/three/three.module.min.js"), "standalone 3D prototype must use the locally pinned Three.js module");
assert.ok(!standaloneRendererSource.includes("cdn.jsdelivr.net"), "standalone 3D prototype must not depend on a public Three.js CDN");
assert.ok(explorerSource.includes("MODEL_URL") && !explorerSource.includes("three.module.min.js"), "homepage explorer must be model-driven and independent of Three.js");
assert.ok(explorerSource.includes("data-procedure-view") && explorerSource.includes("procedure-journey-steps"), "explorer must implement its views and guided journey");
assert.equal(model.status, "illustrative", "standalone 3D prototype model must remain unchanged");
assert.equal(ranModel.status, "worked-example");
assert.equal(ranModel.id, "ran-anomaly-management");
assert.equal(ranModel.version, "AP-RAN-014@v0.2.2");
assert.equal(ranModel.source.sop, "RB-RAN-014@v8");
assert.equal(ranModel.source.governance, "aop-governance/ADR-0014");
const ids = new Set(ranModel.nodes.map(node => node.id));
assert.equal(ids.size, ranModel.nodes.length, "node identifiers must be unique");
for (const node of ranModel.nodes) {
  assert.ok(node.id && node.label && node.type, "each node needs an id, label and type");
  for (const field of ["summary","actor","inputs","control","output","relationships","sourceNote"]) assert.ok(node[field], node.id + " missing " + field);
}
for (const edge of ranModel.relationships) assert.ok(ids.has(edge.from) && ids.has(edge.to), "relationship endpoints must exist: " + edge.id);
for (const [name,path] of Object.entries(ranModel.paths)) {
  assert.ok(path.length >= 5, name + " path must contain a meaningful traversal");
  path.forEach(id => assert.ok(ids.has(id), name + " path contains unknown node " + id));
  assert.ok(path.includes("trigger") && path.includes("assess") && path.includes("decision") && path.includes("evidence") && path.includes("outcome"), name + " path omits a required stage");
}
assert.deepEqual(Object.keys(ranModel.paths).sort(), ["hardware","mass-event","persistent","restart-eligible","transient"]);
assert.equal(ranModel.nodes.filter(node => node.type === "profile").length, 5, "five observed anomaly profiles must be modelled");
assert.ok(ranModel.paths["mass-event"].includes("human") && ranModel.paths.hardware.includes("human"), "dispatch approval paths must include human authority");
assert.ok(ranModel.paths.persistent.includes("handoff") && ranModel.paths.persistent.includes("human"), "persistent path must include the governed handoff and receiving human");
assert.ok(ranModel.nodes.find(node => node.id === "handoff").control.includes("Do not dispatch field resources"), "handoff node must preserve the field-dispatch boundary");
assert.ok(ranModel.nodes.find(node => node.id === "persistent").control.includes("do not substitute a recipient"), "persistent path must fail closed without recipient substitution");
assert.ok(ranModel.evaluation.cases === 45 && ranModel.evaluation.profiles === 5, "synthetic corpus scope must remain explicit");
assert.ok(!("actions" in ranModel.evaluation) && !("comparisons" in ranModel.evaluation), "stale action and shadow metrics must not be republished by the explorer");
assert.ok(!ranModel.nodes.some(node => node.execution || node.runtimeAction), "reference model must not declare live runtime actions");
console.log("5G RAN Procedure Explorer model and semantic checks passed.");
