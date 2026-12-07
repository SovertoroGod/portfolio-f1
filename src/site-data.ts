// Owner-editable content. `placeholder: true` marks links Shine still has to point
// at a real URL (LinkedIn profile + résumé file); the UI labels them "soon".

export type Level = "core" | "working";

export type SkillGroup = {
  id: string;
  title: string;
  caption: string;
  level: Level;
  skills: string[];
};

export type Stint = {
  team: string;
  role: string;
  from: string;
  to: string | null;
  stack: string[];
  scope: string;
};

export const profile = {
  name: "Shine Wai Yan",
  initials: "SWY",
  role: "Full-Stack Developer & AI Enthusiast",
  tagline:
    "Engineered from pixel to model. Building high-speed React & Next.js frontends, resilient Node & Python services, and intelligent AI pipelines with deep learning, RAG, and MCP tool integration.",
  summary: [
    "I build web products across the whole path: React and Next.js interfaces up front, Node.js and Python services behind them, and the databases, containers, and servers that keep them running.",
    "My work runs on typed state — Redux or Zustand for the app, TanStack Query for server data — and clean APIs in Express or NestJS that stay readable as they grow. Flask is where I take Python when a job needs a fast, focused service.",
    "On the data side, I work across Postgres, MySQL, and MongoDB, plus ChromaDB when an app needs semantic retrieval. That leads into the part I spend most of my free time on: Python models with pandas, NumPy, and scikit-learn, and PyTorch or TensorFlow when a job needs deep learning.",
    "Lately, the focus is agentic AI — LLM chat models, RAG pipelines, tool calling, and MCP servers built with LangChain — wiring AI directly into the product workflow instead of leaving it as a standalone chat box.",
  ],
  location: "Myanmar",
  degree: "Bachelor of Computer Science (Pyay)",
  availability: "Working at Mingalar Mon Group Co., Ltd.",
  email: "waiyanshine465@gmail.com",
  phone: "+95 9 2623 88707",
  phoneHref: "+959262388707",
  github: "https://github.com/SovertoroGod",
  githubHandle: "SovertoroGod",
  linkedin: { href: "#linkedin", label: "LinkedIn", placeholder: true },
  resume: { href: "#resume", label: "Download résumé", placeholder: true },
} as const;

export const heroReadout = [
  { label: "Current seat", value: "Mingalar Mon Group" },
  { label: "Racing since", value: "Dec 2025" },
  { label: "Stack", value: "React · Node · Python" },
  { label: "Focus", value: "Full-stack + agentic AI" },
] as const;

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    caption: "What the user touches",
    level: "core",
    skills: ["React", "TanStack Query", "Redux", "Zustand", "Next.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    caption: "Everything behind the endpoint",
    level: "core",
    skills: ["Node.js", "Express.js", "NestJS", "Flask", "REST APIs"],
  },
  {
    id: "database",
    title: "Database",
    caption: "Rows, documents and embeddings",
    level: "core",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Chroma"],
  },
  {
    id: "ml",
    title: "Machine Learning",
    caption: "Data wrangling to trained model",
    level: "working",
    skills: ["Python", "Scikit-learn", "Pandas", "NumPy", "TensorFlow", "PyTorch"],
  },
  {
    id: "ai",
    title: "AI & Agentic",
    caption: "Agents wired into the workflow",
    level: "working",
    skills: ["RAG", "Tool Calling", "MCP", "LLM", "LangChain", "Agentic AI"],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    caption: "Getting it onto a server",
    level: "working",
    skills: ["Docker", "Git", "GitHub", "CI/CD", "AWS", "DigitalOcean"],
  },
];

export const marqueeSkills = [
  "React",
  "Next.js",
  "TanStack Query",
  "Redux",
  "Zustand",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "NestJS",
  "Flask",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Chroma",
  "Python",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "TensorFlow",
  "PyTorch",
  "RAG",
  "MCP",
  "LangChain",
  "Agentic AI",
  "Docker",
  "Git & GitHub",
  "CI/CD",
  "AWS",
  "DigitalOcean",
];

export const stints: Stint[] = [
  {
    team: "Mingalar Mon Group Co., Ltd.",
    role: "Full-Stack Developer",
    from: "2026-07-22",
    to: null,
    stack: ["React", "Node.js", "PostgreSQL", "Docker"],
    scope:
      "Current seat. Building and maintaining production features end to end — React interfaces over Node services, with the data layer and deployment handled in the same pass.",
  },
  {
    team: "Kwin Technology",
    role: "Full-Stack Developer",
    from: "2025-12-01",
    to: "2026-07-21",
    stack: ["React", "Node.js", "MySQL", "MongoDB", "LLM", "RAG", "LangChain", "Docker", "AWS"],
    scope:
      "First full-stack role. Shipped React and Node.js applications backed by MySQL and MongoDB, built RAG pipelines with LangChain, and deployed containerized services on AWS.",
  },
];

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  number: string;
  name: string;
  year: string;
  status: "Live" | "Soon";
  tagline: string;
  detail: string;
  stack: string[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    number: "01",
    name: "Serpant Snap",
    year: "2026",
    status: "Live",
    tagline: "Snake identification, from camera to answer.",
    detail:
      "A React 19 app built on TanStack Router and TanStack Query with Zustand for local state and Tailwind CSS for the interface. Behind it, a Flask service takes the upload, keeps its records in SQLAlchemy and authenticates sessions with JWT, then runs the trained model through LiteRT so an answer comes back in milliseconds rather than a round of manual lookup.",
    stack: ["React 19", "TanStack Router", "Zustand", "Tailwind CSS", "Flask", "SQLAlchemy", "LiteRT"],
    links: [
      { label: "Live site", href: "https://serpant-snap.vercel.app" },
      { label: "Front end", href: "https://github.com/SovertoroGod/serpant-fe" },
      { label: "Model service", href: "https://github.com/SovertoroGod/serpant-be" },
    ],
  },
  {
    number: "02",
    name: "Project 2",
    year: "2026",
    status: "Soon",
    tagline: "A NestJS service shaped like production.",
    detail:
      "Typed end to end: Nest modules, a Prisma schema as the single source of truth for the data layer, and Vitest covering both unit and end-to-end runs so a broken route never reaches a server.",
    stack: ["TypeScript", "NestJS", "Prisma", "Vitest"],
    links: [{ label: "GitHub", href: "https://github.com/SovertoroGod" }],
  },
  {
    number: "03",
    name: "Project 3",
    year: "2026",
    status: "Soon",
    tagline: "Admin surface for a live product.",
    detail:
      "The back office behind a production app: React and TypeScript on a Vite build, styled with Tailwind, with the deploy configuration living in the repo instead of on a wiki page nobody reads.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    links: [{ label: "GitHub", href: "https://github.com/SovertoroGod" }],
  },
];

// Repos with no write-up yet. Name and link only, so nothing here over-claims.
export const garage = [
  { name: "pos-sql-_frontend", href: "https://github.com/SovertoroGod/pos-sql-_frontend" },
  { name: "oauth-testing-backend", href: "https://github.com/SovertoroGod/oauth-testing-backend" },
  { name: "auth-access-refresh", href: "https://github.com/SovertoroGod/auth-access-refresh" },
  { name: "video-encoding-testing", href: "https://github.com/SovertoroGod/video-encoding-testing" },
  { name: "express-template-oop", href: "https://github.com/SovertoroGod/express-template-oop" },
  { name: "nest-learning", href: "https://github.com/SovertoroGod/nest-learning" },
];
