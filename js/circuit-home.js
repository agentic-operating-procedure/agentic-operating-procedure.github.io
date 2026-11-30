// Home system map. A schematic front door onto this site and the Agentic-Operation organisation.
// Packages preview on hover and commit on click. Pins are the real pages and repositories.

const AO = "https://agentic-operation.github.io";
const AO_ORG = "https://github.com/Agentic-Operation";
const AOP_ORG = "https://github.com/agentic-operating-procedure";

const SHEET = { w: 1100, h: 640 };
const NODES = [
  {
    id: "cpu",
    ref: "U0",
    part: "AO-CPU",
    index: "00",
    title: "Agentic Operation",
    subtitle: "People + agents",
    domain: "cpu",
    kicker: "CENTRAL PROCESSING UNIT",
    heading: "One front door for the operating model and the procedure",
    copy: "Agentic Operations is how the enterprise organises human and agent work. Agentic Operating Procedure is how delegated work is specified, bounded, executed and evidenced. Select a package, then open a pin.",
    box: { x: 400, y: 230, w: 300, h: 156 },
    links: [
      ["Operating model", `${AO}/`],
      ["About the organisation", `${AO}/about/`],
      ["Agentic-Operation on GitHub", AO_ORG],
      ["AOP on GitHub", AOP_ORG],
    ],
  },
  {
    id: "model",
    ref: "U1",
    part: "ENT-MODEL",
    index: "01",
    title: "Operating model",
    subtitle: "Outcomes · adoption · roles",
    domain: "model",
    kicker: "DOMAIN 01 · OPERATING MODEL",
    heading: "Start from the work to be done",
    copy: "Enterprise outcomes, adoption stages and the role paths sit on this bus. The procedure does not invent a second operating model.",
    box: { x: 28, y: 18, w: 280, h: 132 },
    elbow: 168,
    links: [
      ["Adoption playbook", "adoption.html"],
      ["Evaluator path", `${AO}/personas/evaluators/`],
      ["Operating model site", `${AO}/`],
      ["Concepts", "concepts.html"],
    ],
  },
  {
    id: "principles",
    ref: "U2",
    part: "AOP-FND",
    index: "02",
    title: "Principles",
    subtitle: "Hierarchy · trust · authority",
    domain: "principles",
    kicker: "DOMAIN 02 · PRINCIPLES",
    heading: "The procedure governs the agent",
    copy: "Hierarchy, the eight dimensions and the trust architecture. Authority is checked outside the model context.",
    box: { x: 792, y: 18, w: 280, h: 148 },
    elbow: 184,
    links: [
      ["Concepts", "concepts.html"],
      ["Foundations repository", `${AOP_ORG}/aop-foundations`],
      ["Architecture repository", `${AOP_ORG}/aop-architecture`],
      ["Triad overview", `${AO}/specs/triad/`],
    ],
  },
  {
    id: "spec",
    ref: "U3",
    part: "AOP-SPEC",
    index: "03",
    title: "Specification",
    subtitle: "Clauses · schemas · identifiers",
    domain: "spec",
    kicker: "DOMAIN 03 · SPECIFICATION",
    heading: "Normative text stays in the specification",
    copy: "Clause families, schemas and the reference validator. This site explains them. It does not replace aop-spec.",
    box: { x: 16, y: 246, w: 250, h: 128 },
    links: [
      ["Specification", "specification.html"],
      ["aop-spec", `${AOP_ORG}/aop-spec`],
      ["Spec-443 · Define", `${AO}/specs/spec-443/`],
      ["Spec-444 · Onboard", `${AO}/specs/spec-444/`],
      ["Spec-445 · Source", `${AO}/specs/spec-445/`],
    ],
  },
  {
    id: "execute",
    ref: "U4",
    part: "AOP-RUN",
    index: "04",
    title: "Execute",
    subtitle: "Pipeline · guardrails · evidence",
    domain: "execute",
    kicker: "DOMAIN 04 · EXECUTION",
    heading: "Observe, model, compile, execute",
    copy: "The lifecycle and the browser tools that let you inspect it. Tools explore and validate. They do not execute production work or grant authority.",
    box: { x: 834, y: 236, w: 250, h: 156 },
    links: [
      ["Pipeline", "pipeline.html"],
      ["Guardrail Playground", "playground.html"],
      ["Pipeline Visualizer", "visualizer.html"],
      ["Exemplar Replay", "replay.html"],
      ["Runtime services", `${AO}/services/`],
    ],
  },
  {
    id: "assure",
    ref: "U5",
    part: "AOP-ASR",
    index: "05",
    title: "Assurance",
    subtitle: "Coverage · exemplar · limits",
    domain: "assure",
    kicker: "DOMAIN 05 · ASSURANCE",
    heading: "Claims have to be inspectable",
    copy: "Conformance coverage, the validator, the authority ladder, and the synthetic 5G exemplar with its stated limits.",
    box: { x: 28, y: 468, w: 320, h: 148 },
    elbow: 430,
    links: [
      ["Estate and coverage", "estate.html"],
      ["5G exemplar", "exemplar.html"],
      ["AOP Validator", "validator.html"],
      ["Decision-Rights Ladder", "ladder.html"],
    ],
  },
  {
    id: "sources",
    ref: "U6",
    part: "ECO-MEM",
    index: "06",
    title: "Sources",
    subtitle: "Repositories · governance · tools",
    domain: "sources",
    kicker: "DOMAIN 06 · SOURCES",
    heading: "Authority stays with the repositories",
    copy: "Governance records, both GitHub organisations, and the tools workbench. The website is a discovery surface.",
    box: { x: 560, y: 448, w: 512, h: 172 },
    elbow: 424,
    links: [
      ["Governance", "governance.html"],
      ["Tools workbench", "tools.html"],
      ["AOP organisation", AOP_ORG],
      ["Agentic-Operation organisation", AO_ORG],
      ["aop-governance", `${AOP_ORG}/aop-governance`],
      ["Documentation hub", `${AO}/docs-hub/`],
    ],
  },
];

const FILTERS = [
  ["all", "All"],
  ["model", "Model"],
  ["principles", "Principles"],
  ["spec", "Specification"],
  ["execute", "Execute"],
  ["assure", "Assurance"],
  ["sources", "Sources"],
];

const byId = Object.fromEntries(NODES.map((node) => [node.id, node]));
let selected = "model";
let preview = null;
let filter = "all";
let scale = 1;

function visible(id) {
  return id === "cpu" || filter === "all" || byId[id].domain === filter;
}
function shown() {
  return byId[preview && visible(preview) ? preview : selected];
}
function route(node) {
  const box = node.box;
  const cpu = byId.cpu.box;
  if (node.elbow) {
    const from = { x: node.box.x < cpu.x ? cpu.x + 90 : cpu.x + cpu.w - 90, y: node.box.y < cpu.y ? cpu.y : cpu.y + cpu.h };
    const to = { x: box.x + box.w / 2, y: node.box.y < cpu.y ? box.y + box.h : box.y };
    return `M ${from.x} ${from.y} V ${node.elbow} H ${to.x} V ${to.y}`;
  }
  const from = { x: node.box.x < cpu.x ? cpu.x : cpu.x + cpu.w, y: cpu.y + cpu.h / 2 };
  const to = { x: node.box.x < cpu.x ? box.x + box.w : box.x, y: box.y + box.h / 2 };
  return `M ${from.x} ${from.y} H ${to.x}`;
}

function mount(root) {
  root.innerHTML = `
    <div class="circuit-bar">
      <div class="circuit-filters" role="group" aria-label="Filter the system map"></div>
      <p class="circuit-note">Hover to preview. Select a package, then open a pin. Arrow keys move. Enter selects.</p>
    </div>
    <div class="circuit-layout">
      <div class="circuit-viewport" id="circuit-viewport" tabindex="0">
        <div class="circuit-stage" id="circuit-stage"></div>
      </div>
      <aside class="circuit-detail" id="circuit-detail" aria-live="polite"></aside>
    </div>
    <div class="circuit-stack" id="circuit-stack"></div>`;
  const filters = root.querySelector(".circuit-filters");
  for (const [id, label] of FILTERS) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.dataset.filter = id;
    button.addEventListener("click", () => {
      filter = id;
      preview = null;
      if (!visible(selected)) selected = NODES.find((node) => node.id !== "cpu" && visible(node.id))?.id || selected;
      draw();
    });
    filters.append(button);
  }
  const viewport = root.querySelector("#circuit-viewport");
  viewport.addEventListener("keydown", (event) => {
    const order = NODES.filter((node) => visible(node.id));
    const index = order.findIndex((node) => node.id === (preview || selected));
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const next = order[(index + delta + order.length) % order.length];
    preview = next.id;
    draw();
  });
  window.addEventListener("resize", fit);
  draw();
}

function fit() {
  const viewport = document.getElementById("circuit-viewport");
  if (!viewport) return;
  const next = Math.min(1, Math.max(0.55, (viewport.clientWidth - 8) / SHEET.w));
  if (Math.abs(next - scale) > 0.01) {
    scale = next;
    draw();
  }
}

function draw() {
  const stage = document.getElementById("circuit-stage");
  const detail = document.getElementById("circuit-detail");
  const stack = document.getElementById("circuit-stack");
  if (!stage) return;
  stage.style.width = `${SHEET.w}px`;
  stage.style.height = `${SHEET.h}px`;
  stage.style.transform = `scale(${scale})`;
  const viewport = document.getElementById("circuit-viewport");
  viewport.style.height = `${Math.round(SHEET.h * scale)}px`;
  document.querySelectorAll(".circuit-filters button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  });
  const paths = NODES.filter((node) => node.id !== "cpu").map((node) => {
    const hot = (preview || selected) === node.id && visible(node.id);
    const dim = !visible(node.id);
    const d = route(node);
    const pulse = dim ? "" : `<circle class="circuit-pulse" r="2.4"><animateMotion dur="2.8s" repeatCount="indefinite" path="${d}"></animateMotion></circle>`;
    return `<path class="circuit-trace${hot ? " is-hot" : ""}${dim ? " is-dim" : ""}" d="${d}"></path>${pulse}`;
  }).join("");
  const pkgs = NODES.map((node) => {
    const hot = (preview || selected) === node.id;
    const pins = node.links.slice(0, 4).map((link, index) => `<span>P${index + 1} ${link[0]}</span>`).join("");
    return `<button type="button" class="circuit-pkg${node.id === "cpu" ? " is-cpu" : ""}${hot ? " is-hot" : ""}${visible(node.id) ? "" : " is-dim"}" data-id="${node.id}" style="left:${node.box.x}px;top:${node.box.y}px;width:${node.box.w}px;height:${node.box.h}px" aria-pressed="${selected === node.id}">
      <span class="circuit-meta"><span>${node.ref}</span><span>${node.part}</span><span>${node.index}</span></span>
      <strong>${node.title}</strong><small>${node.subtitle}</small><span class="circuit-pins">${pins}</span></button>`;
  }).join("");
  stage.innerHTML = `<svg class="circuit-svg" viewBox="0 0 ${SHEET.w} ${SHEET.h}" aria-hidden="true">${paths}</svg>${pkgs}`;
  stage.querySelectorAll(".circuit-pkg").forEach((button) => {
    const id = button.dataset.id;
    button.addEventListener("mouseenter", () => { preview = id; paint(); });
    button.addEventListener("mouseleave", () => { preview = null; paint(); });
    button.addEventListener("focus", () => { preview = id; paint(); });
    button.addEventListener("blur", () => { preview = null; paint(); });
    button.addEventListener("click", () => { selected = id; preview = null; draw(); });
  });
  const node = shown();
  detail.innerHTML = `<p class="circuit-kicker">${node.kicker}</p><h2>${node.heading}</h2><p>${node.copy}</p>` +
    node.links.map(([label, href]) => `<a href="${href}">${label}</a>`).join("");
  stack.innerHTML = NODES.filter((item) => visible(item.id)).map((item) => `
    <article class="card circuit-card">
      <button type="button" data-id="${item.id}" aria-expanded="${selected === item.id}"><span>${item.ref}</span><strong>${item.title}</strong><small>${item.subtitle}</small></button>
      ${selected === item.id ? `<div>${item.links.map(([label, href]) => `<a href="${href}">${label}</a>`).join("")}</div>` : ""}
    </article>`).join("");
  stack.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => { selected = button.dataset.id; preview = null; draw(); });
  });
}

function paint() {
  const node = shown();
  const detail = document.getElementById("circuit-detail");
  if (!detail) return;
  detail.querySelector(".circuit-kicker").textContent = node.kicker;
  detail.querySelector("h2").textContent = node.heading;
  detail.querySelector("p").textContent = node.copy;
  detail.querySelectorAll("a").forEach((anchor) => anchor.remove());
  for (const [label, href] of node.links) {
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.textContent = label;
    detail.append(anchor);
  }
  document.querySelectorAll(".circuit-pkg").forEach((button) => {
    button.classList.toggle("is-hot", button.dataset.id === (preview || selected));
  });
}

const host = document.querySelector("[data-circuit-home]");
if (host) mount(host);
