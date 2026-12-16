export type NodeCategory =
  | "actor"
  | "mywork"
  | "product"
  | "cta"
  | "system";

export type MapNode = {
  id: string;
  label: string;
  sublabel?: string;
  description: string;
  category: NodeCategory;
  x: number;
  y: number;
  w: number;
  h: number;
};

export type MapEdge = {
  id: string;
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  fromSide?: "top" | "bottom" | "left" | "right";
  toSide?: "top" | "bottom" | "left" | "right";
  labelOffsetY?: number;
};

// Canvas is modeled on the 1780x1464 original export.
export const CANVAS_WIDTH = 1780;
export const CANVAS_HEIGHT = 1464;

export const platformMapNodes: MapNode[] = [
  {
    id: "founder",
    label: "Non-technical Founder",
    category: "actor",
    description:
      "The entry point: someone with a product idea and no engineering background. Everything downstream exists to turn their prompt into a working app.",
    x: 64,
    y: 338,
    w: 175,
    h: 90,
  },
  {
    id: "talk-1",
    label: "Talk to Us",
    category: "cta",
    description:
      "A direct line to the Hal9 team — the human-in-the-loop option for founders who want more than a self-serve tool.",
    x: 352,
    y: 225,
    w: 255,
    h: 65,
  },
  {
    id: "roadmap-v1",
    label: "Roadmap Builder V1",
    sublabel: "Lead Product Engineer",
    category: "mywork",
    description:
      "What I owned end to end — the first version of the AI roadmap generator, built to prove \"AI as your technical co-founder\" with a real, usable product.",
    x: 352,
    y: 320,
    w: 255,
    h: 125,
  },
  {
    id: "roadmap-v2",
    label: "Roadmap Builder V2",
    sublabel: "Better tasks · Chat to scope down · Email",
    category: "product",
    description:
      "The next iteration — refined task breakdowns, a scoping conversation instead of a one-shot prompt, and email follow-up to keep founders engaged after their first roadmap.",
    x: 352,
    y: 472,
    w: 255,
    h: 130,
  },
  {
    id: "dashboard",
    label: "Hal9 Dashboard",
    sublabel: "Task Inbox",
    category: "system",
    description:
      "Where generated roadmap tasks land for the Hal9 team to pick up and act on.",
    x: 704,
    y: 225,
    w: 240,
    h: 78,
  },
  {
    id: "talk-2",
    label: "Talk to Us",
    category: "cta",
    description:
      "From Roadmap Builder V2, founders can escalate straight to a conversation instead of continuing self-serve.",
    x: 704,
    y: 450,
    w: 240,
    h: 65,
  },
  {
    id: "build-now",
    label: "Build Now",
    category: "cta",
    description:
      "The self-serve path: skip the conversation and send the roadmap straight into the build pipeline.",
    x: 704,
    y: 577,
    w: 240,
    h: 65,
  },
  {
    id: "ai-builder",
    label: "AI Builder",
    sublabel: "Landing page",
    category: "product",
    description:
      "Generated from Roadmap Builder V2 — an AI-produced landing page a founder can use before any backend work starts.",
    x: 352,
    y: 727,
    w: 255,
    h: 90,
  },
  {
    id: "talk-3",
    label: "Talk to Us",
    category: "cta",
    description: "Another route back to a human conversation, feeding hal9/create.",
    x: 1040,
    y: 432,
    w: 135,
    h: 65,
  },
  {
    id: "get-credits",
    label: "Get Credits",
    category: "cta",
    description:
      "The paid path into hal9/create — buy credits to run the build engine.",
    x: 1224,
    y: 432,
    w: 135,
    h: 65,
  },
  {
    id: "hal9-create",
    label: "hal9/create",
    sublabel: "Claude App",
    category: "system",
    description:
      "The Claude-powered build engine. Takes a scoped roadmap and request, and either builds directly or hands off to Lovable/Replit.",
    x: 1040,
    y: 577,
    w: 318,
    h: 90,
  },
  {
    id: "lovable-replit",
    label: "Lovable / Replit",
    sublabel: "Build API",
    category: "system",
    description:
      "The alternate build engine option — used instead of hal9/create's native path when a Lovable/Replit-based build fits the project better.",
    x: 1040,
    y: 702,
    w: 318,
    h: 90,
  },
  {
    id: "hal9-hosting",
    label: "Hal9 Hosting",
    sublabel: "URL create → deployed app",
    category: "system",
    description:
      "Where the finished build goes live — receives the build request and returns a live URL back to hal9/create.",
    x: 1456,
    y: 577,
    w: 260,
    h: 90,
  },
  {
    id: "hal9-broker",
    label: "Hal9 Broker",
    sublabel: "Backend team",
    category: "product",
    description:
      "Backend-owned routing layer that decides which model or service handles a given request.",
    x: 352,
    y: 865,
    w: 255,
    h: 90,
  },
  {
    id: "llm-proxy",
    label: "LLM Proxy",
    sublabel: "Smart Router · Python",
    category: "system",
    description:
      "Routes requests across LLM providers — the Python service Hal9 Broker hands off to.",
    x: 704,
    y: 865,
    w: 240,
    h: 90,
  },
  {
    id: "carso",
    label: "Carso",
    sublabel: "Backend team",
    category: "system",
    description: "Downstream backend system consuming routed LLM traffic.",
    x: 1040,
    y: 865,
    w: 318,
    h: 90,
  },
  {
    id: "hal9-deploy",
    label: "Hal9 Deploy",
    sublabel: "Backend team",
    category: "product",
    description: "Backend-owned deployment tooling, separate from the founder-facing hosting flow.",
    x: 352,
    y: 985,
    w: 255,
    h: 90,
  },
  {
    id: "hal9-recursive",
    label: "Hal9 Recursive",
    sublabel: "Backend team",
    category: "product",
    description: "Backend-owned recursive/iteration system for ongoing app updates.",
    x: 352,
    y: 1105,
    w: 255,
    h: 90,
  },
  {
    id: "dr-marc",
    label: "Dr Marc",
    sublabel: "Backend team",
    category: "product",
    description: "An ongoing backend workstream running alongside the core founder journey.",
    x: 352,
    y: 1288,
    w: 255,
    h: 90,
  },
  {
    id: "emergency-fixes",
    label: "Emergency Fixes",
    sublabel: "Backend team",
    category: "product",
    description: "Ongoing workstream handling urgent production issues as they come up.",
    x: 704,
    y: 1288,
    w: 240,
    h: 90,
  },
  {
    id: "projects",
    label: "Projects",
    category: "product",
    description: "Ongoing workstream covering other in-flight backend project work.",
    x: 1040,
    y: 1288,
    w: 318,
    h: 90,
  },
];

export const platformMapEdges: MapEdge[] = [
  { id: "e1", from: "founder", to: "talk-1" },
  { id: "e2", from: "founder", to: "roadmap-v1" },
  { id: "e3", from: "founder", to: "roadmap-v2" },
  { id: "e4", from: "founder", to: "ai-builder" },
  { id: "e5", from: "founder", to: "hal9-broker" },
  { id: "e6", from: "founder", to: "hal9-deploy" },
  { id: "e7", from: "founder", to: "hal9-recursive" },
  { id: "e8", from: "talk-1", to: "dashboard" },
  { id: "e9", from: "dashboard", to: "talk-2", label: "Submit tasks" },
  { id: "e10", from: "roadmap-v2", to: "talk-2" },
  { id: "e11", from: "roadmap-v2", to: "build-now" },
  { id: "e12", from: "roadmap-v2", to: "ai-builder", label: "generates" },
  { id: "e13", from: "build-now", to: "hal9-create", dashed: true },
  { id: "e14", from: "hal9-create", to: "lovable-replit", dashed: true, label: "or" },
  { id: "e15", from: "hal9-create", to: "talk-3" },
  { id: "e16", from: "hal9-create", to: "get-credits" },
  {
    id: "e17",
    from: "hal9-create",
    to: "hal9-hosting",
    label: "request",
    labelOffsetY: -16,
  },
  {
    id: "e18",
    from: "hal9-hosting",
    to: "hal9-create",
    label: "live URL",
    labelOffsetY: 20,
  },
  { id: "e19", from: "hal9-broker", to: "llm-proxy" },
  { id: "e20", from: "llm-proxy", to: "carso" },
];

export const categoryMeta: Record<
  NodeCategory,
  { label: string; swatchClass: string }
> = {
  actor: { label: "Founder", swatchClass: "border-2 border-primary/60 bg-accent/30" },
  mywork: { label: "My work", swatchClass: "border-2 border-emerald-500 bg-emerald-500/10" },
  product: { label: "Product", swatchClass: "border border-current/15 bg-background" },
  cta: { label: "Call to action", swatchClass: "border border-primary/30 bg-primary/10" },
  system: { label: "System", swatchClass: "bg-foreground/90" },
};

export const founderPathOrder: string[] = [
  "founder",
  "roadmap-v1",
  "roadmap-v2",
  "ai-builder",
  "build-now",
  "hal9-create",
  "hal9-hosting",
];
