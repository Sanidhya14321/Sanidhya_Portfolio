export type FigureName =
  // From the Hairline package
  | "cabinet" | "keyboard" | "plug" | "relay" | "settle" | "slow" | "terminal"
  // Drawn for this site, in components/figures
  | "answer" | "citations" | "clapper" | "compass" | "debate" | "desk" | "green" | "microphone" | "mutants"
  | "network" | "paper" | "plugins" | "quiz" | "sources" | "stamp" | "ticket" | "timeline";

export type PortfolioProject = {
  id: string;
  title: string;
  description: string;
  field: string;
  /** Line drawing on the card and the project page. */
  figure: FigureName;
  tech: string[];
  status?: string;
  github: string;
  demo: string;
  howItWorks: string;
  highlights: { title: string; text: string }[];
  /** Screenshots, the most telling one first. */
  shots: { src: string; width: number; height: number; caption: string }[];
};

export const featuredProjects: PortfolioProject[] = [
  {
    id: "harvest",
    title: "Harvest",
    field: "Agentic AI",
    figure: "terminal",
    description:
      "An AI coding agent for the terminal, with language servers, debugging, session management and coordinated subagents in one workspace.",
    tech: ["TypeScript", "Rust", "Bun", "N-API", "LSP", "Git"],
    status: "Open source",
    github: "https://github.com/Sanidhya14321/harvest",
    demo: "",
    howItWorks:
      "Harvest works with several model providers and runs on macOS, Linux and Windows. A Rust core handles search, syntax analysis, terminal processes and patching. It is MIT licensed and built with two other contributors.",
    highlights: [
      { title: "Tests must really run", text: "Checks have to run against the modified files, and Git has to show that the work moved forward." },
      { title: "Remembers what matters", text: "When a long session is compacted, active diffs, test records and code symbols are kept, using a local BM25 index with no external embeddings." },
      { title: "Works in parallel", text: "Subagents work in isolated worktrees and return typed results." },
    ],
    shots: [],
  },
  {
    id: "linkiq",
    title: "LinkIQ",
    field: "LLMs & RAG",
    figure: "sources",
    description:
      "Connect databases, files, REST and GraphQL APIs and MCP servers, then ask any of them, or all of them together, in plain English.",
    tech: ["Python", "FastAPI", "PostgreSQL", "MCP", "GraphQL", "Superlinked SIE"],
    github: "https://github.com/Sanidhya14321/LinkIQ",
    demo: "",
    howItWorks:
      "LinkIQ picks the right source, fills its inputs only from the question, and combines results across sources. It runs on small models through Superlinked SIE, in the cloud or on your own machine.",
    highlights: [
      { title: "Shows its working", text: "Every answer comes with the SQL or the tool call that produced it." },
      { title: "Read-only by default", text: "Databases are never written to. A tool that changes data needs an owner to enable it and a person to confirm every call." },
      { title: "Finds the links", text: "It spots connections between sources from the values themselves and can merge them into datasets for machine learning." },
      { title: "Learns from corrections", text: "When an answer is wrong, a person can say why and get a tested, versioned fix." },
    ],
    shots: [
      { src: "/projects/linkiq-3.jpg", width: 1600, height: 1000, caption: "One question answered from two sources: city prices and the exchange rate" },
      { src: "/projects/linkiq-2.jpg", width: 1600, height: 1000, caption: "An unclear question gets options to choose from, not a guess" },
      { src: "/projects/linkiq-1.jpg", width: 1600, height: 1000, caption: "The workspace, with every connected source in one list" },
    ],
  },
  {
    id: "evalcore",
    title: "EvalCore",
    field: "ML & Evaluation",
    figure: "plugins",
    description:
      "An evaluation service that decides whether an AI application is good enough to ship. One core, with a plugin for each kind of app.",
    tech: ["Python", "FastAPI", "TypeScript", "Docker", "GitHub Actions"],
    status: "Deployed",
    github: "https://github.com/Sanidhya14321/pluggable-evaluation-service",
    demo: "https://evalcore-web.vercel.app/",
    howItWorks:
      "A plugin brings a connector that calls the target and the checks that judge what came back. Adding one needs no edits to the core. Plugins cover RAG bots, tabular classifiers and scoped chatbots.",
    highlights: [
      { title: "Four honest verdicts", text: "Pass, fail, not applicable and error. An error counts as a failure, and a missing value never counts as zero." },
      { title: "Frozen test sets", text: "Sets are frozen, hashed and reviewed before a run can certify against them." },
      { title: "Traceable failures", text: "Each failing check links to the failing case, its input and the raw response." },
    ],
    shots: [
      { src: "/projects/evalcore-1.jpg", width: 1600, height: 1000, caption: "The home page asks the one question the service answers" },
      { src: "/projects/evalcore-2.jpg", width: 1600, height: 1000, caption: "Six ways in, from reading a verdict to adding a new kind of application" },
    ],
  },
  {
    id: "crmind",
    title: "CRMind",
    field: "LLMs & RAG",
    figure: "citations",
    description:
      "A retrieval system for company research. Agents find leads and write account briefs from crawled sources, and attach the evidence they used.",
    tech: ["Python", "LangGraph", "FastAPI", "pgvector", "FastEmbed", "PostgreSQL", "Groq API", "Redis"],
    github: "https://github.com/Sanidhya14321/Search-Gateway",
    demo: "https://search-gateway-tau.vercel.app/",
    howItWorks:
      "CRMind first matches a name to one company or person. It then runs vector and keyword search over the crawled text, merges both lists with reciprocal rank fusion, and gives the best passages to a LangGraph agent.",
    highlights: [
      { title: "Hybrid retrieval", text: "Embeddings in pgvector and PostgreSQL full-text search are fused, so exact names and loose descriptions both work." },
      { title: "Ranks by more than similarity", text: "The final score weighs semantic match with freshness, source trust and authority." },
      { title: "Says when it does not know", text: "With no evidence, the research agent returns an explicit degraded result, and facts without a citation raise a warning." },
      { title: "Five agent workflows", text: "Lead finding, account briefs, enrichment, research and operations debugging." },
    ],
    shots: [
      { src: "/projects/crmind-1.jpg", width: 1600, height: 1000, caption: "The home page, with the scoring signals and the retrieval steps" },
    ],
  },
  {
    id: "goharness",
    title: "GoHarness",
    field: "Agentic AI",
    figure: "stamp",
    description:
      "A local-first coding agent in one Go binary: terminal UI, headless CLI, local HTTP API and an editor adapter.",
    tech: ["Go", "MCP", "LSP", "ACP", "Landlock"],
    status: "Released",
    github: "https://github.com/Sanidhya14321/goh",
    demo: "https://goh-website-three.vercel.app/",
    howItWorks:
      "GoHarness works with a ChatGPT sign-in, OpenAI, Anthropic and any OpenAI-compatible endpoint. Sessions live in a crash-safe journal, so they can be resumed, forked and rewound. A desktop beta bundles the same engine.",
    highlights: [
      { title: "A verdict on every run", text: "Each run ends as verified, unverified, no changes or failed verification." },
      { title: "Limits the model cannot lift", text: "Approvals, folder access levels and a shell sandbox are enforced outside the model." },
      { title: "Measured honestly", text: "goh-bench grades runs against hidden tests in a clean copy and counts every false claim of success." },
    ],
    shots: [
      { src: "/projects/goh-1.jpg", width: 1240, height: 868, caption: "A session in the terminal, with the edit and its verification" },
      { src: "/projects/goh-2.jpg", width: 1240, height: 868, caption: "The agent waits for approval before it touches a file" },
      { src: "/projects/goh-3.jpg", width: 1240, height: 868, caption: "The command palette" },
      { src: "/projects/goh-4.jpg", width: 1600, height: 1000, caption: "The project website" },
    ],
  },
  {
    id: "ai-mastery-hub",
    title: "AI Mastery Hub",
    field: "ML & Evaluation",
    figure: "network",
    description:
      "An interactive course in machine learning and deep learning, from gradient descent to transformers, with visual models you can change.",
    tech: ["TypeScript", "React", "Three.js", "Recharts", "KaTeX", "Gemini API"],
    status: "Live",
    github: "https://github.com/Sanidhya14321/ML_Docs",
    demo: "https://ml-docs-eight.vercel.app/",
    howItWorks:
      "Each topic pairs the maths with a visual and example code. The clustering and dimensionality lessons compute their results in the browser as you move the controls. The neural network lessons are animated explanations, and the project lab simulates its Python console.",
    highlights: [
      { title: "Deep learning, drawn", text: "Perceptrons, backpropagation, convolutions, LSTMs, embeddings and transformer attention." },
      { title: "Algorithms you can poke", text: "K-means, DBSCAN and PCA are written from scratch in TypeScript." },
      { title: "Beyond supervised learning", text: "Covers bandits, Q-learning, policy gradients and actor-critic methods." },
    ],
    shots: [
      { src: "/projects/mlhub-1.jpg", width: 1600, height: 1000, caption: "K-means clustering, recomputed as you change the number of clusters" },
      { src: "/projects/mlhub-2.jpg", width: 1600, height: 1000, caption: "The attention lesson: query, key and value" },
      { src: "/projects/mlhub-3.jpg", width: 1600, height: 1000, caption: "The course dashboard" },
    ],
  },
];

export const allProjects: PortfolioProject[] = [
  {
    id: "synapseiq",
    title: "SynapseIQ",
    field: "LLMs & RAG",
    figure: "answer",
    description:
      "Ask a PostgreSQL database a question in plain English and get the number, a chart, the exact SQL and the access rules behind it.",
    tech: ["Python", "PostgreSQL", "MCP", "JavaScript", "Docker"],
    github: "https://github.com/Sanidhya14321/synapseiq",
    demo: "",
    howItWorks:
      "Every connected database gets its own MCP server, so the same governed data works inside Claude, Cursor or any MCP client. Built on the 2nd Brain Labs Synapse CLI.",
    highlights: [
      { title: "Trace any number", text: "Hover a figure to see the table, the call and the access that produced it." },
      { title: "Private stays private", text: "Personal columns are withheld automatically, and each person sees only the rows they are allowed to." },
      { title: "Asks when unsure", text: "Unclear questions return one-click options that are checked to be answerable." },
    ],
    shots: [
      { src: "/projects/synapseiq-1.jpg", width: 1440, height: 985, caption: "A question answered with a chart, a table and the statement behind it" },
      { src: "/projects/synapseiq-2.jpg", width: 1180, height: 900, caption: "The access rule that shaped the answer is shown with it" },
    ],
  },
  {
    id: "DataPipeline",
    title: "Real-Time Web Data Ingestion Pipeline",
    field: "LLMs & RAG",
    figure: "slow",
    description:
      "A financial data pipeline that collects content from many sources, enriches it with language models and makes it searchable by meaning.",
    tech: ["Python", "FastAPI", "Apache Kafka", "PostgreSQL", "Qdrant", "Redis", "Groq API", "Docker", "Kubernetes", "React", "Vite"],
    status: "In Development",
    github: "https://github.com/Sanidhya14321/data-pipeline",
    demo: "https://data-pipeline-one.vercel.app/",
    howItWorks:
      "Connectors fetch from each source every five minutes, drop duplicates and send the rest to Kafka. A worker checks quality, classifies, extracts entities and summarises, then stores the result in PostgreSQL and indexes it in Qdrant.",
    highlights: [
      { title: "Many sources, one stream", text: "RSS feeds, SEC EDGAR and news APIs all arrive through the same Kafka topics." },
      { title: "Enriched on the way in", text: "Automated Groq summarisation raised processing throughput by 40%." },
      { title: "Keeps answering", text: "If vector search is unavailable, it falls back to Groq and live web scraping." },
    ],
    shots: [
      { src: "/data-pipeline/5.png", width: 1901, height: 963, caption: "Semantic search results, each with its source" },
      { src: "/data-pipeline/4.png", width: 1901, height: 963, caption: "The production dashboard, with system health and connectors" },
      { src: "/data-pipeline/1.png", width: 1901, height: 963, caption: "The home page" },
      { src: "/data-pipeline/3.png", width: 1901, height: 963, caption: "What the platform offers" },
    ],
  },
  {
    id: "debate-app",
    title: "Debate App",
    field: "LLMs & RAG",
    figure: "debate",
    description:
      "A live debate arena where an AI judge scores each argument as it is made, with tournaments and a leaderboard.",
    tech: ["Next.js", "TypeScript", "Socket.IO", "Express", "PostgreSQL", "LangChain", "Groq API"],
    status: "Deployed",
    github: "https://github.com/Sanidhya14321/Debate-App-1",
    demo: "https://debate-app-1.vercel.app/",
    howItWorks:
      "Two people argue in real time over WebSockets. A judge built on Groq and LangChain scores clarity, sentiment and vocabulary, and a local fallback takes over if the model cannot be reached.",
    highlights: [
      { title: "Scored as you speak", text: "Every argument gets a score and feedback the moment it is submitted." },
      { title: "Made for competition", text: "Tournaments with brackets, a global leaderboard, badges and debate history." },
      { title: "Built to grow", text: "Designed to support more than 1,000 people at once." },
    ],
    shots: [
      { src: "/Debate-App/main.png", width: 1915, height: 950, caption: "The home page, with a live view of the arena" },
    ],
  },
  {
    id: "career-compass",
    title: "CareerCompass",
    field: "LLMs & RAG",
    figure: "compass",
    description:
      "A career guidance site: take an AI assessment, explore career paths and get counselling in one place.",
    tech: ["React", "Express", "MongoDB", "Firebase", "OpenAI API", "Framer Motion"],
    github: "https://github.com/Sanidhya14321/CareerCompass",
    demo: "",
    howItWorks:
      "You answer an assessment about your skills and interests, and the site suggests paths to explore. Each one leads to learning resources and to a counsellor if you want to talk it through.",
    highlights: [
      { title: "Starts with you", text: "An AI assessment turns skills and interests into suggested directions." },
      { title: "Hundreds of paths", text: "Browse careers by industry, with learning resources for each." },
      { title: "People, too", text: "Counselling sits next to the automated advice." },
    ],
    shots: [
      { src: "/CareerCompass/1.png", width: 1904, height: 960, caption: "The home page, with the ways to start exploring" },
    ],
  },
  {
    id: "undertone",
    title: "Undertone",
    field: "AI Media",
    figure: "microphone",
    description:
      "A voice studio and browser companion for Fish Audio: direct speech, cast dialogue, clone a permitted voice and export subtitles.",
    tech: ["Next.js", "TypeScript", "Fish Audio API", "IndexedDB", "Chrome Extension"],
    status: "Public beta",
    github: "https://github.com/Sanidhya14321/undertone",
    demo: "https://undertone.vercel.app/",
    howItWorks:
      "Undertone is an independent project and runs on your own Fish Audio key. Translation happens on the device with the browser's built-in APIs, so it needs no extra key and no cloud fallback.",
    highlights: [
      { title: "Cast a conversation", text: "Generates multi-speaker dialogue and exports MP3, WAV and Opus." },
      { title: "Turn speech into subtitles", text: "Recordings become TXT, SRT or VTT, with optional speaker turns." },
      { title: "Comes along in the browser", text: "The extension translates or reads any selected text from a side panel." },
    ],
    shots: [
      { src: "/projects/undertone-1.jpg", width: 1265, height: 712, caption: "The voice studio, with delivery directions written in the script" },
      { src: "/projects/undertone-2.jpg", width: 1600, height: 1000, caption: "The landing page" },
    ],
  },
  {
    id: "video-forge",
    title: "Video Forge",
    field: "Agentic AI",
    figure: "clapper",
    description:
      "A plugin that teaches Claude Code and Codex to write short films in code, then renders them locally with Remotion and FFmpeg.",
    tech: ["TypeScript", "Python", "Remotion", "FFmpeg", "Claude Code", "Codex"],
    status: "Open source",
    github: "https://github.com/Sanidhya14321/video-forge",
    demo: "",
    howItWorks:
      "The agent writes React with HTML, SVG, Canvas and WebGL layers, and everything stays editable. Each reference explains one motion mechanism, its timing and how it can fail.",
    highlights: [
      { title: "Nine shared skills", text: "They cover directing, setup, planning and review." },
      { title: "Examples to take apart", text: "Six motion studies and a complete example film ship as editable projects." },
      { title: "Fits your agent", text: "Installs in Claude Code, Codex and other hosts that support agent skills." },
    ],
    shots: [],
  },
  {
    id: "cueframe",
    title: "Cueframe",
    field: "AI Media",
    figure: "timeline",
    description:
      "A video studio built on Remotion. Browse animation clips, edit them on a multi-track timeline and export finished video.",
    tech: ["TypeScript", "Next.js", "Remotion", "Bun", "MCP", "Whisper"],
    github: "https://github.com/Sanidhya14321/cueframe",
    demo: "",
    howItWorks:
      "Projects are stored as files on your machine. The editor builds its property panels from each clip's schema, and MCP tools let an agent create, edit and render projects. Built by a team of two.",
    highlights: [
      { title: "Export anywhere", text: "Renders MP4 or WebM in the browser, or locally at full quality." },
      { title: "Speech built in", text: "Transcribes locally with Whisper and adds optional voiceover." },
      { title: "Edit by asking", text: "A project chat edits the open video through any OpenAI-compatible provider." },
    ],
    shots: [
      { src: "/projects/cueframe-1.jpg", width: 1600, height: 754, caption: "The editor, with the preview above a multi-track timeline" },
      { src: "/projects/cueframe-3.jpg", width: 1280, height: 905, caption: "Animation controls built from the clip's own schema" },
      { src: "/projects/cueframe-2.jpg", width: 1280, height: 905, caption: "Exporting a project from the editor" },
    ],
  },
  {
    id: "oasis",
    title: "Oasis",
    field: "Systems",
    figure: "mutants",
    description:
      "An open-source mutation testing framework that evaluates the semantic quality of Terraform and OpenTofu test assertions.",
    tech: ["Python", "Terraform", "OpenTofu", "Docker", "GitHub Actions"],
    github: "https://github.com/DegenerateUSER/Oasis",
    demo: "",
    howItWorks:
      "Oasis makes one small, logical change at a time to a Terraform configuration, then runs the test suite against it. If the tests still pass, they missed a real fault. Git restores the original after each run.",
    highlights: [
      { title: "Twelve kinds of fault", text: "An AST parser and 12 mutation operators cover Terraform and OpenTofu configurations." },
      { title: "Tried on real code", text: "Across 23 public repositories, tests caught 24.9% of the 177 faults that could be scored." },
      { title: "Leaves no trace", text: "Every run restores the working tree, and the command line tool updates itself." },
    ],
    shots: [],
  },
  {
    id: "QuestionFlow",
    title: "QuestionFlow",
    field: "Web Development",
    figure: "quiz",
    description:
      "A computer science assessment platform. Take curated quizzes, publish your own, generate questions with AI and review your progress.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma ORM", "Groq API"],
    status: "Live",
    github: "https://github.com/Sanidhya14321/questionflow",
    demo: "https://questionflow.vercel.app/",
    howItWorks:
      "Full questions load only when you open an assessment, so the library stays quick to browse. Results are saved to your account, with every answer open to review and a retake one click away.",
    highlights: [
      { title: "Scores you can trust", text: "They are recalculated on the server, and submission IDs prevent duplicate results on a retry." },
      { title: "Questions on demand", text: "Generates assessments by topic, difficulty and question count through Groq." },
      { title: "Comfortable for everyone", text: "Light, dark and high-contrast themes, with reduced-motion support." },
    ],
    shots: [
      { src: "/projects/questionflow-1.jpg", width: 1600, height: 1000, caption: "The landing page, with a question you can play straight away" },
    ],
  },
  {
    id: "battle-golf",
    title: "Battle Golf",
    field: "Web Development",
    figure: "green",
    description:
      "A desktop browser golf brawler. Up to eight players swing at the same time across three holes.",
    tech: ["TypeScript", "React", "Three.js", "Rapier", "Colyseus", "Blender"],
    github: "https://github.com/Sanidhya14321/battle-golf",
    demo: "",
    howItWorks:
      "Physics runs at 60 Hz on the server and snapshots go out at 20 Hz. The client predicts the local golfer and replays inputs once the server confirms them.",
    highlights: [
      { title: "Always a full game", text: "Public and private parties, with bots filling empty places." },
      { title: "Hard to cheat", text: "The server measures the charge time, so a client cannot fake a stronger shot." },
      { title: "Six items", text: "Homing rockets, landmines, freeze bombs, shields, spring boots and coffee boosts." },
    ],
    shots: [],
  },
  {
    id: "cs-assessment",
    title: "CS-Assessment",
    field: "Web Development",
    figure: "paper",
    description:
      "An online assessment platform for computer science students, and the project that later became QuestionFlow.",
    tech: ["Next", "Nextauth", "MongoDB", "Tailwind CSS", "Typescript", "Bcrypt.js", "Framer Motion"],
    github: "https://github.com/Sanidhya14321/assessment-2",
    demo: "",
    howItWorks:
      "Students sign in, pick a category and take a quiz. Results are saved to their profile, and an admin area shows how each assessment is doing.",
    highlights: [
      { title: "Secure accounts", text: "Sign-in through NextAuth, with passwords hashed by bcrypt." },
      { title: "Quizzes and rankings", text: "Create and manage quizzes, then compare results on a leaderboard." },
      { title: "Smooth to use", text: "A responsive interface built with Tailwind CSS and Framer Motion." },
    ],
    shots: [
      { src: "/project7.png", width: 1889, height: 947, caption: "The home page and its categories" },
    ],
  },
  {
    id: "spark",
    title: "SPARK",
    field: "Web Development",
    figure: "ticket",
    description:
      "A community platform for students and professionals, with events, projects, internships and problem statements to work on together.",
    tech: ["React", "Redux Toolkit", "Express", "MongoDB", "Firebase", "Cloudinary", "Tailwind CSS"],
    status: "Under Maintenance",
    github: "https://github.com/Sanidhya14321/SPARK",
    demo: "",
    howItWorks:
      "Communities publish events, projects and openings, and members sign up from one account. Organisers manage everything from an admin area.",
    highlights: [
      { title: "Registrations at scale", text: "Handled more than 15,000 event registrations." },
      { title: "Keeps people informed", text: "Automated email campaigns and notifications." },
      { title: "Shows what worked", text: "An analytics dashboard for organisers." },
    ],
    shots: [
      { src: "/project8.png", width: 1889, height: 949, caption: "The home page" },
    ],
  },
];

/** Every project, featured first. */
export const projects = [...featuredProjects, ...allProjects];

/* ═══════════════════════════════════════════════════════════════════════════
   3. EVENTS & TALKS (Community Archives / Keynotes / Hackathons)
   ───────────────────────────────────────────────────────────────────────────
   Used by: 
   - components/sections/EventsSection.tsx
   - components/ui/connoisseur-stack-interactor.tsx
   
   Properties:
   - num: "01", "02", ... (Index label shown in the list & archive card)
   - name: Event name (Uppercase title)
   - clipId: Architectural GSAP SVG mask pattern. Available geometric presets:
       • "clip-bento"    (Bento architectural matrix)
       • "clip-quadrant" (Quadrant matrix with accent pillars)
       • "clip-matrix"   (3x3 high-visibility grid)
       • "clip-portal"   (Architectural triptych with panoramic hero)
       • "clip-prisms"   (Modernist 4-column slices)
   - image: Image path from public directory (e.g. "/my_pics/...")
   - role: Role badge (e.g. "ORGANIZER & HOST", "HEAD OF TECH & JURY", etc.)
   - date: Year / Timeline (e.g. "2024", "2023")
   - location: Venue or City (e.g. "NEW DELHI", "MSIT CAMPUS")
   - description: Editorial archive summary of the event
   ═══════════════════════════════════════════════════════════════════════════ */
export type PortfolioEvent = {
  num: string;
  name: string;
  clipId: "clip-bento" | "clip-quadrant" | "clip-matrix" | "clip-portal" | "clip-prisms" | string;
  image: string;
  role: string;
  date: string;
  location: string;
  description: string;
};

export const eventsData: PortfolioEvent[] = [
  {
    num: "01",
    name: "KAGGLE DAYS",
    clipId: "clip-matrix",
    image: "/my_pics/Kaggle-days_Meetup.jpeg",
    role: "ORGANIZER",
    date: "2025",
    location: "GTBIT, DELHI",
    description: "Hands-on machine learning masterclass covering competitive Kaggle pipelines, feature engineering, and model evaluation."
  },
  {
    num: "02",
    name: "GEEK ROOM 3.0",
    clipId: "clip-quadrant",
    image: "/my_pics/GR-Meetup-3.0.jpeg",
    role: "ORGANIZER",
    date: "2026",
    location: "NAGARRO, NOIDA",
    description: "Large-scale developer community summit bringing together 800+ builders for deep dives into modern AI and systems architecture."
  },
  {
    num: "03",
    name: "HACKSMART 2026",
    clipId: "clip-portal",
    image: "/my_pics/hacksmart.jpeg",
    role: "ORGANIZER & MENTOR",
    date: "2026",
    location: "BATTERY SMART OFFICE, GURUGRAM",
    description: "36-hour AI hackathon sprint driving technical evaluation, architecture mentorship, and live judging for 100+ submitted projects."
  },
  {
    num: "04",
    name: "BUILD-UP IDEATHON",
    clipId: "clip-bento",
    image: "/my_pics/Build-Up_Ideathon.jpeg",
    role: "ORGANIZER & HOST",
    date: "2026",
    location: "MSIT, DELHI",
    description: "Organized an Ideathon featuring a Microsoft guest speaker with 100+ participants."
  },
  {
    num: "05",
    name: "GEEK ROOM 2.0",
    clipId: "clip-prisms",
    image: "/my_pics/GR-Meetup-2.0.jpeg",
    role: "ORGANIZER",
    date: "2025",
    location: "MICROSOFT OFFICE, GURUGRAM",
    description: "Community summit fostering open-source collaboration, full-stack workshops, and tech networking across university campuses."
  },
];

/* ═══════════════════════════════════════════════════════════════════════════
   4. CORE PROFILE & BIO
   ───────────────────────────────────────────────────────────────────────────
   Used across Hero, About, Experience, Navigation, and Footer sections.
   ═══════════════════════════════════════════════════════════════════════════ */
export const portfolioData = {
  name: "Sanidhya Vats",
  title: "AI & Machine Learning Engineer",
  email: "sanidhya14321@gmail.com",
  github: "https://github.com/Sanidhya14321",
  linkedin: "https://www.linkedin.com/in/sanidhya-vats-9344522b7/",

  about: {
    narrative: `I'm an AI and machine learning engineer studying Computer Science at Maharaja Surajmal Institute of Technology. I build agents and language model systems that show their work. Harvest and GoHarness are coding agents that check their own changes. LinkIQ and CRMind answer questions from real sources and show the evidence. EvalCore tests whether an AI application is ready to ship. At Square Educations I built an LLM career recommendation engine with NLP classifiers. I also teach: AI Mastery Hub explains deep learning visually, and I've mentored 50+ students in AI and development.`,
  },

  experience: [
    {
      title: "AI Engineer",
      company: "Square Educations",
      period: "Jan. 2026 - Mar. 2026",
      description: "Built an LLM recommendation engine using NLP classifiers on aptitude and reasoning data to generate tailored career trajectories.",
      impact: "Raised Pytest coverage from 65% to 85% and reduced deployment time by 20% through automated CI/CD",
      tech: ["LLMs", "NLP", "Python", "Pytest", "CI/CD"],
    },
    {
      title: "Growth & Operations Engineer",
      company: "Geek Room",
      period: "Aug. 2026 - Present",
      description: "Managed community network expansion across regional groups and built event websites and registration flows that converted outreach into signups.",
      impact: "Coordinated regional community growth and maintained event registration infrastructure",
      tech: ["Web Development", "Community Operations", "Registration Flows"],
    },
    {
      title: "Head of Development",
      company: "GDG-MSIT",
      period: "2024 - Present",
      description:
        "Leading developer community initiatives, organizing technical workshops and large-scale hackathons focused on Google technologies and modern development practices.",
      impact: "Established an active developer community with regular technical sessions and major events",
      tech: ["Flutter", "Firebase", "Google Cloud", "TensorFlow"],
    },
    {
      title: "Full Stack Developer Intern",
      company: "Suntora Industries",
      period: "Recent",
      description:
        "Developed and deployed a production-ready Invoice Manager application. Managed the complete software development lifecycle, integrating robust features for authentication, client and expense management, invoicing, and analytics.",
      impact: "Shipped a comprehensive internal tool that streamlined invoicing and expense tracking processes",
      tech: ["Next.js", "Node.js", "MongoDB", "Redux Toolkit", "NextAuth", "JWT", "Bcryptjs"],
    },
    {
      title: "Hackathon Organizer",
      company: "Hack GeekRoom, Code Cubicle 5.0 & HackAvensis 2024",
      period: "2024 - 2026",
      description:
        "Orchestrated multiple large-scale technical hackathons, managing technical infrastructure, participant experience, and cross-team coordination.",
      impact: "Successfully hosted thousands of developers, facilitating networking, mentorship, and project building",
      tech: ["Event Management", "Technical Operations", "Community Building"],
    },
  ],

  education: {
    degree: "Bachelor of Technology in Computer Science",
    institution: "Maharaja Surajmal Institute of Technology (MSIT)",
    period: "2023 - 2027",
    achievements: [
      "Focus on AI/ML, Software Engineering, and Systems Design",
      "Active participant in technical clubs and hackathons",
    ],
  },

  skills: {
    "Agents & LLMs": [
      { name: "LLMs" },
      { name: "LangGraph" },
      { name: "LangChain" },
      { name: "MCP" },
      { name: "RAG" },
      { name: "Prompt Engineering" },
      { name: "OpenAI API" },
      { name: "Google Gemini API" },
      { name: "Groq API" },
    ],
    "Machine Learning & Deep Learning": [
      { name: "PyTorch" },
      { name: "TensorFlow" },
      { name: "Transformers" },
      { name: "Hugging Face" },
      { name: "Scikit-learn" },
      { name: "NumPy" },
      { name: "Pandas" },
      { name: "NLP" },
      { name: "Ensemble Learning" },
    ],
    "Data & Retrieval": [
      { name: "Vector Databases" },
      { name: "Qdrant" },
      { name: "pgvector" },
      { name: "Apache Kafka" },
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "MySQL" },
      { name: "Redis" },
      { name: "Supabase" },
      { name: "Firebase" },
    ],
    "MLOps & Infrastructure": [
      { name: "Docker" },
      { name: "Kubernetes" },
      { name: "AWS" },
      { name: "GitHub Actions" },
      { name: "CI/CD" },
      { name: "Pytest" },
      { name: "Vercel" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "Postman" },
    ],
    "Languages & Systems": [
      { name: "Python" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "Go" },
      { name: "Rust" },
      { name: "C" },
      { name: "C++" },
      { name: "Java" },
      { name: "Operating Systems" },
      { name: "Networking" },
    ],
    "Backend & Web": [
      { name: "FastAPI" },
      { name: "Flask" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "Socket.IO" },
      { name: "RESTful APIs" },
      { name: "Prisma ORM" },
      { name: "Next.js" },
      { name: "React.js" },
      { name: "Tailwind CSS" },
      { name: "Redux.js" },
      { name: "Framer Motion" },
      { name: "Three.js" },
    ],
  },

  pillars: [
    { figure: "relay", title: "Agentic AI", desc: "Coding agents, tool use and multi-step workflows, with checks the model cannot skip.", tech: ["MCP", "LangGraph", "LSP", "Subagents"] },
    { figure: "citations", title: "LLMs and RAG", desc: "Answers grounded in databases and documents, with the source or the SQL attached.", tech: ["pgvector", "Qdrant", "LangChain", "Text to SQL"] },
    { figure: "network", title: "Machine learning", desc: "Deep learning and classical models, from the maths to a working explanation.", tech: ["PyTorch", "Transformers", "Hugging Face", "Scikit-learn"] },
    { figure: "cabinet", title: "Evaluation and MLOps", desc: "Frozen test sets, streaming data and automated releases for AI in production.", tech: ["Pytest", "Docker", "Kafka", "GitHub Actions"] },
  ] satisfies { figure: FigureName; title: string; desc: string; tech: string[] }[],

  featuredProjects,
  allprojects: allProjects,
  allProjects,
  events: eventsData,

  achievements: [
    "Mentored 50+ students in AI and full-stack development, moderated 5+ hackathons, and interviewed and onboarded 250+ society members",
    "Mentored HackAvensis 2026, Innovortex 3.0 2025, Innerve Hackathon 2026, and SIH 2026 Internal Round",
    "Organized AI Oriented BatterySmart Hackathon 2026, Hack GeekRoom 2026, CodeKshetra 2.0, and Trackshift Hackathon 2026",
    "Organized Build-UP Ideathon 2026 with a Microsoft guest speaker and 100+ participants, the Code-Cubicle Hackathon Series, and Kaggle-Days Meetup 2025",
  ],

  social: {
    github: "https://github.com/Sanidhya14321",
    linkedin: "https://www.linkedin.com/in/sanidhya-vats-9344522b7/",
    twitter: "",
    email: "sanidhya14321@gmail.com",
  },
};