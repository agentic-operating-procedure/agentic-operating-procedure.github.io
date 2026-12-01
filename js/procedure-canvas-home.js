const MODEL_URL = "../data/procedure-canvas-example.json";
const THREE_URL = "../vendor/three/three.module.min.js";
const palette = {trigger:0x285b78,step:0x547b91,decision:0xb78331,authority:0x9b681e,agent:0x6653a0,human:0x147b75,evidence:0x2b8a80,outcome:0x71838d};
const $ = id => document.getElementById(id);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let model, THREE, renderer, scene, camera, raycaster, pointer, objects = new Map(), edges = [], selectedId = "assess", pathIds = [], drag = null, suppressClickUntil = 0;
const layerState = {actors:true,authority:true,evidence:true};

function setStatus(message, fallback=false) {
  const status = $("procedure-scene-status");
  status.textContent = message;
  status.classList.toggle("is-fallback", fallback);
}
function setInspector(node) {
  if (!node) return;
  selectedId = node.id;
  $("procedure-inspector-type").textContent = node.short.toUpperCase();
  $("procedure-inspector-title").textContent = node.label;
  $("procedure-inspector-summary").textContent = node.summary;
  $("procedure-inspector-actor").textContent = node.actor;
  $("procedure-inspector-inputs").textContent = node.inputs;
  $("procedure-inspector-control").textContent = node.control;
  $("procedure-inspector-output").textContent = node.output;
  $("procedure-inspector-relationships").textContent = node.relationships;
  $("procedure-inspector-source").textContent = node.sourceNote;
  document.querySelectorAll("[data-procedure-object], [data-procedure-mobile-object]").forEach(button => button.setAttribute("aria-pressed",String((button.dataset.procedureObject||button.dataset.procedureMobileObject)===node.id)));
  updateEmphasis();
}
function makeObjectDirectory() {
  const list=$("procedure-object-list");
  list.replaceChildren();
  model.nodes.forEach(node=>{
    const button=document.createElement("button");
    button.type="button";button.dataset.procedureObject=node.id;
    button.setAttribute("aria-pressed",String(node.id===selectedId));
    const title=document.createElement("strong");title.textContent=node.label;
    const type=document.createElement("small");type.textContent=node.short;
    button.append(title,type);
    button.addEventListener("click",()=>{setInspector(node);focusNode(node.id);});
    list.append(button);
  });
  $("procedure-object-count").textContent=model.nodes.length+" objects · "+model.relationships.length+" relationships";
}
function makeMobileFlow() {
  const host=$("procedure-mobile-flow");
  host.replaceChildren();
  for(const [pathName,label] of [["permitted","Permitted path"],["review","Review / escalation path"]]) {
    const section=document.createElement("section");section.className="procedure-mobile-path";
    const heading=document.createElement("h3");heading.textContent=label;section.append(heading);
    const list=document.createElement("ol");
    (model.paths[pathName]||[]).forEach((id,index)=>{
      const node=model.nodes.find(item=>item.id===id);if(!node)return;
      const item=document.createElement("li");
      const button=document.createElement("button");button.type="button";button.dataset.procedureMobileObject=node.id;
      button.setAttribute("aria-pressed",String(node.id===selectedId));
      const title=document.createElement("strong");title.textContent=node.label;
      const type=document.createElement("small");type.textContent=node.short;
      button.append(title,type);button.addEventListener("click",()=>setInspector(node));
      item.append(button);list.append(item);
    });
    section.append(list);host.append(section);
  }
}
function updateEmphasis() {
  if (!THREE || !objects.size) return;
  const related=new Set([selectedId]);
  model.relationships.filter(edge=>edge.from===selectedId||edge.to===selectedId).forEach(edge=>{related.add(edge.from);related.add(edge.to);});
  objects.forEach((entry,id)=>{
    const active=pathIds.length?pathIds.includes(id):related.has(id);
    entry.mesh.material.emissive.setHex(id===selectedId?0x24485d:active?0x102a38:0x000000);
    entry.mesh.material.emissiveIntensity=id===selectedId?.42:active?.18:0;
    entry.mesh.scale.setScalar(id===selectedId?1.1:1);
  });
  edges.forEach(({line,edge})=>{
    const active=pathIds.length?pathIds.includes(edge.from)&&pathIds.includes(edge.to):edge.from===selectedId||edge.to===selectedId;
    line.material.opacity=active?.95:.18;
  });
  renderOnce();
}
function focusNode(id) {
  if(!camera||!objects.has(id))return;
  const p=objects.get(id).mesh.position;
  camera.position.set(p.x+9,p.y+7,p.z+15);camera.lookAt(p);renderOnce();
}
function tracePath(name) {
  pathIds=model.paths[name]||[];
  setInspector(model.nodes.find(node=>node.id===(name==="permitted"?"agent":"human")));
  updateEmphasis();
}
function renderOnce(){if(renderer&&camera&&scene)renderer.render(scene,camera);}
function makeLabel(label) {
  const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d");
  canvas.width=512;canvas.height=112;ctx.fillStyle="#ffffff";ctx.fillRect(0,0,512,112);
  ctx.fillStyle="#182b3a";ctx.font="600 30px Arial";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText(label.length>27?label.slice(0,25)+"…":label,256,56);
  const texture=new THREE.CanvasTexture(canvas),material=new THREE.SpriteMaterial({map:texture,transparent:true,depthTest:false});
  const sprite=new THREE.Sprite(material);sprite.scale.set(3.6,.78,1);sprite.position.y=-1.08;return sprite;
}
function buildScene() {
  const host=$("procedure-scene");
  scene=new THREE.Scene();scene.background=new THREE.Color(0xf8fafb);
  camera=new THREE.PerspectiveCamera(42,host.clientWidth/host.clientHeight,.1,100);
  camera.position.set(12,10,20);camera.lookAt(0,0,0);
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));
  renderer.setSize(host.clientWidth,host.clientHeight);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.domElement.setAttribute("aria-hidden","true");
  host.prepend(renderer.domElement);
  scene.add(new THREE.AmbientLight(0xffffff,2));
  const key=new THREE.DirectionalLight(0xffffff,2.2);key.position.set(4,10,8);scene.add(key);
  const grid=new THREE.GridHelper(24,24,0xd8e1e6,0xe9eef1);grid.position.y=-3.3;scene.add(grid);
  model.nodes.forEach(node=>{
    const geometry=node.type==="decision"?new THREE.OctahedronGeometry(.9,0):node.type==="trigger"||node.type==="outcome"?new THREE.CylinderGeometry(.7,.7,.42,40):new THREE.BoxGeometry(2.15,.95,.72);
    const material=new THREE.MeshStandardMaterial({color:palette[node.type]||palette.step,roughness:.48,metalness:.04,emissive:0x000000});
    const mesh=new THREE.Mesh(geometry,material);mesh.position.set(...node.position);mesh.userData.nodeId=node.id;mesh.add(makeLabel(node.label));
    scene.add(mesh);objects.set(node.id,{mesh,node});
  });
  model.relationships.forEach(edge=>{
    const from=objects.get(edge.from).mesh.position,to=objects.get(edge.to).mesh.position;
    const geometry=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(from.x,from.y,from.z),new THREE.Vector3(to.x,to.y,to.z)]);
    const material=new THREE.LineBasicMaterial({color:edge.type==="branch"?0xb78331:edge.type==="evidence"?0x147b75:0x9aabb5,transparent:true,opacity:.8});
    const line=new THREE.Line(geometry,material);scene.add(line);edges.push({line,edge});
  });
  raycaster=new THREE.Raycaster();pointer=new THREE.Vector2();
  renderer.domElement.addEventListener("pointerdown",onPointerDown);
  renderer.domElement.addEventListener("pointermove",onPointerMove);
  renderer.domElement.addEventListener("pointerup",onPointerUp);
  renderer.domElement.addEventListener("pointercancel",()=>{drag=null;});
  renderer.domElement.addEventListener("wheel",onWheel,{passive:false});
  renderer.domElement.addEventListener("click",onPick);
  window.addEventListener("resize",resize);
  setLayerVisibility();setStatus("3D view ready · "+model.nodes.length+" objects · "+model.relationships.length+" relationships");
  renderOnce();
}
function onPointerDown(event) {
  drag={x:event.clientX,y:event.clientY,moved:false,pointerId:event.pointerId};
  try{event.currentTarget.setPointerCapture(event.pointerId);}catch(_){}
}
function onPointerMove(event) {
  if(!drag||!camera)return;
  const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
  if(Math.abs(dx)+Math.abs(dy)>3)drag.moved=true;
  if(drag.moved){
    const offset=camera.position.clone(),spherical=new THREE.Spherical().setFromVector3(offset);
    spherical.theta-=dx*.006;spherical.phi=Math.max(.25,Math.min(Math.PI-.25,spherical.phi+dy*.006));
    camera.position.setFromSpherical(spherical);camera.lookAt(0,0,0);
  }
  drag.x=event.clientX;drag.y=event.clientY;
  if(reducedMotion)renderOnce();
}
function onPointerUp() {
  if(drag&&drag.moved)suppressClickUntil=performance.now()+300;
  drag=null;
}
function onWheel(event) {
  if(!camera)return;
  event.preventDefault();
  camera.position.addScaledVector(camera.position.clone().normalize(),event.deltaY*.012);
  camera.position.clampLength(8,34);camera.lookAt(0,0,0);renderOnce();
}
function onPick(event) {
  if(performance.now()<suppressClickUntil||!camera||!raycaster)return;
  const rect=renderer.domElement.getBoundingClientRect();
  pointer.x=((event.clientX-rect.left)/rect.width)*2-1;
  pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;
  raycaster.setFromCamera(pointer,camera);
  const hits=raycaster.intersectObjects([...objects.values()].map(entry=>entry.mesh),false);
  if(hits.length){const node=model.nodes.find(item=>item.id===hits[0].object.userData.nodeId);setInspector(node);focusNode(node.id);}
}
function resize() {
  if(!renderer||!camera)return;
  const host=$("procedure-scene"),width=host.clientWidth,height=host.clientHeight;
  if(!width||!height)return;
  camera.aspect=width/height;camera.updateProjectionMatrix();renderer.setSize(width,height);renderOnce();
}
function fitView(){if(!camera)return;camera.position.set(12,10,20);camera.lookAt(0,0,0);renderOnce();}
function setLayerVisibility(){
  for(const [id,{node,mesh}] of objects){const layer=node.type==="agent"||node.type==="human"?"actors":node.type==="authority"?"authority":node.type==="evidence"?"evidence":null;mesh.visible=!layer||layerState[layer];}
  model.relationships.forEach((edge,index)=>{const from=objects.get(edge.from),to=objects.get(edge.to);if(edges[index])edges[index].line.visible=from.mesh.visible&&to.mesh.visible;});
  renderOnce();
}
document.querySelectorAll("[data-procedure-layer]").forEach(button=>button.addEventListener("click",()=>{
  const layer=button.dataset.procedureLayer;layerState[layer]=!layerState[layer];button.setAttribute("aria-pressed",String(layerState[layer]));setLayerVisibility();
}));
document.querySelectorAll("[data-procedure-path]").forEach(button=>button.addEventListener("click",()=>tracePath(button.dataset.procedurePath)));
$("procedure-clear-path").addEventListener("click",()=>{pathIds=[];updateEmphasis();});
$("procedure-fit").addEventListener("click",fitView);
$("procedure-reset").addEventListener("click",()=>{
  pathIds=[];Object.keys(layerState).forEach(layer=>layerState[layer]=true);
  document.querySelectorAll("[data-procedure-layer]").forEach(button=>button.setAttribute("aria-pressed","true"));
  setLayerVisibility();fitView();setInspector(model.nodes.find(node=>node.id==="assess"));
});
const mobileViewport=window.matchMedia("(max-width: 620px)");
async function loadRenderer(){
  if(renderer||mobileViewport.matches||!model)return;
  try{THREE=await import(THREE_URL);buildScene();}
  catch(error){console.error("Procedure Canvas renderer unavailable",error);setStatus("3D renderer unavailable · semantic view remains available",true);}
}
mobileViewport.addEventListener("change",event=>{if(!event.matches)loadRenderer();});
async function init(){
  try{
    const response=await fetch(MODEL_URL);if(!response.ok)throw new Error("Procedure model unavailable: "+response.status);
    model=await response.json();makeObjectDirectory();makeMobileFlow();setInspector(model.nodes.find(node=>node.id===selectedId));
    if(mobileViewport.matches){setStatus("Mobile vertical procedure view · 3D scene available on wider screens");return;}
    await loadRenderer();
  }catch(error){console.error("Procedure Canvas model unavailable",error);setStatus("Procedure model unavailable · consult the source data",true);}
}
init();
