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
  description: string[];
};

export const projects: Project[] = [
  {
    name: "appa",
    stack: "Python, FastAPI, PostgreSQL, React, TypeScript, Docker, Caddy",
    links: [
      { label: "live site", href: "https://appahelp.work" },
      { label: "github", href: "https://github.com/johnruge/appa" },
    ],
    description: [
      "A job board for people starting out. It reads employers’ own boards across more than 30 hiring systems, including Greenhouse, Lever, Ashby, and Workday, and shows what was posted today or in the last few days. Every job is tagged by level, years of experience asked, visa sponsorship, pay, and more, and links straight to the employer’s page. No login needed.",
      "The tags come from written rules, not AI: each is set only when the posting says so plainly, and keeps the sentence it was read from. Their accuracy is tested against 540 postings labeled by hand. Search handles typos and short forms, so “FDE” finds Forward Deployed Engineer.",
    ],
  },
  {
    name: "Trace",
    stack: "Go, PostgreSQL, React, TypeScript, MCP, Docker",
    links: [
      { label: "demo", href: "https://trace-filings.vercel.app" },
      { label: "github", href: "https://github.com/johnruge/trace" },
    ],
    description: [
      "A search tool for SEC filings, for you and your AI agents. Ask something like “Microsoft earnings last quarter” or “Nvidia guidance” and it points to the exact figure or passage in the exact filing. Agents can use it through an MCP server or a web API.",
      "There is no AI inside: rules work out the company, topic, and time, then find the place in the filing. Reported figures come with the same period a year earlier and are checked against the company’s earnings release, and anything it couldn’t find is listed as missing. It runs on your own computer, and the demo shows real saved answers.",
    ],
  },
  {
    name: "spotmv",
    stack: "TypeScript, Next.js, React, Spotify Web API",
    links: [
      { label: "demo", href: "https://spotmv.vercel.app/demo" },
      { label: "github", href: "https://github.com/johnruge/spotmv" },
    ],
    description: [
      "A web app that moves every song by an artist from one Spotify playlist to another in one drag. Open up to six playlists side by side, gather an artist’s songs from your whole library, sort, remove duplicates, and compare two playlists.",
      "Nothing is saved until you’ve reviewed the changes, and you can undo them afterwards. Songs are added to the new playlist before they leave the old one, so a failure halfway never loses a song. The demo uses mock playlists; to edit your own, you run it on your computer with your own Spotify app.",
    ],
  },
  {
    name: "CrustyDB",
    stack: "Rust",
    description: [
      "Built the slotted-page layout and heap-file storage manager for CrustyDB, an academic relational database, along with the aggregate, hash join, and nested-loop join operators in its volcano-style execution engine. Built as part of CMSC 23500: Database Systems.",
    ],
  },
  {
    name: "Raft key-value store",
    stack: "Go, gRPC, Protocol Buffers",
    description: [
      "A replicated key-value store built on a from-scratch Raft implementation covering leader election, log replication, and commit-index advancement. Built as part of CMSC 23380: Distributed Systems.",
    ],
  },
  {
    name: "http-server",
    stack: "Go",
    links: [
      { label: "github", href: "https://github.com/johnruge/http-server-go" },
    ],
    description: [
      "An HTTP/1.1 server built from scratch with persistent connections, static file serving, custom routing, and concurrent request handling.",
    ],
  },
  {
    name: "lzw-file-compressor",
    stack: "C",
    description: [
      "A lossless Lempel-Ziv-Welch compression and decompression implementation. Built as part of CMSC 14400: Systems Programming II.",
    ],
  },
];
