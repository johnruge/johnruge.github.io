export const name = "john rugemalila";

export const contactLinks = [
  { label: "email", href: "mailto:johnruge@uchicago.edu" },
  { label: "linkedin", href: "https://linkedin.com/in/john-rugemalila" },
];

type Experience = {
  org: string;
  href: string;
  role: string;
  place: string;
  date: string;
  logo: string;
  // Marks without their own background sit on a padded white tile.
  tile?: boolean;
  summary?: string;
  courses?: string[];
  paper?: string;
};

export const experience: Experience[] = [
  {
    org: "HubSpot",
    href: "https://www.hubspot.com",
    role: "Software engineer intern",
    place: "Boston, MA",
    date: "Jun – Aug 2026",
    logo: "/logos/hubspot.png",
    summary:
      "Built distributed data ingestion infrastructure, developing an async privacy review pipeline that leveraged the ingestion framework to process data and reliably coordinate downstream privacy review.",
  },
  {
    org: "Data for the Common Good",
    href: "https://commons.cri.uchicago.edu",
    role: "Software engineer intern",
    place: "Chicago, IL",
    date: "Jun – Aug 2025",
    logo: "/logos/d4cg.png",
    tile: true,
    summary:
      "Built GraphQL data pipelines and caching for pediatric cancer research datasets, reducing response times and repeated API calls.",
  },
  {
    org: "Computer Science Instructional Laboratory",
    href: "https://csil.cs.uchicago.edu",
    role: "Software developer",
    place: "Chicago, IL",
    date: "Mar 2024 – May 2026",
    logo: "/logos/csil.png",
    summary:
      "Led a team of six in developing SemaDoc, an AI-powered documentation tool, and led a team of five maintaining server operations for the CS Instructional Laboratory.",
  },
  {
    org: "Amyoli Internet Research Lab",
    href: "https://airlab.cs.uchicago.edu",
    role: "Research assistant",
    place: "Chicago, IL",
    date: "Seasonal",
    logo: "/logos/airlab.png",
    tile: true,
    summary:
      "Conducted human-computer interaction research at the UChicago AIR Lab.",
    paper: "https://dl.acm.org/doi/10.1145/3772318.3790503",
  },
  {
    org: "Chicago Booth School of Business",
    href: "https://www.chicagobooth.edu",
    role: "Teaching assistant",
    place: "Chicago, IL",
    date: "Seasonal",
    logo: "/logos/booth.svg",
    tile: true,
    courses: [
      "BUSN 32120: Data Analysis with Python and SQL",
      "BUSN 43100: AI Essentials",
    ],
  },
  {
    org: "UChicago Department of Computer Science",
    href: "https://cs.uchicago.edu",
    role: "Course staff (grading)",
    place: "Chicago, IL",
    date: "Seasonal",
    logo: "/logos/uchicago-cs.png",
    tile: true,
    courses: ["CMSC 23900: Data Visualization"],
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
    stack:
      "Python, FastAPI, PostgreSQL, React, TypeScript, Docker, ONNX Runtime, MCP",
    links: [
      { label: "live site", href: "https://appahelp.work" },
      { label: "github", href: "https://github.com/johnruge/appa" },
    ],
    description:
      "Built and deployed appa, a live job board for new grads and entry-level candidates, with 75,000+ open jobs from 1,700+ companies. Developed integrations with 30+ hiring systems that turn differently formatted postings into one searchable board, with filters for location, pay, field, etc. Built résumé matching that combines keyword search with embeddings from a small, self-hosted language model to rank every open job in under a second. Opened the board to AI agents through a read-only MCP server.",
  },
  {
    name: "Trace",
    stack: "Go, PostgreSQL, React, TypeScript, MCP, Docker, Caddy",
    links: [{ label: "github", href: "https://github.com/johnruge/trace" }],
    description:
      "Built Trace, an open-source search tool that gives AI agents, and people researching US public companies, the exact number or passage from an SEC filing with a link to check it. Wrote a rule-based engine in Go that turns a plain-English question into a company, topic, and time period, then finds the matching filings and pulls out the answer. Opened it to AI agents through an MCP server.",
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
