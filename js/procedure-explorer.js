const MODEL_URL = "../data/ran-anomaly-management.json";
const $ = id => document.getElementById(id);
const state = { model:null, selected:"trigger", view:"journey", path:"restart-eligible", index:0 };
const labels = {trigger:"Start condition",step:"Procedure activity",decision:"Decision gate",authority:"Authority control",agent:"Agent / skill activity",human:"Human authority",evidence:"Evidence record",outcome:"Completion state",profile:"Observed anomaly profile"};
const getNode = id => state.model.nodes.find(n=>n.id===id);
const el = (tag,value,cls) => {const n=document.createElement(tag);if(value!==undefined)n.textContent=value;if(cls)n.className=cls;return n;};
function selectNode(id){
 const n=getNode(id);if(!n)return;
 const matchingPath=state.model.paths[state.path].includes(id)?state.path:Object.keys(state.model.paths).find(name=>state.model.paths[name].includes(id));
 if(matchingPath&&matchingPath!==state.path){state.path=matchingPath;state.index=state.model.paths[matchingPath].indexOf(id);renderJourney();return;}
 if(matchingPath)state.index=state.model.paths[matchingPath].indexOf(id);
 state.selected=id;
 const fields={type:labels[n.type]||n.short,title:n.label,summary:n.summary,actor:n.actor,inputs:n.inputs,control:n.control,output:n.output,relationships:n.relationships,source:n.sourceNote};
 Object.entries(fields).forEach(([key,value])=>{const target=$("procedure-inspector-"+key);if(target)target.textContent=value||"Not specified in this model.";});
 document.querySelectorAll("[data-procedure-journey-object],[data-procedure-map-object],[data-procedure-knowledge-object],[data-procedure-relationship-object]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.procedureJourneyObject===id||b.dataset.procedureMapObject===id||b.dataset.procedureKnowledgeObject===id||b.dataset.procedureRelationshipObject===id)));
 document.querySelectorAll("[data-procedure-journey-object]").forEach(b=>{const current=b.dataset.procedureJourneyObject===id;b.classList.toggle("is-current",current);b.setAttribute("aria-current",current?"step":"false");});
 const ids=state.model.paths[state.path];
 $("procedure-journey-count").textContent="Step "+(state.index+1)+" of "+ids.length;
 $("procedure-journey-progress").style.width=((state.index+1)/ids.length*100)+"%";
 $("procedure-journey-previous").disabled=state.index===0;$("procedure-journey-next").disabled=state.index===ids.length-1;
 $("procedure-journey-next").textContent=state.index===ids.length-1?"Path complete":"Next step";
 document.querySelectorAll("[data-procedure-path]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.procedurePath===state.path)));
 $("procedure-explorer-status").textContent="Selected "+n.label+". Details shown in the procedure inspector.";
}
function nodeButton(n,attr,cls){
 const b=el("button","",cls);b.type="button";b.dataset[attr]=n.id;b.setAttribute("aria-pressed",String(n.id===state.selected));
 b.append(el("span",labels[n.type]||n.short,"procedure-node-type"),el("strong",n.label),el("span",n.summary,"procedure-node-summary"));
 b.addEventListener("click",()=>selectNode(n.id));return b;
}
function renderPathChoices(){
 const host=document.querySelector(".procedure-path-switch");host.replaceChildren();
 Object.entries(state.model.paths).forEach(([key])=>{const b=el("button",state.model.pathLabels[key]||key);b.type="button";b.dataset.procedurePath=key;b.setAttribute("aria-pressed",String(key===state.path));b.addEventListener("click",()=>{state.path=key;state.index=0;renderJourney();});host.append(b);});
}
function renderJourney(){
 const ids=state.model.paths[state.path],host=$("procedure-journey-steps");host.replaceChildren();
 ids.forEach((id,i)=>{const b=nodeButton(getNode(id),"procedureJourneyObject","procedure-journey-step");b.classList.toggle("is-current",i===state.index);b.setAttribute("aria-current",i===state.index?"step":"false");b.prepend(el("span",String(i+1).padStart(2,"0"),"procedure-step-number"));b.addEventListener("click",()=>{state.index=i;renderJourney();selectNode(id);});host.append(b);if(i<ids.length-1)host.append(el("span","↓","procedure-journey-connector"));});
 $("procedure-journey-count").textContent="Step "+(state.index+1)+" of "+ids.length;
 $("procedure-journey-progress").style.width=((state.index+1)/ids.length*100)+"%";
 $("procedure-journey-previous").disabled=state.index===0;$("procedure-journey-next").disabled=state.index===ids.length-1;
 $("procedure-journey-next").textContent=state.index===ids.length-1?"Path complete":"Next step";
 document.querySelectorAll("[data-procedure-path]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.procedurePath===state.path)));
 selectNode(ids[state.index]);
}
function renderMap(){
 const host=$("procedure-map"),lane=el("div","","procedure-map-primary"),support=el("aside","","procedure-map-supporting");host.replaceChildren();
 ["trigger","assess","decision"].forEach((id,i)=>{lane.append(nodeButton(getNode(id),"procedureMapObject","procedure-map-node"));if(i<2)lane.append(el("span","↓","procedure-map-arrow"));});
 const branches=el("div","","procedure-map-branches");
 Object.keys(state.model.paths).forEach(key=>{
  const path=state.model.paths[key],profile=path.map(getNode).find(n=>n.type==="profile"),handoff=path.map(getNode).find(n=>n.id==="handoff"),human=path.map(getNode).find(n=>n.type==="human"),branch=el("section","","procedure-map-branch");
  branch.append(el("span",state.model.pathLabels[key]||key,"procedure-branch-label"));
  if(profile)branch.append(nodeButton(profile,"procedureMapObject","procedure-map-node"));
  if(handoff)branch.append(nodeButton(handoff,"procedureMapObject","procedure-map-node"));
  if(human)branch.append(el("span",key==="persistent"?"Human decision follows governed handoff":"Human approval required","procedure-branch-label"));
  branches.append(branch);
 });
 lane.append(branches,el("span","↓","procedure-map-arrow"),nodeButton(getNode("outcome"),"procedureMapObject","procedure-map-node"));
 support.append(el("h4","Cross-cutting controls"),nodeButton(getNode("authority"),"procedureMapObject","procedure-map-support-node"),nodeButton(getNode("skills"),"procedureMapObject","procedure-map-support-node"),nodeButton(getNode("human"),"procedureMapObject","procedure-map-support-node"),nodeButton(getNode("evidence"),"procedureMapObject","procedure-map-support-node"));
 host.append(lane,support);
}
function renderKnowledge(){
 const host=$("procedure-knowledge");host.replaceChildren();
 state.model.knowledge.forEach(group=>{const card=el("section","","procedure-knowledge-card");card.append(el("h4",group.title),el("p",group.description));const links=el("div","","procedure-knowledge-links");group.nodes.forEach(id=>{const n=getNode(id);if(!n)return;const b=el("button",n.label);b.type="button";b.dataset.procedureKnowledgeObject=id;b.addEventListener("click",()=>selectNode(id));links.append(b);});card.append(links);host.append(card);});
 const rel=$("procedure-relationships");rel.replaceChildren();
 state.model.relationships.forEach(edge=>{const b=el("button","","procedure-relationship");b.type="button";b.dataset.procedureRelationshipObject=edge.to;b.append(el("strong",getNode(edge.from).label),el("span",edge.label+" · "+edge.type,"procedure-relationship-type"),el("strong",getNode(edge.to).label));b.addEventListener("click",()=>selectNode(edge.to));rel.append(b);});
}
function setView(view,focus=false){
 state.view=view;document.querySelectorAll("[data-procedure-view]").forEach(b=>{const active=b.dataset.procedureView===view;b.setAttribute("aria-selected",String(active));b.tabIndex=active?0:-1;});
 document.querySelectorAll("[data-procedure-panel]").forEach(p=>p.hidden=p.dataset.procedurePanel!==view);if(focus)$("procedure-tab-"+view).focus();
}
function bind(){
 document.querySelectorAll("[data-procedure-view]").forEach(b=>{b.addEventListener("click",()=>setView(b.dataset.procedureView));b.addEventListener("keydown",e=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;e.preventDefault();const views=["journey","map","knowledge"],i=views.indexOf(state.view),next=e.key==="Home"?0:e.key==="End"?2:(i+(e.key==="ArrowRight"?1:2))%3;setView(views[next],true);});});
 $("procedure-journey-previous").addEventListener("click",()=>{state.index=Math.max(0,state.index-1);renderJourney();});
 $("procedure-journey-next").addEventListener("click",()=>{state.index=Math.min(state.model.paths[state.path].length-1,state.index+1);renderJourney();});
}
async function init(){
 try{
  const response=await fetch(MODEL_URL);if(!response.ok)throw new Error("Procedure model unavailable: "+response.status);state.model=await response.json();
  const c=state.model.context,e=state.model.evaluation;
  document.querySelector("[data-procedure-context='procedure']").textContent=c.procedure;
  document.querySelector("[data-procedure-context='model']").textContent=c.model;
  document.querySelector("[data-procedure-context='authority']").textContent=c.authority;
  document.querySelector("[data-procedure-context='source']").textContent=c.source;
  document.querySelector(".procedure-canvas-heading .home-kicker").textContent="Worked procedure · 5G radio access network";
  document.querySelector(".procedure-canvas-heading h2").textContent="Explore the RAN anomaly-management procedure.";
  document.querySelector(".procedure-canvas-heading p").textContent="Follow five observed anomaly profiles, inspect the action and approval paths, and examine the domain knowledge, authority and evidence that govern each response.";
  document.querySelector(".procedure-model-status").textContent="WORKED EXAMPLE · SYNTHETIC CORPUS · NON-RUNTIME";
  document.querySelector("#procedure-panel-journey .procedure-view-heading h3").textContent="Follow an observed anomaly profile";
  document.querySelector("#procedure-panel-journey .procedure-view-heading p").textContent="Choose one of the five profiles and step through its governed response.";
  document.querySelector("#procedure-panel-map .procedure-view-heading h3").textContent="Compare the five profile branches";
  document.querySelector("#procedure-panel-map .procedure-view-heading p").textContent="Select a profile or cross-cutting control to inspect its role, decision constraints and evidence.";
  document.querySelector("#procedure-panel-knowledge .procedure-view-heading h3").textContent="Inspect the knowledge and governance model";
  document.querySelector("#procedure-panel-knowledge .procedure-view-heading p").textContent="The procedure binds context semantics, observed variants, reusable skills, authority and evidence.";
  document.querySelector(".procedure-boundary").innerHTML="<strong>Evidence boundary.</strong> Steward-run reference example using 45 deterministic synthetic cases. It demonstrates rule fidelity and mechanism correctness, not live-network performance, independent adoption or operational improvement. See the <a href='"+state.model.source.walkthrough+"' target='_blank' rel='noopener noreferrer'>worked walkthrough</a> and <a href='"+state.model.source.repository+"' target='_blank' rel='noopener noreferrer'>example repository</a>.";
  renderPathChoices();renderJourney();renderMap();renderKnowledge();bind();setView("journey");
  $("procedure-explorer-status").textContent="5G RAN example loaded · "+state.model.nodes.length+" model objects · "+state.model.relationships.length+" typed relationships · "+e.cases+" synthetic cases.";
 }catch(error){console.error("Procedure Explorer model unavailable",error);$("procedure-explorer-status").textContent="The worked procedure model could not be loaded. Consult the source repositories.";$("procedure-explorer-status").classList.add("is-error");}
}
init();
