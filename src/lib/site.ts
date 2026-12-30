export const profile = {
  name: "john rugemalila",
  shortName: "john.",
  location: "chicago",
  school: "university of chicago",
  role: "computer science student and software engineer",
};

export const navLinks = [
  { label: "github", href: "https://github.com/johnruge" },
  { label: "projects", href: "/projects" },
  { label: "resume", href: "/johnruge_resume.pdf" },
];

export const contactLinks = [
  { label: "email", href: "mailto:johnruge@uchicago.edu" },
  { label: "linkedin", href: "https://linkedin.com/in/john-rugemalila" },
];

type ExperienceItem = {
  date: string;
  org: string;
  role?: string;
  place?: string;
  summary?: string;
  // Grouped roles render as compact sub-lines under one heading.
  items?: { role: string; org: string; detail: string; href?: string }[];
};

export const experience: ExperienceItem[] = [
  {
    date: "summer 2026",
    org: "HubSpot",
    role: "software engineer intern",
    place: "boston",
    summary:
      "Built distributed data ingestion infrastructure, developing an async privacy review pipeline that leveraged the ingestion framework to process data and reliably coordinate downstream privacy review.",
  },
  {
    date: "summer 2025",
    org: "Data for Common Good",
    role: "software engineer intern",
    place: "chicago",
    summary:
      "Built GraphQL data pipelines and caching for pediatric cancer research datasets, reducing response times and repeated API calls.",
  },
  {
    date: "March 2024 - May 2026",
    org: "Computer Science Instructional Laboratory",
    role: "software developer",
    place: "chicago",
    summary:
      "Led a team of six in developing SemaDoc, an AI-powered documentation tool, and led a team of five maintaining server operations for the CS Instructional Laboratory.",
  },
  {
    date: "seasonal",
    org: "Teaching and Research",
    items: [
      {
        role: "research assistant",
        org: "Amyoli Internet Research Lab (AIR Lab)",
        detail: "paper",
        href: "https://dl.acm.org/doi/10.1145/3772318.3790503",
      },
      {
        role: "teaching assistant",
        org: "UChicago Booth School of Business",
        detail: "BUSN\u00a032120: Data Analysis with Python and SQL",
      },
      {
        role: "teaching assistant",
        org: "UChicago Booth School of Business",
        detail: "BUSN\u00a043100: AI Essentials",
      },
      {
        role: "course staff (grading)",
        org: "UChicago CS Department",
        detail: "CMSC\u00a023900: Data Visualization",
      },
    ],
  },
];

type Project = {
  name: string;
  stack: string;
  // Without links, the entry is labelled "course project".
  links?: { label: string; href: string }[];
  description: string;
};

export const projects: Project[] = [
  {
    name: "appa",
    stack: "Python, FastAPI, PostgreSQL, React, TypeScript, Docker, Caddy",
    links: [
      { label: "live site", href: "https://appahelp.work" },
      { label: "github", href: "https://github.com/johnruge/appa" },
    ],
    description:
      "A job board for people starting out. Recurring jobs pull postings from Greenhouse, Lever, Workday, and 30+ other hiring systems through a Postgres-backed queue, so parallel workers never read the same board at once, with per-host rate limits and backoff. A FastAPI backend serves the postings with filters and typo-tolerant search. Currently working on vector search to match resumes with jobs.",
  },
  {
    name: "spotmv",
    stack: "TypeScript, Next.js, React, Spotify Web API",
    links: [
      { label: "demo", href: "https://spotmv.vercel.app/demo" },
      { label: "github", href: "https://github.com/johnruge/spotmv" },
    ],
    description:
      "A web app for bulk-editing Spotify playlists, where one drag moves every song by an artist from one playlist to another. Edits are staged and previewed, then applied in batches ordered so that a failure partway never loses a song. Every save goes into an encrypted version history that can be rolled back.",
  },
  {
    name: "CrustyDB",
    stack: "Rust",
    description:
      "Built the slotted-page layout and heap-file storage manager for CrustyDB, an academic relational database, along with the aggregate, hash join, and nested-loop join operators in its volcano-style execution engine. Built as part of CMSC 23500: Database Systems.",
  },
  {
    name: "Raft key-value store",
    stack: "Go, gRPC, Protocol Buffers",
    description:
      "A replicated key-value store built on a from-scratch Raft implementation covering leader election, log replication, and commit-index advancement. Built as part of CMSC 23380: Distributed Systems.",
  },
  {
    name: "Trace",
    stack: "Go, PostgreSQL, React, TypeScript, MCP, Docker",
    links: [{ label: "github", href: "https://github.com/johnruge/trace" }],
    description:
      "A self-hosted search engine for SEC filings, with a web page, a JSON API, and an MCP server for AI agents. It parses a plain-English question into a company, topic, and time period, fetches missing filings under a shared rate limit, and returns the exact figure or passage with a link to the filing.",
  },
  {
    name: "http-server",
    stack: "Go",
    links: [
      { label: "github", href: "https://github.com/johnruge/http-server-go" },
    ],
    description:
      "An HTTP/1.1 server built from scratch with persistent connections, static file serving, custom routing, and concurrent request handling.",
  },
  {
    name: "lzw-file-compressor",
    stack: "C",
    description:
      "A lossless Lempel-Ziv-Welch compression and decompression implementation. Built as part of CMSC 14400: Systems Programming II.",
  },
];
