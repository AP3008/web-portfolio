export interface Project {
  id: string;
  title: string;
  description: string;
  quote?: string;
  subtitle: string;
  award?: string;
  techStack: string[];
  repoOwner: string;
  repoName: string;
  devpostUrl?: string;
}

export const projects: Project[] = [
  {
    id: "janus",
    title: "Janus",
    description:
      "Token compression proxy for coding agents that all runs locally.",
    subtitle: "Built for GenAI Genesis | 2026",
    award: "1st in Google Sustainability Track",
    techStack: [
      "Rust",
      "Tokio",
      "Axum",
      "Ratatui",
      "tree-sitter",
      "fastembed",
      "Redis",
      "Docker",
    ],
    repoOwner: "AP3008",
    repoName: "Janus",
    devpostUrl: "https://devpost.com/software/janus-u9e3cl",
  },
  {
    id: "usplat-engine",
    title: "U Splat-Engine",
    description:
      "Pipeline to convert any YouTube video into 3D Explorable Worlds.",
    subtitle: "Built for Hack Western 13 | 2026",
    techStack: [
      "Web Extension",
      "CUDA",
      "PyTorch",
      "SAM3",
      "SMPL-X",
      "gsplat",
      "LaMa",
      "DepthAnything 3",
    ],
    repoOwner: "ejo6",
    repoName: "USplat-Engine",
    devpostUrl:
      "https://devpost.com/software/hackwestern13-project",
  },
  {
    id: "findmyprof",
    title: "FindMyProf",
    description:
      "A platform for undergraduate students to find research supervisors by automating the cold email process, making it easier for students to get in touch with professors.",
    subtitle: "Built for ConUHacks 10 | 2026",
    techStack: [
      "TypeScript",
      "Python",
      "FastAPI",
      "Web Scraping",
      "Next.js",
      "LangChain + LangGraph",
      "MongoDB",
    ],
    repoOwner: "garv130",
    repoName: "FindMyProf",
    devpostUrl: "https://devpost.com/software/findmyprof",
  },
  {
    id: "autonomy",
    title: "Autonomy",
    description:
      "Creates a local proxy server that allows you to edit all parts of your coding agents prompt before it gets upstreamed to the LLM's API, giving you full power over your prompt.",
    subtitle: "Built for BearHacks | 2026",
    techStack: [
      "FastAPI",
      "Backboard.io",
      "Gemma + Ollama",
      "VS Code Extension",
      "Websockets",
    ],
    repoOwner: "AP3008",
    repoName: "Autonomy",
    devpostUrl: "https://devpost.com/software/autonomy-v01xrt",
  },
  {
    id: "hackathon-skills",
    title: "hackathon-skills",
    description: "Skills that I use to build out projects for hackathons.",
    subtitle: "",
    techStack: ["Skills", "Bash", "Coding Agents", "Claude Code Plugin"],
    repoOwner: "AP3008",
    repoName: "hackathon-skills",
  },
  {
    id: "reflecta",
    title: "Reflecta",
    description:
      "A journaling platform that gives users detailed insights into their reflection progress.",
    subtitle: "Built for UofT Hacks 13 | 2026",
    techStack: ["TypeScript", "Next.js", "Supabase+Auth", "Gemini API"],
    repoOwner: "adit1110",
    repoName: "Reflecta",
    devpostUrl: "https://devpost.com/software/reflecto",
  },
  {
    id: "learningtofly",
    title: "Learning to Fly",
    description:
      "A repo focused on holding myself accountable to learning, and mini projects that I believe would be fun to build.",
    subtitle: "Ongoing",
    techStack: ["Check out the repo to see..."],
    repoOwner: "AP3008",
    repoName: "Learning-To-Fly",
  },
  {
    id: "bookey",
    title: "Bookey",
    description:
      "CLI tool that connects to your Google Calendar to display, add, and delete tasks and events.",
    subtitle: "",
    techStack: ["Python", "Google Calendar API"],
    repoOwner: "AP3008",
    repoName: "Bookey",
  },
  {
    id: "western-habitat-for-humanity-webpage",
    title: "Western Habitat For Humanity Webpage",
    description:
      "Created a webpage for Western's Chapter of Habitat for Humanity.",
    subtitle: "",
    techStack: ["Next.js", "TypeScript", "React"],
    repoOwner: "AP3008",
    repoName: "UWO-H4H-Webpage",
  },
  {
    id: "cityscope",
    title: "City Scope",
    description:
      "Looks at meeting minutes from the city of London, summarizes them into bullet points and a single paragraph. Then displays them onto a webpage where users can easily read past meeting minutes.",
    subtitle: "",
    techStack: [
      "Next.js",
      "TypeScript",
      "React",
      "Python",
      "Flask",
      "Selenium",
      "Beautiful Soup",
      "GitHub Actions",
    ],
    repoOwner: "AP3008",
    repoName: "CityScope",
  },
  {
    id: "receiptly",
    title: "Receiptly",
    description:
      "Uses OCR to read receipts and stores the information to then provide AI analytics based on spending habits.",
    subtitle: "WDS Mentorship Program",
    techStack: ["Next.js", "TypeScript", "React", "TesseractJS", "Groq Llama"],
    repoOwner: "lblommesteyn",
    repoName: "wds-reciepts",
  },
  {
    id: "accountability",
    title: "Accountability",
    description:
      "Rust CLI tool that helps the user record different metrics they want to keep track of locally.",
    subtitle: "",
    techStack: ["Rust", "Serde", "Clap"],
    repoOwner: "AP3008",
    repoName: "accountability",
  },
  {
    id: "web-portfolio",
    title: "Web Portfolio",
    description: "The website that you're on right now!",
    subtitle: "",
    techStack: ["Next.js", "TypeScript", "React", "Three.js", "Tailwind CSS"],
    repoOwner: "AP3008",
    repoName: "web-portfolio",
  },
  {
    id: "theia",
    title: "Theia",
    quote: '"Theia was regarded as the goddess from which all files proceeded"',
    description: "A TUI File explorer built in Go",
    subtitle: "",
    techStack: ["Golang", "Charm Bracelet", "TUI", "OS"],
    repoOwner: "AP3008",
    repoName: "Theia",
  },
  {
    id: "duolingo-streak-api",
    title: "Duolingo Streak API",
    description:
      "An API that returns the users duolingo streak, or an SVG of the users duolingo streak with a small design that they can use on websites or github README.",
    subtitle: "",
    techStack: ["Golang", "net/http", "REST API", "Vercel"],
    repoOwner: "AP3008",
    repoName: "Duolingo-Streak",
  },
  {
    id: "bmo",
    title: "BMO",
    description: "Agentic Desktop Assistant",
    subtitle: "",
    techStack: ["Tauri", "Rust", "React", "TypeScript", "TailwindCSS"],
    repoOwner: "AP3008",
    repoName: "BMO",
  },
  {
    id: "web-portfolio-api",
    title: "Web Portfolio API",
    description:
      "Backend for this webpage, storing the page views, colour matrix, etc.",
    subtitle: "",
    techStack: ["Golang", "net/http", "CRUD", "PostgreSQL", "Neon"],
    repoOwner: "AP3008",
    repoName: "web-portfolio-api",
  },
  {
    id: "argo-labs",
    title: "Argo Labs",
    description:
      "CNN model built from scratch to classify tumors in the brain based off MRI scans.",
    subtitle: "Built for DataQuest | 2026",
    techStack: [
      "Jupyter Notebook",
      "Google Colab",
      "PyTorch",
      "torchvision",
      "FastAPI",
      "Vite + React",
      "Three.js",
    ],
    repoOwner: "AP3008",
    repoName: "dataquest26",
  },
  {
    id: "school-projects",
    title: "School Projects",
    description:
      "Collection of my University projects made for classes at Western University.",
    subtitle: "",
    techStack: ["Java", "C", "DSA", "Swing", "Unit Tests"],
    repoOwner: "AP3008",
    repoName: "School-Projects",
  },
];

export const featuredIds = ["janus", "findmyprof", "usplat-engine"] as const;
