// Home system map. A schematic front door onto this site and the Agentic-Operation organisation.
// Packages preview on hover and commit on click. Pins are the real pages and repositories.

const AOP_ORG = "https://github.com/agentic-operating-procedure";

const SHEET = { w: 1100, h: 640 };
const NODES = [
  {
    id: "cpu", ref: "AOP", part: "PUBLIC-INTERFACE", index: "00",
    title: "Agentic Operating Procedure", subtitle: "Organisation · specifications · tools",
    domain: "cpu", kicker: "AOP ORGANISATION · PUBLIC INTERFACE",
    heading: "One interface to the Agentic Operating Procedure organisation",
    copy: "This website explains and connects the organisation's work. The repositories retain authority for concepts, normative requirements, architecture, implementation, assurance, adoption and governance.",
    box: { x: 400, y: 230, w: 300, h: 156 },
    links: [
      ["AOP GitHub organisation", AOP_ORG],
      ["Repository directory", "estate.html"],
      ["Normative specification", `${AOP_ORG}/aop-spec`],
      ["Governance records", `${AOP_ORG}/aop-governance`],
    ],
  },
  {
    id: "model", ref: "D1", part: "FOUNDATIONS", index: "01",
    title: "Understand", subtitle: "Concepts · positioning · landscape",
    domain: "model", kicker: "DOMAIN 01 · UNDERSTAND",
    heading: "Establish the concepts and the landscape",
    copy: "Foundations owns the core concepts, hierarchy and glossary. Landscape positions AOP against prior art and relevant standards. This site provides an accessible introduction and navigation.",
    box: { x: 28, y: 18, w: 280, h: 132 }, elbow: 168,
    links: [
      ["Foundations repository", `${AOP_ORG}/aop-foundations`],
      ["Landscape repository", `${AOP_ORG}/aop-landscape`],
      ["Concepts guide", "concepts.html"],
      ["Organisation profile", `${AOP_ORG}/.github`],
    ],
  },
  {
    id: "principles", ref: "D2", part: "NORMATIVE", index: "02",
    title: "Specify and design", subtitle: "Normative contract · architecture",
    domain: "principles", kicker: "DOMAIN 02 · SPECIFY AND DESIGN",
    heading: "Separate normative requirements from architecture",
    copy: "The specification defines the normative AOP contract. Architecture describes layers, trust boundaries, pipeline and deployment topologies. The architecture informs implementation but does not replace the specification.",
    box: { x: 792, y: 18, w: 280, h: 148 }, elbow: 184,
    links: [
      ["Normative specification", `${AOP_ORG}/aop-spec`],
      ["Reference architecture", `${AOP_ORG}/aop-architecture`],
      ["Specification guide", "specification.html"],
      ["Architecture and pipeline", "pipeline.html"],
    ],
  },
  {
    id: "spec", ref: "D3", part: "ENGINEERING", index: "03",
    title: "Engineer", subtitle: "Context · toolkit · runtime",
    domain: "spec", kicker: "DOMAIN 03 · ENGINEER",
    heading: "Ground, compile and execute through distinct components",
    copy: "The Context Graph grounds work in operational context. The Toolkit supports parsing, mining, extraction and compilation. The Reference Harness provides a governed runtime loop. These components have distinct responsibilities.",
    box: { x: 16, y: 246, w: 250, h: 128 },
    links: [
      ["Context Graph", `${AOP_ORG}/aop-context-graph`],
      ["Toolkit", `${AOP_ORG}/aop-toolkit`],
      ["Reference Harness", `${AOP_ORG}/aop-reference-harness`],
      ["Tools workbench", "tools.html"],
      ["Guardrail playground", "playground.html"],
    ],
  },
  {
    id: "execute", ref: "D4", part: "ASSURANCE", index: "04",
    title: "Assure and publish", subtitle: "Conformance · evaluation · registry",
    domain: "execute", kicker: "DOMAIN 04 · ASSURE AND PUBLISH",
    heading: "Conformance, evaluation and publication are not interchangeable",
    copy: "Conformance tests declared profiles. Evaluation examines decision quality and outcomes against baselines. Registry publication resolves immutable artefacts and verifies provenance. Each answers a different assurance question.",
    box: { x: 834, y: 236, w: 250, h: 156 },
    links: [
      ["Conformance", `${AOP_ORG}/aop-conformance`],
      ["Evaluation", `${AOP_ORG}/aop-evaluation`],
      ["Registry", `${AOP_ORG}/aop-registry`],
      ["Repository estate", "estate.html"],
      ["AOP Validator", "validator.html"],
    ],
  },
  {
    id: "assure", ref: "D5", part: "ADOPTION", index: "05",
    title: "Adopt and learn", subtitle: "Playbook · worked examples",
    domain: "assure", kicker: "DOMAIN 05 · ADOPT AND LEARN",
    heading: "Move from procedural engineering to organisational adoption",
    copy: "The Adoption repository owns the staged playbook, maturity model and scenarios. Examples provide reproducible demonstrations. A worked example is not evidence of independent adoption or production effectiveness.",
    box: { x: 28, y: 468, w: 320, h: 148 }, elbow: 430,
    links: [
      ["Adoption repository", `${AOP_ORG}/aop-adoption`],
      ["Examples repository", `${AOP_ORG}/aop-examples`],
      ["Adoption playbook", "adoption.html"],
      ["5G worked exemplar", "exemplar.html"],
    ],
  },
  {
    id: "sources", ref: "D6", part: "GOVERNANCE", index: "06",
    title: "Govern", subtitle: "Decisions · change control · contribution",
    domain: "sources", kicker: "DOMAIN 06 · GOVERN",
    heading: "Keep authority and change control explicit",
    copy: "AOP Governance owns programme-level decisions, change requests and findings. The organisation profile provides contribution and community guidance. Repository-local controls remain with each repository.",
    box: { x: 560, y: 448, w: 512, h: 172 }, elbow: 424,
    links: [
      ["Governance repository", `${AOP_ORG}/aop-governance`],
      ["Organisation profile and contribution", `${AOP_ORG}/.github`],
      ["Governance guide", "governance.html"],
      ["AOP GitHub organisation", AOP_ORG],
    ],
  },
];
const FILTERS = [
  ["all", "All domains"],
  ["model", "Understand"],
  ["principles", "Specify and design"],
  ["spec", "Engineer"],
  ["execute", "Assure and publish"],
  ["assure", "Adopt and learn"],
  ["sources", "Govern"],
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
