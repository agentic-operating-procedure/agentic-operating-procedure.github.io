const DATA_URL = "../data/procedure-example.json";
const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";
const palette = {trigger:0x2d617d,step:0x6f8999,decision:0xb17b2b,authority:0xc39a50,agent:0x7667a8,human:0x23877f,evidence:0x23877f,outcome:0x526d7b};
const labels = {trigger:"TRIGGER",step:"PROCEDURE STEP",decision:"DECISION",authority:"AUTHORITY",agent:"AGENT",human:"HUMAN ROLE",evidence:"EVIDENCE",outcome:"OUTCOME"};
const $ = id => document.getElementById(id);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let data, THREE, renderer, scene, camera, raycaster, pointer, root, nodes = new Map(), selected = "assess", dragging = false, previous = {x:0,y:0}, layerState = {actors:true,authority:true,evidence:true};
const viewport = $("viewport");
const relationsFor = id => data.edges.filter(e=>e.from===id||e.to===id).map(e=>{const other=data.nodes.find(n=>n.id===(e.from===id?e.to:e.from));return (e.from===id?"to ":"from ")+(other?.label||e.to)+" ["+e.kind+"]";}).join("; ") || "No direct relationships declared.";
function inspect(id){
  const n=data.nodes.find(x=>x.id===id); if(!n)return; selected=id;
  $("inspect-type").textContent=labels[n.type]||n.type.toUpperCase();
  $("inspect-title").textContent=n.label; $("inspect-detail").textContent=n.detail;
  $("inspect-actor").textContent=n.actor; $("inspect-inputs").textContent=n.inputs;
  $("inspect-control").textContent=n.control; $("inspect-output").textContent=n.output;
  $("inspect-relations").textContent=relationsFor(id); $("inspect-source").textContent=n.source;
  document.querySelectorAll("[data-object]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.object===id)));
  nodes.forEach((obj,key)=>{const active=key===id;obj.material.emissive?.setHex(active?0x233d4d:0x000000);obj.scale.setScalar(active?1.1:1);});
}
function buildIndex(){
  const list=$("fallback-list"); list.replaceChildren();
  data.nodes.forEach(n=>{const b=document.createElement("button");b.type="button";b.dataset.object=n.id;b.innerHTML="<span>"+(labels[n.type]||n.type.toUpperCase())+"</span>";b.append(document.createTextNode(n.label));b.addEventListener("click",()=>inspect(n.id));list.append(b);});
}
function fallback(message){
  $("scene-status").textContent=message;
  viewport.innerHTML='<div class="no-webgl"><strong>3D view unavailable.</strong><p>The procedure remains fully explorable through the accessible index and inspector. Check browser WebGL support or network access to the optional Three.js module.</p></div>';
}
function makeNode(n){
  const color=palette[n.type]||palette.step;
  const geometry=n.type==="decision"?new THREE.OctahedronGeometry(.78,.0):n.type==="trigger"||n.type==="outcome"?new THREE.CapsuleGeometry(.48,.65,4,8):new THREE.BoxGeometry(1.65,1.05,.42);
  const material=new THREE.MeshStandardMaterial({color,roughness:.62,metalness:.04,emissive:0x000000});
  const mesh=new THREE.Mesh(geometry,material); mesh.position.set(...n.position); mesh.userData.id=n.id; mesh.castShadow=true; mesh.receiveShadow=true;
  const edge=new THREE.LineSegments(new THREE.EdgesGeometry(geometry),new THREE.LineBasicMaterial({color:0x526b79,transparent:true,opacity:.55}));mesh.add(edge);
  const canvas=document.createElement("canvas");canvas.width=512;canvas.height=128;const ctx=canvas.getContext("2d");ctx.fillStyle="#ffffff";ctx.font="bold 30px system-ui";ctx.textAlign="center";ctx.fillText(n.label.slice(0,30),256,52);ctx.fillStyle="#526675";ctx.font="18px monospace";ctx.fillText((labels[n.type]||n.type).toUpperCase(),256,88);
  const texture=new THREE.CanvasTexture(canvas);const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,transparent:true,depthTest:false}));sprite.scale.set(2.5,.63,1);sprite.position.set(0,-.95,.35);mesh.add(sprite);
  root.add(mesh);nodes.set(n.id,mesh);
}
function addEdge(edge){
  const a=data.nodes.find(n=>n.id===edge.from).position,b=data.nodes.find(n=>n.id===edge.to).position;
  const points=[new THREE.Vector3(...a),new THREE.Vector3(...b)];const geo=new THREE.BufferGeometry().setFromPoints(points);
  const color=edge.kind==="exception"?0xa24e4e:edge.kind==="constraint"?0xb17b2b:edge.kind==="evidence"?0x23877f:0x9aaab4;
  const line=new THREE.Line(geo,new THREE.LineBasicMaterial({color,transparent:true,opacity:.85}));line.userData.kind=edge.kind;root.add(line);
}
function fit(){
  if(!camera)return;camera.position.set(2,9,19);camera.lookAt(2,0,0);
}
function applyLayers(){
  nodes.forEach((obj,id)=>{const n=data.nodes.find(x=>x.id===id);const hidden=(["agent","human"].includes(n.type)&&!layerState.actors)||(n.type==="authority"&&!layerState.authority)||(n.type==="evidence"&&!layerState.evidence);obj.visible=!hidden;});
  root.children.forEach(o=>{if(o.userData.kind==="constraint")o.visible=layerState.authority;if(o.userData.kind==="evidence")o.visible=layerState.evidence;});
}
function init(THREElib){
  THREE=THREElib;scene=new THREE.Scene();scene.background=new THREE.Color(0xf7f9fa);
  camera=new THREE.PerspectiveCamera(38,viewport.clientWidth/viewport.clientHeight,.1,100);camera.position.set(2,9,19);
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.setSize(viewport.clientWidth,viewport.clientHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.domElement.setAttribute("aria-label","Interactive three-dimensional procedure structure. Use the accessible procedure index below to select objects.");viewport.prepend(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xffffff,0xb8c7cf,2.1));const light=new THREE.DirectionalLight(0xffffff,2.1);light.position.set(-4,9,10);light.castShadow=true;scene.add(light);
  const grid=new THREE.GridHelper(28,28,0xd4dfe4,0xe6ecef);grid.position.y=-1.1;scene.add(grid);
  root=new THREE.Group();scene.add(root);data.nodes.forEach(makeNode);data.edges.forEach(addEdge);
  raycaster=new THREE.Raycaster();pointer=new THREE.Vector2();fit();inspect(selected);applyLayers();
  renderer.domElement.addEventListener("pointerdown",e=>{dragging=true;previous={x:e.clientX,y:e.clientY};renderer.domElement.setPointerCapture(e.pointerId);});
  renderer.domElement.addEventListener("pointermove",e=>{if(dragging){const dx=e.clientX-previous.x,dy=e.clientY-previous.y;root.rotation.y+=dx*.004;root.rotation.x=Math.max(-.35,Math.min(.35,root.rotation.x+dy*.002));previous={x:e.clientX,y:e.clientY};}});
  renderer.domElement.addEventListener("pointerup",e=>{dragging=false;const r=renderer.domElement.getBoundingClientRect();pointer.x=((e.clientX-r.left)/r.width)*2-1;pointer.y=-((e.clientY-r.top)/r.height)*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects([...nodes.values()],false);if(hits.length)inspect(hits[0].object.userData.id);});
  renderer.domElement.addEventListener("wheel",e=>{e.preventDefault();camera.position.multiplyScalar(e.deltaY>0?1.06:.94);},{passive:false});
  const resize=()=>{if(!renderer)return;camera.aspect=viewport.clientWidth/viewport.clientHeight;camera.updateProjectionMatrix();renderer.setSize(viewport.clientWidth,viewport.clientHeight);};new ResizeObserver(resize).observe(viewport);
  const render=()=>{renderer.render(scene,camera);if(!reducedMotion)requestAnimationFrame(render);};render();
  $("scene-status").textContent="3D layer ready";
  if(reducedMotion)$("scene-status").textContent="Static mode · reduced motion";
}
async function start(){
  try{
    const response=await fetch(DATA_URL);if(!response.ok)throw new Error("Could not load semantic procedure data");data=await response.json();buildIndex();inspect(selected);
    if(reducedMotion){fallback("Reduced motion preference · accessible index active");return;}
    if(!window.WebGLRenderingContext){fallback("WebGL not supported");return;}
    const lib=await import(THREE_URL);init(lib);
  }catch(error){if(data){buildIndex();inspect(selected);}fallback("3D layer unavailable · accessible index active");console.warn("Procedure Canvas 3D fallback:",error);}
}
$("fit").addEventListener("click",fit);$("reset").addEventListener("click",()=>{if(root){root.rotation.set(0,0,0);fit();}});
document.querySelectorAll("[data-layer]").forEach(b=>b.addEventListener("click",()=>{const key=b.dataset.layer;if(key==="all"){layerState={actors:true,authority:true,evidence:true};}else layerState[key]=!layerState[key];document.querySelectorAll("[data-layer]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.layer==="all"?Object.values(layerState).every(Boolean):layerState[x.dataset.layer])));applyLayers();}));
start();