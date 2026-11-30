import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

const AO = "https://agentic-operation.github.io";
const AO_ORG = "https://github.com/Agentic-Operation";
const AOP_ORG = "https://github.com/agentic-operating-procedure";
const RING = ["model", "principles", "execute", "sources", "assure", "spec"];
const NODES = [
  { id: "cpu", ref: "U0", part: "AO-CPU", title: "Agentic Operation", subtitle: "People + agents", kicker: "Central processing unit", heading: "One operation, two authorities", copy: "Agentic Operations organises human and agent work. Agentic Operating Procedure specifies, bounds and evidences delegated execution. Neither site outranks the repositories behind it.", links: [
    ["Operating model", `${AO}/`, true],
    ["About the organisation", `${AO}/about/`, true],
    ["Agentic-Operation on GitHub", AO_ORG, true],
    ["AOP on GitHub", AOP_ORG, true],
  ]},
  { id: "model", ref: "U1", part: "ENT-MODEL", title: "Operating model", subtitle: "Outcomes · adoption", kicker: "Adjacent circuit", heading: "Start from the work to be done", copy: "Enterprise outcomes, adoption stages and the role paths. The procedure does not invent a second operating model.", links: [
    ["Adoption playbook", "adoption.html", false],
    ["Evaluator path", `${AO}/personas/evaluators/`, true],
    ["Operating model site", `${AO}/`, true],
  ]},
  { id: "principles", ref: "U2", part: "AOP-FND", title: "Principles", subtitle: "Hierarchy · trust", kicker: "Adjacent circuit", heading: "The procedure governs the agent", copy: "Hierarchy, the eight dimensions and the trust architecture. Authority is checked outside the model context.", links: [
    ["Concepts", "concepts.html", false],
    ["Foundations", `${AOP_ORG}/aop-foundations`, true],
    ["Architecture", `${AOP_ORG}/aop-architecture`, true],
    ["Triad overview", `${AO}/specs/triad/`, true],
  ]},
  { id: "spec", ref: "U3", part: "AOP-SPEC", title: "Specification", subtitle: "Clauses · schemas", kicker: "Adjacent circuit", heading: "Normative text stays in the specification", copy: "Clause families, schemas and the reference validator. This surface explains them. It does not replace aop-spec.", links: [
    ["AOP specification", "specification.html", false],
    ["aop-spec", `${AOP_ORG}/aop-spec`, true],
    ["Spec-443 · Define", `${AO}/specs/spec-443/`, true],
    ["Spec-444 · Onboard", `${AO}/specs/spec-444/`, true],
    ["Spec-445 · Source", `${AO}/specs/spec-445/`, true],
  ]},
  { id: "execute", ref: "U4", part: "AOP-RUN", title: "Execute", subtitle: "Pipeline · guardrails", kicker: "Adjacent circuit", heading: "Observe, model, compile, execute", copy: "The lifecycle and the browser tools that let you inspect it. Tools explore and validate. They do not execute production work or grant authority.", links: [
    ["Pipeline", "pipeline.html", false],
    ["Guardrail Playground", "playground.html", false],
    ["Pipeline Visualizer", "visualizer.html", false],
    ["Exemplar Replay", "replay.html", false],
    ["Runtime services", `${AO}/services/`, true],
  ]},
  { id: "assure", ref: "U5", part: "AOP-ASR", title: "Assurance", subtitle: "Coverage · limits", kicker: "Adjacent circuit", heading: "Claims have to be inspectable", copy: "Conformance coverage, the validator, the authority ladder, and the synthetic 5G exemplar with its stated limits.", links: [
    ["Estate and coverage", "estate.html", false],
    ["5G exemplar", "exemplar.html", false],
    ["AOP Validator", "validator.html", false],
    ["Decision-rights ladder", "ladder.html", false],
  ]},
  { id: "sources", ref: "U6", part: "ECO-MEM", title: "Sources", subtitle: "Repos · governance", kicker: "Adjacent circuit", heading: "Authority stays with the repositories", copy: "Governance records, both GitHub organisations, and the tools workbench. The website is a discovery surface.", links: [
    ["Governance", "governance.html", false],
    ["Tools workbench", "tools.html", false],
    ["Documentation hub", `${AO}/docs-hub/`, true],
    ["AOP organisation", AOP_ORG, true],
    ["Agentic-Operation organisation", AO_ORG, true],
  ]},
];
const byId = Object.fromEntries(NODES.map((node) => [node.id, node]));
const PAGE_NODE = {
  "index.html": "cpu", "adoption.html": "model", "concepts.html": "principles", "specification.html": "spec",
  "pipeline.html": "execute", "playground.html": "execute", "visualizer.html": "execute", "replay.html": "execute",
  "exemplar.html": "assure", "estate.html": "assure", "validator.html": "assure", "ladder.html": "assure",
  "governance.html": "sources", "tools.html": "sources",
};

function pin(box, toward) {
  const dx = toward.x - box.x;
  const dy = toward.y - box.y;
  const s = Math.min(box.w / 2 / Math.max(Math.abs(dx), 1e-6), box.h / 2 / Math.max(Math.abs(dy), 1e-6));
  return { x: box.x + dx * s, y: box.y + dy * s };
}
function elbow(a, b, bias) {
  const h = { x: b.x, y: a.y };
  const v = { x: a.x, y: b.y };
  const mid = (h.x - bias.x) ** 2 + (h.y - bias.y) ** 2 > (v.x - bias.x) ** 2 + (v.y - bias.y) ** 2 ? h : v;
  return [a, mid, b];
}
function layout(width, height) {
  const portrait = height > width;
  const cpu = { x: 0, y: 0, w: portrait ? 1.62 : 2.75, h: portrait ? 1.02 : 1.42 };
  const iw = portrait ? 1.16 : 2.08;
  const ih = portrait ? 0.78 : 1.12;
  const rx = portrait ? 1.78 : 4.35;
  const ry = portrait ? 3.45 : 2.7;
  const boxes = { cpu };
  RING.forEach((id, index) => {
    const angle = Math.PI / 2 - (index * Math.PI * 2) / RING.length;
    boxes[id] = { x: Math.cos(angle) * rx, y: Math.sin(angle) * ry, w: iw, h: ih };
  });
  const traces = [];
  for (const id of RING) traces.push({ id: `spoke-${id}`, ends: ["cpu", id], pts: elbow(pin(boxes[id], cpu), pin(cpu, boxes[id]), { x: 0, y: 0 }) });
  for (let index = 0; index < RING.length; index += 1) {
    const a = RING[index];
    const b = RING[(index + 1) % RING.length];
    const mid = { x: (boxes[a].x + boxes[b].x) / 2, y: (boxes[a].y + boxes[b].y) / 2 };
    traces.push({ id: `ring-${a}`, ends: [a, b], pts: elbow(pin(boxes[a], { x: boxes[a].x * 2.2, y: boxes[a].y * 2.2 }), pin(boxes[b], { x: boxes[b].x * 2.2, y: boxes[b].y * 2.2 }), mid) });
  }
  return { boxes, traces };
}
function ribbon(pts, width) {
  const positions = [];
  for (let i = 0; i < pts.length - 1; i += 1) {
    const a = pts[i]; const b = pts[i + 1];
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const nx = (-(b.y - a.y) / len) * width;
    const ny = ((b.x - a.x) / len) * width;
    positions.push(a.x + nx, a.y + ny, 0, a.x - nx, a.y - ny, 0, b.x + nx, b.y + ny, 0, a.x - nx, a.y - ny, 0, b.x - nx, b.y - ny, 0, b.x + nx, b.y + ny, 0);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return geo;
}
function measure(pts) {
  const seg = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const d = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
    seg.push(d); total += d;
  }
  return { seg, total };
}
function pointAt(pts, seg, total, t) {
  let dist = ((t % 1) + 1) % 1 * total;
  for (let i = 0; i < seg.length; i += 1) {
    if (dist <= seg[i] || i === seg.length - 1) {
      const u = seg[i] ? dist / seg[i] : 0;
      return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * u, y: pts[i].y + (pts[i + 1].y - pts[i].y) * u, angle: Math.atan2(pts[i + 1].y - pts[i].y, pts[i + 1].x - pts[i].x) };
    }
    dist -= seg[i];
  }
  return { x: 0, y: 0, angle: 0 };
}

const host = document.querySelector("[data-board]");
if (host) {
  document.documentElement.classList.add("is-board");
  let active = "cpu";
  let sheet = null;
  const dialog = document.createElement("dialog");
  dialog.className = "board-modal";
  host.append(dialog);
  const chips = {};
  for (const node of NODES) {
    const el = document.createElement(node.id === "model" ? "a" : "button");
    el.className = `board-chip${node.id === "cpu" ? " is-cpu" : ""}`;
    if (node.id === "model") {
      el.href = "#operating-model";
      el.dataset.tooltip = "Explore adoption stages and transformation pathways";
      const description = document.createElement("span");
      description.id = "tooltip-description-1";
      description.className = "a11y-tooltip-description";
      description.textContent = el.dataset.tooltip;
      el.setAttribute("aria-describedby", "tooltip-description-1");
      el.append(description);
    } else el.type = "button";
    el.innerHTML += `<span>${node.ref}</span><strong>${node.title}</strong><small>${node.subtitle}</small>`;
    el.addEventListener("mouseenter", () => { active = node.id; mark(); });
    el.addEventListener("focus", () => { active = node.id; mark(); });
    el.addEventListener("click", (event) => { event.preventDefault(); openNode(node.id); });
    host.append(el);
    chips[node.id] = el;
  }

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  host.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 20);
  camera.position.z = 8;
  const grid = new THREE.Group();
  const traces = new THREE.Group();
  const zaps = new THREE.Group();
  scene.add(grid, traces, zaps);
  const zapMat = new THREE.MeshBasicMaterial({ color: 0xf7ffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  let built = layout(innerWidth, innerHeight);
  let meshes = [];
  let pulses = [];

  function rebuild() {
    traces.clear(); zaps.clear(); grid.clear();
    meshes = []; pulses = [];
    const w = host.clientWidth || innerWidth;
    const h = host.clientHeight || innerHeight;
    built = layout(w, h);
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const box of Object.values(built.boxes)) {
      minX = Math.min(minX, box.x - box.w / 2); maxX = Math.max(maxX, box.x + box.w / 2);
      minY = Math.min(minY, box.y - box.h / 2); maxY = Math.max(maxY, box.y + box.h / 2);
    }
    const top = 96; const bottom = 28;
    const frustumH = ((maxY - minY) * h) / Math.max(h - top - bottom, 1) * 1.08;
    const frustumW = frustumH * (w / Math.max(h, 1));
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2 + ((bottom - top) / 2) * (frustumH / h);
    camera.left = cx - frustumW / 2; camera.right = cx + frustumW / 2;
    camera.top = cy + frustumH / 2; camera.bottom = cy - frustumH / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    const gridPts = []; const step = 0.45;
    for (let x = Math.floor(camera.left); x < camera.right; x += step) gridPts.push(x, camera.bottom, -0.2, x, camera.top, -0.2);
    for (let y = Math.floor(camera.bottom); y < camera.top; y += step) gridPts.push(camera.left, y, -0.2, camera.right, y, -0.2);
    const gridGeo = new THREE.BufferGeometry();
    gridGeo.setAttribute("position", new THREE.Float32BufferAttribute(gridPts, 3));
    grid.add(new THREE.LineSegments(gridGeo, new THREE.LineBasicMaterial({ color: 0x14303a, transparent: true, opacity: 0.55 })));
    for (const trace of built.traces) {
      const mesh = new THREE.Mesh(ribbon(trace.pts, 0.035), new THREE.MeshBasicMaterial({ color: 0x1a6570, transparent: true, opacity: 0.55 }));
      traces.add(mesh);
      meshes.push({ mesh, ends: trace.ends });
      const { seg, total } = measure(trace.pts);
      for (const offset of [0, 0.5]) {
        const heads = [];
        for (let n = 0; n < 6; n += 1) {
          const mat = zapMat.clone(); mat.opacity = n === 0 ? 1 : 0.45 - n * 0.06;
          const head = new THREE.Mesh(new THREE.PlaneGeometry(n === 0 ? 0.42 : 0.2, n === 0 ? 0.055 : 0.032), mat);
          zaps.add(head); heads.push(head);
        }
        pulses.push({ pts: trace.pts, seg, total, t: offset, speed: 0.18, heads });
      }
    }
    place();
  }
  function place() {
    const w = host.clientWidth || innerWidth;
    const h = host.clientHeight || innerHeight;
    for (const node of NODES) {
      const box = built.boxes[node.id];
      const center = new THREE.Vector3(box.x, box.y, 0).project(camera);
      const edge = new THREE.Vector3(box.x + box.w / 2, box.y, 0).project(camera);
      const top = new THREE.Vector3(box.x, box.y + box.h / 2, 0).project(camera);
      const el = chips[node.id];
      el.style.left = `${(center.x * 0.5 + 0.5) * w}px`;
      el.style.top = `${(-center.y * 0.5 + 0.5) * h}px`;
      el.style.width = `${Math.abs(edge.x - center.x) * w}px`;
      el.style.height = `${Math.abs(top.y - center.y) * h}px`;
    }
  }
  function mark() {
    for (const node of NODES) chips[node.id].classList.toggle("is-hot", node.id === active);
    for (const item of meshes) {
      const hot = item.ends.includes(active);
      item.mesh.material.color.set(hot ? 0x8af6ff : 0x1a6570);
      item.mesh.material.opacity = hot ? 1 : 0.55;
    }
  }
  function renderCard() {
    const node = byId[active];
    dialog.classList.toggle("is-sheet", Boolean(sheet));
    if (sheet) {
      const external = sheet[2];
      dialog.innerHTML = `<div class="board-sheet"><header><button type="button" data-back>Back</button><strong></strong><button type="button" data-close>Close</button></header>${external ? `<p class="board-external"></p>` : `<iframe title=""></iframe>`}</div>`;
      dialog.querySelector("strong").textContent = sheet[0];
      if (external) {
        const p = dialog.querySelector(".board-external");
        const a = document.createElement("a");
        a.href = sheet[1]; a.target = "_blank"; a.rel = "noopener"; a.textContent = `Open ${sheet[0]}`;
        p.append(a);
      } else {
        const frame = dialog.querySelector("iframe");
        frame.title = sheet[0];
        frame.src = `${sheet[1]}${sheet[1].includes("?") ? "&" : "?"}embed=1`;
      }
    } else {
      dialog.innerHTML = `<article><header><p></p><button type="button" data-close>Close</button></header><h2></h2><p class="board-copy"></p><ul></ul></article>`;
      dialog.querySelector("header p").textContent = `${node.ref} · ${node.part}`;
      dialog.querySelector("h2").textContent = node.heading;
      dialog.querySelector(".board-copy").textContent = node.copy;
      const list = dialog.querySelector("ul");
      for (const link of node.links) {
        const li = document.createElement("li");
        const control = document.createElement(link[2] ? "a" : "button");
        control.textContent = link[0];
        if (link[2]) { control.href = link[1]; control.target = "_blank"; control.rel = "noopener"; }
        else { control.type = "button"; control.addEventListener("click", () => { sheet = link; renderCard(); }); }
        li.append(control); list.append(li);
      }
    }
    dialog.querySelector("[data-close]")?.addEventListener("click", () => dialog.close());
    dialog.querySelector("[data-back]")?.addEventListener("click", () => { sheet = null; renderCard(); });
  }
  function openNode(id) {
    active = id; sheet = null; mark(); renderCard();
    if (!dialog.open) dialog.showModal();
  }
  function openPage(href) {
    const page = href.split("#")[0].split("/").pop();
    const id = PAGE_NODE[page] || "cpu";
    const node = byId[id];
    const link = node.links.find((item) => item[1].endsWith(page)) || [page.replace(".html", ""), href, false];
    active = id; sheet = link; mark(); renderCard();
    if (!dialog.open) dialog.showModal();
  }
  document.addEventListener("click", (event) => {
    const anchor = event.target.closest("a[href]");
    if (!anchor || anchor.target === "_blank" || anchor.closest(".board-chip") || anchor.closest(".board-modal")) return;
    const href = anchor.getAttribute("href");
    if (!href || href.startsWith("http") || !href.includes(".html")) return;
    event.preventDefault();
    openPage(href);
  });
  dialog.addEventListener("close", () => { sheet = null; });
  rebuild(); mark();
  let last = performance.now();
  const loop = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!reduced) for (const pulse of pulses) pulse.t = (pulse.t + dt * pulse.speed) % 1;
    for (const pulse of pulses) pulse.heads.forEach((head, index) => {
      const at = pointAt(pulse.pts, pulse.seg, pulse.total, pulse.t - index * 0.018);
      head.position.set(at.x, at.y, 0.06); head.rotation.z = at.angle; head.visible = !reduced || index === 0;
    });
    mark();
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  addEventListener("resize", rebuild);
}
