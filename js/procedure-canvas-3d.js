const MODEL_URL = "../data/procedure-canvas-example.json";
const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";
const palette = {trigger:0x285b78,step:0x547b91,decision:0xb78331,authority:0x9b681e,agent:0x6653a0,human:0x147b75,evidence:0x2b8a80,outcome:0x71838d};
const $ = (id) => document.getElementById(id);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let model, THREE, renderer, scene, camera, raycaster, pointer, root, objects = new Map(), edges = [], selectedId = "assess", pathIds = [], drag = null, frame = 0;

function setInspector(node) {
  if (!node) return;
  selectedId = node.id;
  $("inspect-type").textContent = node.short.toUpperCase();
  $("inspect-title").textContent = node.label;
  $("inspect-summary").textContent = node.summary;
  $("inspect-actor").textContent = node.actor;
  $("inspect-inputs").textContent = node.inputs;
  $("inspect-control").textContent = node.control;
  $("inspect-output").textContent = node.output;
  $("inspect-relations").textContent = node.relationships;
  $("inspect-source").textContent = node.sourceNote;
  document.querySelectorAll("[data-object]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.object === node.id)));
  updateEmphasis();
}
function makeAccessibleList() {
  const list = $("node-list");
  model.nodes.forEach(node => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.object = node.id;
    button.setAttribute("aria-pressed", String(node.id === selectedId));
    const strong = document.createElement("strong"); strong.textContent = node.label;
    const small = document.createElement("small"); small.textContent = node.short;
    button.append(strong, small);
    button.addEventListener("click", () => { setInspector(node); focusNode(node.id); });
    list.append(button);
  });
}
function updateEmphasis() {
  if (!THREE) return;
  const related = new Set([selectedId]);
  model.relationships.filter(edge => edge.from === selectedId || edge.to === selectedId).forEach(edge => {related.add(edge.from);related.add(edge.to);});
  objects.forEach((entry,id) => {
    const active = pathIds.length ? pathIds.includes(id) : related.has(id);
    entry.mesh.material.emissive.setHex(id === selectedId ? 0x24485d : active ? 0x102a38 : 0x000000);
    entry.mesh.material.emissiveIntensity = id === selectedId ? .42 : active ? .18 : 0;
    entry.mesh.scale.setScalar(id === selectedId ? 1.1 : 1);
  });
  edges.forEach(({line,edge}) => {
    const active = pathIds.length ? pathIds.includes(edge.from) && pathIds.includes(edge.to) : edge.from === selectedId || edge.to === selectedId;
    line.material.opacity = active ? .95 : .2;
  });
  if (reducedMotion && renderer) renderer.render(scene,camera);
}
function focusNode(id) {
  if (!camera || !objects.has(id)) return;
  const position = objects.get(id).mesh.position;
  camera.position.set(position.x + 9, position.y + 7, position.z + 15);
  camera.lookAt(position);
  if (reducedMotion && renderer) renderer.render(scene,camera);
}
function tracePath(name) {
  pathIds = model.paths[name] || [];
  const finalId = pathIds[pathIds.length - 1];
  setInspector(model.nodes.find(node => node.id === (name === "permitted" ? "agent" : "human")));
  updateEmphasis();
  if (finalId) focusNode("decision");
}
function makeLabel(text, colour) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = 512; canvas.height = 112;
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0,0,512,112);
  ctx.fillStyle = "#182b3a"; ctx.font = "600 30px Arial"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const label = text.length > 27 ? text.slice(0,25) + "…" : text;
  ctx.fillText(label,256,56);
  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.SpriteMaterial({map:texture,transparent:true,depthTest:false});
  const sprite = new THREE.Sprite(material); sprite.scale.set(3.6,.78,1); sprite.position.y = -1.08;
  return sprite;
}
function buildScene() {
  scene = new THREE.Scene(); scene.background = new THREE.Color(0xfbfcfc);
  camera = new THREE.PerspectiveCamera(42, $("scene").clientWidth / $("scene").clientHeight, .1, 100);
  camera.position.set(12,10,20); camera.lookAt(0,0,0);
  renderer = new THREE.WebGLRenderer({antialias:true,alpha:false});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.setSize($("scene").clientWidth, $("scene").clientHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.setAttribute("aria-hidden","true");
  $("scene").prepend(renderer.domElement);
  scene.add(new THREE.AmbientLight(0xffffff,2.0));
  const key = new THREE.DirectionalLight(0xffffff,2.2); key.position.set(4,10,8); scene.add(key);
  const grid = new THREE.GridHelper(24,24,0xd8e1e6,0xe9eef1); grid.position.y=-3.3; scene.add(grid);
  root = new THREE.Group(); scene.add(root);
  model.nodes.forEach(node => {
    const colour = palette[node.type] || palette.step;
    const geometry = node.type === "decision" ? new THREE.OctahedronGeometry(.9,0) : node.type === "trigger" || node.type === "outcome" ? new THREE.CylinderGeometry(.7,.7,.42,48) : new THREE.BoxGeometry(2.15,.95,.72);
    const material = new THREE.MeshStandardMaterial({color:colour,roughness:.48,metalness:.04,emissive:0x000000});
    const mesh = new THREE.Mesh(geometry,material);
    mesh.position.set(...node.position);
    mesh.userData.nodeId = node.id;
    mesh.add(makeLabel(node.label,colour));
    root.add(mesh); objects.set(node.id,{mesh,node});
  });
  model.relationships.forEach(edge => {
    const from = objects.get(edge.from).mesh.position, to = objects.get(edge.to).mesh.position;
    const points = [new THREE.Vector3(from.x,from.y,from.z),new THREE.Vector3(to.x,to.y,to.z)];
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({color:edge.type === "branch" ? 0xb78331 : edge.type === "evidence" ? 0x147b75 : 0x9aabb5,transparent:true,opacity:.8});
    const line = new THREE.Line(geometry,material); root.add(line); edges.push({line,edge});
  });
  raycaster = new THREE.Raycaster(); pointer = new THREE.Vector2();
  renderer.domElement.addEventListener("pointerdown", onPointerDown);
  renderer.domElement.addEventListener("pointermove", onPointerMove);
  renderer.domElement.addEventListener("pointerup", onPointerUp);
  renderer.domElement.addEventListener("pointercancel", () => drag = null);
  renderer.domElement.addEventListener("wheel", onWheel, {passive:false});
  renderer.domElement.addEventListener("click", onPick);
  window.addEventListener("resize", resize);
  updateEmphasis(); $("scene-status").textContent = "3D scene ready · " + model.nodes.length + " objects · " + model.relationships.length + " relationships";
  if (!reducedMotion) animate(); else renderer.render(scene,camera);
}
function onPointerDown(event) { drag = {x:event.clientX,y:event.clientY,moved:false}; }
function onPointerMove(event) {
  if (!drag || !camera) return;
  const dx = event.clientX-drag.x, dy = event.clientY-drag.y;
  if (Math.abs(dx)+Math.abs(dy)>3) drag.moved=true;
  const offset = camera.position.clone().sub(new THREE.Vector3(0,0,0));
  const spherical = new THREE.Spherical().setFromVector3(offset);
  spherical.theta -= dx*.006; spherical.phi = Math.max(.25,Math.min(Math.PI-.25,spherical.phi+dy*.006));
  camera.position.setFromSpherical(spherical); camera.lookAt(0,0,0);
  drag.x=event.clientX; drag.y=event.clientY;
  if (reducedMotion) renderer.render(scene,camera);
}
function onPointerUp() { if (drag && drag.moved) renderer.domElement.dataset.dragged="true"; drag=null; }
function onWheel(event) {
  event.preventDefault();
  const direction = camera.position.clone().normalize();
  camera.position.addScaledVector(direction,event.deltaY*.012);
  camera.position.clampLength(8,34);
  camera.lookAt(0,0,0);
  if (reducedMotion) renderer.render(scene,camera);
}
function onPick(event) {
  if (renderer.domElement.dataset.dragged==="true") {renderer.domElement.dataset.dragged="";return;}
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x=((event.clientX-rect.left)/rect.width)*2-1;
  pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;
  raycaster.setFromCamera(pointer,camera);
  const hits=raycaster.intersectObjects([...objects.values()].map(entry=>entry.mesh),false);
  if(hits.length){const node=model.nodes.find(item=>item.id===hits[0].object.userData.nodeId);setInspector(node);focusNode(node.id);}
}
function resize() {
  if(!renderer || !camera)return;
  const width=$("scene").clientWidth,height=$("scene").clientHeight;
  camera.aspect=width/height;camera.updateProjectionMatrix();renderer.setSize(width,height);
  if(reducedMotion)renderer.render(scene,camera);
}
function animate() { frame=requestAnimationFrame(animate);renderer.render(scene,camera); }
function fitView() { if(!camera)return;camera.position.set(12,10,20);camera.lookAt(0,0,0);if(reducedMotion)renderer.render(scene,camera); }
function setLayer(layer,visible) {
  const types = layer==="actors" ? ["agent","human"] : layer==="authority" ? ["authority"] : ["evidence"];
  types.forEach(type=>model.nodes.filter(node=>node.type===type).forEach(node=>{const entry=objects.get(node.id);if(entry)entry.mesh.visible=visible;}));
  model.relationships.forEach((edge,index)=>{const from=objects.get(edge.from),to=objects.get(edge.to);if(from&&to&&edges[index])edges[index].line.visible=from.mesh.visible&&to.mesh.visible;});
  if (reducedMotion && renderer) renderer.render(scene,camera);
}
async function init() {
  try {
    const response=await fetch(MODEL_URL);
    if(!response.ok)throw new Error("Procedure model unavailable: "+response.status);
    model=await response.json();
    makeAccessibleList();
    setInspector(model.nodes.find(node=>node.id===selectedId));
    try { THREE=await import(THREE_URL);buildScene(); }
    catch(error) { console.error("Three.js proof unavailable",error);$("load-error").classList.add("visible");$("scene-status").textContent="3D unavailable · use the semantic object list"; }
  } catch(error) {
    console.error(error);$("load-error").classList.add("visible");$("scene-status").textContent="Procedure model could not be loaded.";
  }
}
document.querySelectorAll("[data-layer]").forEach(button=>button.addEventListener("click",()=>{const visible=button.getAttribute("aria-pressed")!=="true";button.setAttribute("aria-pressed",String(visible));setLayer(button.dataset.layer,visible);}));
document.querySelectorAll("[data-path]").forEach(button=>button.addEventListener("click",()=>tracePath(button.dataset.path)));
$("clear-path").addEventListener("click",()=>{pathIds=[];updateEmphasis();});
$("fit").addEventListener("click",fitView);
$("reset").addEventListener("click",()=>{pathIds=[];document.querySelectorAll("[data-layer]").forEach(button=>button.setAttribute("aria-pressed","true"));["actors","authority","evidence"].forEach(layer=>setLayer(layer,true));fitView();setInspector(model.nodes.find(node=>node.id==="assess"));});
init();
