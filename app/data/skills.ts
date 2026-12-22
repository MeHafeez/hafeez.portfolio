type Level = 1 | 2 | 3 | 4;

export type Skill = {
  name: string;
  level: Level;
  usedIn?: string[];
};

type Domain = {
  id: string;
  label: string;
  short: string;
  blurb: string;
  skills: Skill[];
};

type Tier = { level: Level; name: string; desc: string; r: number };

const tiers: Tier[] = [
  { level: 4, name: "Core", desc: "Daily driver in production", r: 174 },
  { level: 3, name: "Advanced", desc: "Shipped to production", r: 138 },
  { level: 2, name: "Proficient", desc: "Hands-on project experience", r: 100 },
  { level: 1, name: "Familiar", desc: "Working knowledge", r: 62 },
];

export const tierByLevel: Record<Level, Tier> = {
  4: tiers[0],
  3: tiers[1],
  2: tiers[2],
  1: tiers[3],
};

export const domains: Domain[] = [
  {
    id: "genai",
    label: "Gen AI & Agents",
    short: "Gen AI",
    blurb:
      "Agentic engineering in production — Claude Code pipelines, MCP tool-use and LLM-powered products.",
    skills: [
      { name: "Claude Code", level: 4, usedIn: ["figma-to-eds"] },
      {
        name: "Prompt Engineering",
        level: 4,
        usedIn: ["figma-to-eds", "webgenius-ai"],
      },
      { name: "LLMs", level: 3, usedIn: ["figma-to-eds", "webgenius-ai"] },
      {
        name: "Generative AI",
        level: 3,
        usedIn: ["figma-to-eds", "webgenius-ai"],
      },
      {
        name: "AI Agent Orchestration",
        level: 3,
        usedIn: ["figma-to-eds", "webgenius-ai"],
      },
      { name: "MCP Integration", level: 3, usedIn: ["figma-to-eds"] },
      { name: "Spec-Driven Codegen", level: 3, usedIn: ["figma-to-eds"] },
      { name: "Cursor", level: 3 },
      { name: "Antigravity", level: 2 },
      { name: "Machine Learning", level: 1 },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    short: "Frontend",
    blurb:
      "Performance-first React and Next.js interfaces — typed, accessible and structured to scale.",
    skills: [
      {
        name: "React",
        level: 4,
        usedIn: [
          "citizen-watch",
          "ev-cms",
          "astro-njoy",
          "astro-canada",
          "abbvie-migration",
        ],
      },
      {
        name: "Next.js",
        level: 4,
        usedIn: ["citizen-watch", "abbvie-migration"],
      },
      {
        name: "JavaScript (ES6+)",
        level: 4,
        usedIn: ["abbvie-migration", "figma-to-eds"],
      },
      { name: "HTML5 & CSS3", level: 4, usedIn: ["figma-to-eds"] },
      {
        name: "TypeScript",
        level: 3,
        usedIn: ["citizen-watch", "abbvie-migration"],
      },
      { name: "Redux", level: 3, usedIn: ["astro-njoy", "astro-canada"] },
      { name: "Tailwind CSS", level: 3, usedIn: ["citizen-watch"] },
      {
        name: "MUI",
        level: 3,
        usedIn: ["ev-cms", "astro-njoy", "astro-canada"],
      },
      { name: "Core Web Vitals", level: 3, usedIn: ["citizen-watch"] },
      { name: "Angular", level: 2, usedIn: ["abbvie-migration"] },
      { name: "Accessibility (WCAG)", level: 2 },
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    short: "Backend",
    blurb:
      "Node.js services and REST APIs with auth, role-based access and secure transport — the contract behind the UI.",
    skills: [
      {
        name: "Node.js",
        level: 4,
        usedIn: ["ev-cms", "figma-to-eds", "astro-canada"],
      },
      { name: "Express.js", level: 4, usedIn: ["ev-cms"] },
      { name: "REST APIs", level: 4, usedIn: ["ev-cms", "astro-njoy"] },
      { name: "JWT Auth & RBAC", level: 3, usedIn: ["ev-cms"] },
      {
        name: "API Encryption",
        level: 3,
        usedIn: ["astro-canada", "astro-njoy"],
      },
      { name: "Microservices", level: 2 },
      { name: "Event-Driven Architecture", level: 2 },
      { name: "Python", level: 1 },
      { name: "Java", level: 1, usedIn: ["astro-njoy"] },
    ],
  },
  {
    id: "data",
    label: "Data",
    short: "Data",
    blurb:
      "MongoDB data modelling and aggregation pipelines, plus SQL → NoSQL migrations.",
    skills: [
      { name: "MongoDB", level: 4, usedIn: ["ev-cms"] },
      { name: "Aggregation Pipelines", level: 4, usedIn: ["ev-cms"] },
      { name: "Query Optimisation", level: 3, usedIn: ["ev-cms"] },
      { name: "SQL → NoSQL Migration", level: 3, usedIn: ["ev-cms"] },
      { name: "SQL", level: 3, usedIn: ["ev-cms"] },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    short: "Cloud",
    blurb:
      "Cloud deploys, CI/CD and containers — from a zero-downtime Cloudflare migration to S3-backed storage.",
    skills: [
      { name: "Git", level: 4 },
      {
        name: "Cloudflare",
        level: 3,
        usedIn: ["abbvie-migration", "citizen-watch"],
      },
      { name: "CI/CD", level: 3, usedIn: ["abbvie-migration"] },
      { name: "AWS (S3)", level: 3, usedIn: ["ev-cms"] },
      { name: "Netlify", level: 3, usedIn: ["abbvie-migration"] },
      { name: "Vercel", level: 3 },
      { name: "Docker", level: 2 },
      { name: "Kubernetes", level: 2 },
      { name: "GCP", level: 2 },
      { name: "Render", level: 2 },
    ],
  },
  {
    id: "aem",
    label: "Adobe AEM / CMS",
    short: "AEM",
    blurb:
      "Adobe Edge Delivery Services builds — blocks, Universal Editor models and automated content deployment.",
    skills: [
      {
        name: "AEM Edge Delivery Services",
        level: 3,
        usedIn: ["figma-to-eds"],
      },
      { name: "Universal Editor", level: 3, usedIn: ["figma-to-eds"] },
      { name: "Figma Dev Mode", level: 3, usedIn: ["figma-to-eds"] },
      { name: "AEM Package Manager API", level: 2, usedIn: ["figma-to-eds"] },
      { name: "JCR / FileVault", level: 2, usedIn: ["figma-to-eds"] },
      { name: "Direct Binary Upload", level: 2, usedIn: ["figma-to-eds"] },
    ],
  },
];

export const districtNames = [
  "The Narrows",
  "Midtown",
  "The Docks",
  "Old Gotham",
  "The Heights",
  "Foundry Row",
];
export const projectNames: Record<string, string> = {
  "figma-to-eds": "Figma to AEM",
  "citizen-watch": "Citizen Watch",
  "abbvie-migration": "AbbVie",
  "ev-cms": "EV CMS",
  "astro-canada": "Astro Canada",
  "astro-njoy": "Astro NJoy",
  "webgenius-ai": "WebGenius-AI",
};
export const allSkills = domains.flatMap((d, domain) =>
  d.skills.map((skill, index) => ({ ...skill, domain, index })),
);
export function matched(slug: string) {
  return allSkills.filter((skill) => skill.usedIn?.includes(slug));
}
