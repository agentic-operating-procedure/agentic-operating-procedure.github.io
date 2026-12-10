const MODEL_URL = "../data/procedure-canvas-example.json";
const $ = id => document.getElementById(id);
const state = { model: null, selected: "assess", view: "journey", path: "permitted", index: 0 };
const labels = { trigger:"Start condition", step:"Procedure activity", decision:"Decision gate", authority:"Authority control", agent:"Agent activity", human:"Human activity", evidence:"Evidence record", outcome:"Completion state" };
const getNode = id => state.model.nodes.find(n => n.id === id);
const el = (tag, value, cls) => { const n=document.createElement(tag); n.textContent=value; if(cls)n.className=cls; return n; };
function selectNode(id) {
  const n=getNode(id); if(!n)return;
  const matchingPath=state.model.paths[state.path].includes(id)?state.path:Object.keys(state.model.paths).find(name=>state.model.paths[name].includes(id));
  if(matchingPath&&matchingPath!==state.path){state.path=matchingPath;state.index=state.model.paths[matchingPath].indexOf(id);renderJourney();return;}
  if(matchingPath)state.index=state.model.paths[matchingPath].indexOf(id);
  state.selected=id;
  const fields={type:labels[n.type]||n.short,title:n.label,summary:n.summary,actor:n.actor,inputs:n.inputs,control:n.control,output:n.output,relationships:n.relationships,source:n.sourceNote};
  Object.entries(fields).forEach(([key,value])=>{const target=$( "procedure-inspector-"+key );if(target)target.textContent=value;});
  document.querySelectorAll("[data-procedure-journey-object],[data-procedure-map-object]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.procedureJourneyObject===id||b.dataset.procedureMapObject===id)));
  document.querySelectorAll("[data-procedure-journey-object]").forEach(b=>{const current=b.dataset.procedureJourneyObject===id;b.classList.toggle("is-current",current);b.setAttribute("aria-current",current?"step":"false");});
  const pathIds=state.model.paths[state.path];
  $("procedure-journey-count").textContent="Step "+(state.index+1)+" of "+pathIds.length;
  $("procedure-journey-progress").style.width=((state.index+1)/pathIds.length*100)+"%";
  $("procedure-journey-previous").disabled=state.index===0;
  $("procedure-journey-next").disabled=state.index===pathIds.length-1;
  $("procedure-journey-next").textContent=state.index===pathIds.length-1?"Journey complete":"Next step";
  document.querySelectorAll("[data-procedure-path]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.procedurePath===state.path)));
  $("procedure-explorer-status").textContent="Selected "+n.label+". Details shown in the procedure inspector.";
}
function nodeButton(n,attr,cls) {
  const b=el("button","",cls);b.type="button";b.dataset[attr]=n.id;b.setAttribute("aria-pressed",String(n.id===state.selected));
  b.append(el("span",labels[n.type]||n.short,"procedure-node-type"),el("strong",n.label),el("span",n.summary,"procedure-node-summary"));
  b.addEventListener("click",()=>selectNode(n.id));return b;
}
function renderJourney() {
  const ids=state.model.paths[state.path],host=$("procedure-journey-steps");host.replaceChildren();
  ids.forEach((id,i)=>{const b=nodeButton(getNode(id),"procedureJourneyObject","procedure-journey-step");b.classList.toggle("is-current",i===state.index);b.setAttribute("aria-current",i===state.index?"step":"false");b.prepend(el("span",String(i+1).padStart(2,"0"),"procedure-step-number"));b.addEventListener("click",()=>{state.index=i;renderJourney();selectNode(id);});host.append(b);if(i<ids.length-1)host.append(el("span","↓","procedure-journey-connector"));});
  $("procedure-journey-count").textContent="Step "+(state.index+1)+" of "+ids.length;
  $("procedure-journey-progress").style.width=((state.index+1)/ids.length*100)+"%";
  $("procedure-journey-previous").disabled=state.index===0;
  $("procedure-journey-next").disabled=state.index===ids.length-1;
  $("procedure-journey-next").textContent=state.index===ids.length-1?"Journey complete":"Next step";
  document.querySelectorAll("[data-procedure-path]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.procedurePath===state.path)));
  selectNode(ids[state.index]);
}
function renderMap() {
  const host=$("procedure-map"),lane=el("div","","procedure-map-primary"),support=el("aside","","procedure-map-supporting");host.replaceChildren();
  ["trigger","assess","decision"].forEach((id,i)=>{lane.append(nodeButton(getNode(id),"procedureMapObject","procedure-map-node"));if(i<2)lane.append(el("span","↓","procedure-map-arrow"));});
  const branches=el("div","","procedure-map-branches");
  [["agent","PERMITTED","is-permitted"],["human","REVIEW / ESCALATE","is-review"]].forEach(([id,label,cls])=>{const b=el("div","","procedure-map-branch "+cls);b.append(el("span",label,"procedure-branch-label"),nodeButton(getNode(id),"procedureMapObject","procedure-map-node"));branches.append(b);});
  lane.append(branches,el("span","↓","procedure-map-arrow"),nodeButton(getNode("outcome"),"procedureMapObject","procedure-map-node"));
  support.append(el("h4","Cross-cutting controls"),nodeButton(getNode("authority"),"procedureMapObject","procedure-map-support-node"),nodeButton(getNode("evidence"),"procedureMapObject","procedure-map-support-node"));
  host.append(lane,support);
}
function renderKnowledge() {
  const host=$("procedure-knowledge");host.replaceChildren();
  const groups=[
    ["Domain context and inputs","The model records the request, source, operating context and applicable policy as inputs to assessment.",["trigger","assess","decision"]],
    ["Method and know-how","The model describes classification, scope evaluation, preparation and human review. Detailed methodology and domain ontology are not yet typed as separate model objects.",["assess","decision","agent","human"]],
    ["Policies and authority","The authority control constrains the decision. An agent may evaluate a boundary but does not create its own authority.",["authority","decision"]],
    ["Actors and accountability","Agent and human activities are represented separately, with a human-review route when delegated scope is exceeded or uncertain.",["agent","human"]],
    ["Evidence and outcomes","Decision rationale, action or review result, and completion state are linked through evidence relationships.",["evidence","outcome"]]
  ];
  groups.forEach(([title,description,ids])=>{const card=el("section","","procedure-knowledge-card");card.append(el("h4",title),el("p",description));const links=el("div","","procedure-knowledge-links");ids.forEach(id=>{const b=el("button",getNode(id).label);b.type="button";b.addEventListener("click",()=>selectNode(id));links.append(b);});card.append(links);host.append(card);});
  const rel=$("procedure-relationships");rel.replaceChildren();
  state.model.relationships.forEach(edge=>{const b=el("button","","procedure-relationship");b.type="button";b.append(el("strong",getNode(edge.from).label),el("span",edge.label+" · "+edge.type,"procedure-relationship-type"),el("strong",getNode(edge.to).label));b.addEventListener("click",()=>selectNode(edge.to));rel.append(b);});
}
function setView(view,focus=false) {
  state.view=view;
  document.querySelectorAll("[data-procedure-view]").forEach(b=>{const active=b.dataset.procedureView===view;b.setAttribute("aria-selected",String(active));b.tabIndex=active?0:-1;});
  document.querySelectorAll("[data-procedure-panel]").forEach(p=>p.hidden=p.dataset.procedurePanel!==view);
  if(focus)$("procedure-tab-"+view).focus();
}
function bind() {
  document.querySelectorAll("[data-procedure-view]").forEach(b=>{b.addEventListener("click",()=>setView(b.dataset.procedureView));b.addEventListener("keydown",e=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;e.preventDefault();const views=["journey","map","knowledge"],i=views.indexOf(state.view),next=e.key==="Home"?0:e.key==="End"?2:(i+(e.key==="ArrowRight"?1:2))%3;setView(views[next],true);});});
  document.querySelectorAll("[data-procedure-path]").forEach(b=>b.addEventListener("click",()=>{state.path=b.dataset.procedurePath;state.index=0;renderJourney();}));
  $("procedure-journey-previous").addEventListener("click",()=>{state.index=Math.max(0,state.index-1);renderJourney();});
  $("procedure-journey-next").addEventListener("click",()=>{state.index=Math.min(state.model.paths[state.path].length-1,state.index+1);renderJourney();});
}
async function init() {
  try { const response=await fetch(MODEL_URL);if(!response.ok)throw new Error("Procedure model unavailable: "+response.status);state.model=await response.json();renderJourney();renderMap();renderKnowledge();bind();setView("journey");$("procedure-explorer-status").textContent="Illustrative model loaded · "+state.model.nodes.length+" objects · "+state.model.relationships.length+" relationships."; }
  catch(error){console.error("Procedure Explorer model unavailable",error);$("procedure-explorer-status").textContent="The procedure model could not be loaded. Consult the source repositories.";$("procedure-explorer-status").classList.add("is-error");}
}
init();
