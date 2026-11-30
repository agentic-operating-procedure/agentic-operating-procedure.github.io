export const SITE = "https://agentic-operation.github.io";
export const ORG = "https://github.com/Agentic-Operation";

export const SHEET = { w: 1200, h: 668 };

export const FILTERS = [
  { id: "all", label: "All domains" },
  { id: "enterprise", label: "Enterprise" },
  { id: "standards", label: "Standards" },
  { id: "services", label: "Services" },
  { id: "governance", label: "Governance" },
  { id: "methodology", label: "Methods" },
  { id: "repos", label: "Repositories" },
] as const;

export type FilterId = (typeof FILTERS)[number]["id"];
export type DomainId = Exclude<FilterId, "all">;
export type Side = "top" | "bottom" | "left" | "right";
export type LinkKind = "Guide" | "Spec" | "Page" | "Repo";

export type SourceLink = {
  pin: string;
  label: string;
  href: string;
  kind: LinkKind;
};

export type Box = { x: number; y: number; w: number; h: number };
export type Point = { x: number; y: number };

export type Route = { d: string; joints: Point[]; label: Point; from: Point };

export type Chip = {
  id: string;
  ref: string;
  part: string;
  index: string;
  title: string;
  subtitle: string;
  asset: string;
  domain: DomainId | "cpu";
  domainLabel: string;
  kicker: string;
  detailTitle: string;
  copy: string;
  net: string;
  box: Box;
  busSide: Side;
  stubSide: Side;
  links: SourceLink[];
  route: Route | null;
};

const cpuBox: Box = { x: 450, y: 200, w: 300, h: 168 };

function midY(box: Box) {
  return box.y + box.h / 2;
}

const cpuPins = {
  enterprise: { x: 530, y: cpuBox.y },
  management: { x: 670, y: cpuBox.y },
  engineering: { x: cpuBox.x, y: midY(cpuBox) },
  governance: { x: cpuBox.x + cpuBox.w, y: midY(cpuBox) },
  transformation: { x: 530, y: cpuBox.y + cpuBox.h },
  ecosystem: { x: 670, y: cpuBox.y + cpuBox.h },
};

function anchor(box: Box, side: Side): Point {
  if (side === "top") return { x: box.x + box.w / 2, y: box.y };
  if (side === "bottom") return { x: box.x + box.w / 2, y: box.y + box.h };
  if (side === "left") return { x: box.x, y: midY(box) };
  return { x: box.x + box.w, y: midY(box) };
}

function routeVHV(from: Point, to: Point, elbow: number): Route {
  return {
    d: `M ${from.x} ${from.y} V ${elbow} H ${to.x} V ${to.y}`,
    joints: [
      { x: from.x, y: elbow },
      { x: to.x, y: elbow },
    ],
    label: { x: (from.x + to.x) / 2, y: elbow - 8 },
    from,
  };
}

function routeH(from: Point, to: Point): Route {
  return {
    d: `M ${from.x} ${from.y} H ${to.x}`,
    joints: [],
    label: { x: (from.x + to.x) / 2, y: from.y - 10 },
    from,
  };
}

const enterpriseBox: Box = { x: 20, y: 16, w: 300, h: 140 };
const managementBox: Box = { x: 880, y: 16, w: 300, h: 164 };
const engineeringBox: Box = { x: 20, y: cpuPins.engineering.y - 66, w: 276, h: 132 };
const governanceBox: Box = { x: 904, y: cpuPins.governance.y - 74, w: 276, h: 148 };
const transformationBox: Box = { x: 20, y: 446, w: 320, h: 148 };
const ecosystemBox: Box = { x: 688, y: 418, w: 492, h: 208 };

export const CPU: Chip = {
  id: "cpu",
  ref: "U0",
  part: "AO-CPU",
  index: "00",
  title: "Agentic Operations",
  subtitle: "People + agents",
  asset: "Central operating system",
  domain: "cpu",
  domainLabel: "CPU",
  kicker: "CENTRAL PROCESSING UNIT · U0",
  detailTitle: "Agentic Operations",
  copy: "Agentic Operations is the CPU. Six circuit domains connect enterprise goals, agent standards, execution, governance, methods and shared knowledge.",
  net: "VCC",
  box: cpuBox,
  busSide: "top",
  stubSide: "bottom",
  route: null,
  links: [
    {
      pin: "About",
      label: "About the organization",
      href: `${SITE}/about/`,
      kind: "Page",
    },
    {
      pin: "Knowledge",
      label: "Documentation hub",
      href: `${SITE}/docs-hub/`,
      kind: "Guide",
    },
    {
      pin: "Organization",
      label: "Agentic-Operation repositories",
      href: ORG,
      kind: "Repo",
    },
    {
      pin: "Triad",
      label: "Triad overview",
      href: `${SITE}/specs/triad/`,
      kind: "Spec",
    },
  ],
};

export const CIRCUITS: Chip[] = [
  {
    id: "enterprise",
    ref: "U1",
    part: "ENT-MODEL",
    index: "01",
    title: "Enterprise operating model",
    subtitle: "Outcomes · capabilities · decision rights",
    asset: "2 guides",
    domain: "enterprise",
    domainLabel: "Enterprise",
    kicker: "DOMAIN 01 · ENTERPRISE MODEL",
    detailTitle: "Outcomes, capabilities and decision rights",
    copy: "Start with the work to be done and how value is created across a coordinated human and non-human workforce.",
    net: "BUS_ENT",
    box: enterpriseBox,
    busSide: "bottom",
    stubSide: "top",
    route: routeVHV(cpuPins.enterprise, anchor(enterpriseBox, "bottom"), 178),
    links: [
      {
        pin: "Evaluators",
        label: "Evaluator and leadership path",
        href: `${SITE}/personas/evaluators/`,
        kind: "Page",
      },
      {
        pin: "Foundations",
        label: "Operating model foundations",
        href: `${SITE}/about/`,
        kind: "Guide",
      },
    ],
  },
  {
    id: "management",
    ref: "U2",
    part: "AGT-MGMT",
    index: "02",
    title: "Agent management",
    subtitle: "Identity · onboarding · discovery",
    asset: "4 pages",
    domain: "standards",
    domainLabel: "Standards",
    kicker: "DOMAIN 02 · AGENT MANAGEMENT",
    detailTitle: "Define, onboard and discover agents",
    copy: "The agent triad connects a profile, its bootstrap configuration and its discoverable card.",
    net: "BUS_AGT",
    box: managementBox,
    busSide: "bottom",
    stubSide: "top",
    route: routeVHV(cpuPins.management, anchor(managementBox, "bottom"), 190),
    links: [
      { pin: "Triad", label: "Triad overview", href: `${SITE}/specs/triad/`, kind: "Spec" },
      { pin: "Spec-443", label: "Spec-443 · Define", href: `${SITE}/specs/spec-443/`, kind: "Spec" },
      { pin: "Spec-444", label: "Spec-444 · Onboard", href: `${SITE}/specs/spec-444/`, kind: "Spec" },
      { pin: "Spec-445", label: "Spec-445 · Source", href: `${SITE}/specs/spec-445/`, kind: "Spec" },
    ],
  },
  {
    id: "engineering",
    ref: "U3",
    part: "ENG-EXEC",
    index: "03",
    title: "Engineering & execution",
    subtitle: "Procedures · skills · orchestration",
    asset: "2 guides",
    domain: "services",
    domainLabel: "Services",
    kicker: "DOMAIN 03 · ENGINEERING & EXECUTION",
    detailTitle: "Connect procedures with runtime services",
    copy: "Explore orchestration, model and tool dependencies, and runtime services that coordinate authorized work.",
    net: "BUS_ENG",
    box: engineeringBox,
    busSide: "right",
    stubSide: "left",
    route: routeH(cpuPins.engineering, anchor(engineeringBox, "right")),
    links: [
      { pin: "Runtime", label: "Runtime services", href: `${SITE}/services/`, kind: "Guide" },
      {
        pin: "AOP",
        label: "Agentic Operating Procedure relationship",
        href: `${SITE}/about/#relationship-with-agentic-operating-procedure-aop`,
        kind: "Page",
      },
    ],
  },
  {
    id: "governance",
    ref: "U4",
    part: "GOV-ASR",
    index: "04",
    title: "Governance & assurance",
    subtitle: "Trust · conformance · evidence",
    asset: "3 guides",
    domain: "governance",
    domainLabel: "Governance",
    kicker: "DOMAIN 04 · GOVERNANCE & ASSURANCE",
    detailTitle: "Bound authority and retain evidence",
    copy: "Identity, delegated authority, policy, conformance and operational evidence work together across the lifecycle.",
    net: "BUS_GOV",
    box: governanceBox,
    busSide: "left",
    stubSide: "right",
    route: routeH(cpuPins.governance, anchor(governanceBox, "left")),
    links: [
      {
        pin: "Accountability",
        label: "Governance and accountability",
        href: `${SITE}/personas/evaluators/`,
        kind: "Guide",
      },
      { pin: "Runtime", label: "Runtime services", href: `${SITE}/services/`, kind: "Page" },
      { pin: "About", label: "About the organization", href: `${SITE}/about/`, kind: "Page" },
    ],
  },
  {
    id: "transformation",
    ref: "U5",
    part: "XFM-MTH",
    index: "05",
    title: "Transformation & methods",
    subtitle: "Assess · design · adopt · improve",
    asset: "2 paths",
    domain: "methodology",
    domainLabel: "Methods",
    kicker: "DOMAIN 05 · TRANSFORMATION & METHODS",
    detailTitle: "Assess, design, adopt and improve",
    copy: "Use the role journeys and knowledge hub to connect evaluation, architecture guidance and adoption material.",
    net: "BUS_XFM",
    box: transformationBox,
    busSide: "top",
    stubSide: "bottom",
    route: routeVHV(cpuPins.transformation, anchor(transformationBox, "top"), 400),
    links: [
      {
        pin: "Evaluators",
        label: "Evaluator and leadership path",
        href: `${SITE}/personas/evaluators/`,
        kind: "Page",
      },
      { pin: "Docs hub", label: "Documentation hub", href: `${SITE}/docs-hub/`, kind: "Guide" },
    ],
  },
  {
    id: "ecosystem",
    ref: "U6",
    part: "ECO-MEM",
    index: "06",
    title: "Ecosystem & knowledge",
    subtitle: "Standards · services · repositories",
    asset: "12 public repos",
    domain: "repos",
    domainLabel: "Repositories",
    kicker: "DOMAIN 06 · ECOSYSTEM & KNOWLEDGE",
    detailTitle: "Explore standards, repositories and assets",
    copy: "Browse the organization’s standards, reference services, validators and supporting knowledge in context. All twelve public repositories are listed on this memory map.",
    net: "BUS_ECO",
    box: ecosystemBox,
    busSide: "top",
    stubSide: "bottom",
    route: routeVHV(cpuPins.ecosystem, anchor(ecosystemBox, "top"), 394),
    links: [
      { pin: "Docs hub", label: "Documentation hub", href: `${SITE}/docs-hub/`, kind: "Guide" },
      { pin: "Org repos", label: "Agentic-Operation repositories", href: ORG, kind: "Repo" },
      { pin: "Pages", label: "GitHub Pages source repository", href: `${ORG}/Agentic-Operation.github.io`, kind: "Repo" },
      { pin: ".github", label: ".github — standards index", href: `${ORG}/.github`, kind: "Repo" },
      { pin: "Std docs", label: "agent-standard-docs", href: `${ORG}/agent-standard-docs`, kind: "Repo" },
      { pin: "Profile", label: "agent-profile-management", href: `${ORG}/agent-profile-management`, kind: "Repo" },
      { pin: "Bootstrap", label: "agent-bootstrap-management", href: `${ORG}/agent-bootstrap-management`, kind: "Repo" },
      { pin: "Discovery", label: "agent-discovery-card", href: `${ORG}/agent-discovery-card`, kind: "Repo" },
      { pin: "Registry", label: "agent-registry", href: `${ORG}/agent-registry`, kind: "Repo" },
      { pin: "Models", label: "model-authority", href: `${ORG}/model-authority`, kind: "Repo" },
      { pin: "Rollout", label: "agent-rollout-controller", href: `${ORG}/agent-rollout-controller`, kind: "Repo" },
      { pin: "Orchestrator", label: "agent-orchestrator", href: `${ORG}/agent-orchestrator`, kind: "Repo" },
      { pin: "MCP tools", label: "tool-mcp-manager", href: `${ORG}/tool-mcp-manager`, kind: "Repo" },
      { pin: "Conformance", label: "agent-conformance", href: `${ORG}/agent-conformance`, kind: "Repo" },
    ],
  },
];

export const NODES: Chip[] = [CPU, ...CIRCUITS];

export function getNode(id: string): Chip {
  return NODES.find((node) => node.id === id) ?? CPU;
}

export function isNodeVisible(id: string, filter: FilterId): boolean {
  if (id === "cpu" || filter === "all") return true;
  const node = getNode(id);
  return node.domain === filter;
}

export const NEIGHBORS: Record<string, Partial<Record<string, string>>> = {
  cpu: {
    ArrowUp: "enterprise",
    ArrowLeft: "engineering",
    ArrowRight: "governance",
    ArrowDown: "transformation",
  },
  enterprise: { ArrowDown: "engineering", ArrowRight: "management" },
  management: { ArrowLeft: "enterprise", ArrowDown: "governance" },
  engineering: { ArrowUp: "enterprise", ArrowRight: "cpu", ArrowDown: "transformation" },
  governance: { ArrowUp: "management", ArrowLeft: "cpu", ArrowDown: "ecosystem" },
  transformation: { ArrowUp: "engineering", ArrowRight: "ecosystem" },
  ecosystem: { ArrowLeft: "transformation", ArrowUp: "governance" },
};

export const LIFECYCLE = [
  {
    step: "01",
    verb: "Define",
    title: "Profile",
    detail: "Purpose · identity · authority",
    href: `${SITE}/specs/spec-443/`,
  },
  {
    step: "02",
    verb: "Onboard",
    title: "Bootstrap",
    detail: "Models · tools · environment",
    href: `${SITE}/specs/spec-444/`,
  },
  {
    step: "03",
    verb: "Discover",
    title: "Agent card",
    detail: "Publish · find · verify",
    href: `${SITE}/specs/spec-445/`,
  },
  {
    step: "04",
    verb: "Operate",
    title: "Runtime",
    detail: "Coordinate · administer",
    href: `${SITE}/services/`,
  },
] as const;

export function stubLines(box: Box, side: Side, count = 7): string[] {
  const lines: string[] = [];
  const len = 8;
  for (let i = 0; i < count; i += 1) {
    const t = (i + 1) / (count + 1);
    if (side === "top") {
      const x = box.x + t * box.w;
      lines.push(`M ${x} ${box.y} V ${box.y - len}`);
    } else if (side === "bottom") {
      const x = box.x + t * box.w;
      lines.push(`M ${x} ${box.y + box.h} V ${box.y + box.h + len}`);
    } else if (side === "left") {
      const y = box.y + t * box.h;
      lines.push(`M ${box.x} ${y} H ${box.x - len}`);
    } else {
      const y = box.y + t * box.h;
      lines.push(`M ${box.x + box.w} ${y} H ${box.x + box.w + len}`);
    }
  }
  return lines;
}
