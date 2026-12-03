/**
 * Single source of truth for every piece of personal content on the site.
 * Edit this file to update the portfolio; components only render what is here.
 */

/**
 * Public URL of the deployed site, used for the canonical link, sitemap and social previews.
 * Set NEXT_PUBLIC_SITE_URL when deploying; on Vercel the production domain is picked up automatically.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const profile = {
  name: "Ahmad Bouzid",
  firstName: "Ahmad",
  lastName: "Bouzid",
  title: "Data & AI Engineer",
  subtitle: "Final-year engineering student · INSAT",
  location: "Tunis, Tunisia",
  availability: "Open to a 4–6 month PFE internship from February 2027",
  availabilityShort: "Available Feb 2027",
  tagline:
    "I build data pipelines and AI systems that turn messy documents and raw data into decisions people can trust.",
  heroDescription:
    "Final-year Automation and Computer Science Engineering student at INSAT, specializing in data engineering and applied machine learning: from extracting and validating data to the model or report that a business acts on.",
  email: "ahmad.bouzid056@gmail.com",
  github: "https://github.com/ahmadbouzid",
  githubHandle: "ahmadbouzid",
  linkedin: "https://www.linkedin.com/in/ahmad-bouzid/",
  linkedinHandle: "ahmad-bouzid",
  cv: "/ahmad-bouzid-cv.pdf",
  photo: "/ahmad-bouzid.webp",
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "Fluent" },
    { name: "French", level: "Fluent" },
  ],
} as const;

export const about = {
  statement:
    "I care about the whole path of the data: where it comes from, whether it can be trusted, and what decision it ends up supporting.",
  paragraphs: [
    "I'm a final-year Automation and Computer Science Engineering student at the National Institute of Applied Sciences and Technology (INSAT) in Tunis. My studies mix control systems, robotics and computer science, which gave me a habit of thinking in systems: inputs, transformations, feedback and outputs.",
    "Across four internships and part-time roles I moved from web development towards data and AI: a full-stack e-commerce platform, a Vue.js front end, an ML forecasting module inside an ERP, and most recently an LLM-based system that reads medical tenders and recommends whether to bid.",
    "Data engineering is where I want to grow: designing reliable pipelines, modelling data well and making AI outputs structured and verifiable. I'm looking for an end-of-studies internship where the project has real stakes and room to learn.",
  ],
  principles: [
    {
      title: "Understand first",
      text: "I start by getting the problem and the data shape right before writing code, so the solution answers the real question.",
    },
    {
      title: "Own the execution",
      text: "I work independently day to day, adapt quickly when priorities move, and ship complete, tested pieces.",
    },
    {
      title: "Decide together",
      text: "Important technical decisions get discussed with the team. I share updates early instead of surprising people late.",
    },
  ],
} as const;

export type SkillGroup = {
  id: string;
  title: string;
  icon: "code" | "workflow" | "brain" | "database" | "server" | "layout" | "wrench";
  description: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    icon: "code",
    description: "Daily drivers for data work, plus systems and web languages.",
    items: ["Python", "SQL", "TypeScript", "C++", "C"],
  },
  {
    id: "data",
    title: "Data Engineering",
    icon: "workflow",
    description: "Moving, shaping and orchestrating data reliably.",
    items: ["ETL pipelines", "Apache Airflow", "Apache Spark", "dbt", "Fivetran", "Data governance"],
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    icon: "brain",
    description: "From classic models to LLMs with structured, validated outputs.",
    items: [
      "LLM integration (Gemini API)",
      "Pydantic",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
      "Random Forest",
      "CNN & Transformers",
      "RAG / vector search",
    ],
  },
  {
    id: "databases",
    title: "Databases & Cloud",
    icon: "database",
    description: "Relational databases, cloud warehouses and platforms.",
    items: ["PostgreSQL", "MySQL", "SQLite", "Snowflake", "BigQuery", "Azure", "Google Cloud"],
  },
  {
    id: "backend",
    title: "Backend Development",
    icon: "server",
    description: "APIs and services that sit between data and people.",
    items: ["FastAPI", "Nest.js", "Next.js API routes", "TypeORM", "NextAuth.js (JWT)", "REST APIs"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    icon: "layout",
    description: "Interfaces that make results readable and actionable.",
    items: ["React", "Next.js", "Vue.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    icon: "wrench",
    description: "The rest of the toolbox, from version control to ERPs and robotics.",
    items: [
      "Git",
      "Docker",
      "Terraform",
      "Odoo (ERP)",
      "SAP S/4HANA",
      "Power BI",
      "n8n",
      "ROS 2",
      "Gazebo",
    ],
  },
];

/** Short list shown in the scrolling ticker under the hero. */
export const marquee = [
  "Python",
  "SQL",
  "Airflow",
  "Spark",
  "Snowflake",
  "BigQuery",
  "PostgreSQL",
  "Gemini API",
  "Pydantic",
  "FastAPI",
  "XGBoost",
  "dbt",
  "Docker",
  "React",
  "TypeScript",
];

export type Screen = {
  src: string;
  width: number;
  height: number;
  label: string;
  title: string;
  caption: string;
};

export type PipelineStep = {
  title: string;
  detail: string;
  kind: "io" | "llm" | "rules";
  side?: string;
};

export type CaseStudy = {
  slug: string;
  headline: string;
  meta: { label: string; value: string }[];
  stats: { value: number; suffix?: string; label: string }[];
  problem: string[];
  pipeline: PipelineStep[];
  pipelineNote: string;
  screens: Screen[];
  highlights: { title: string; text: string; code?: string }[];
  results: {
    total: number;
    covered: number;
    compliant: number;
    toVerify: number;
    notCompliant: number;
    verdict: string;
    summary: string[];
  };
  takeaways: string[];
};

export type Project = {
  id: string;
  title: string;
  context: string;
  period: string;
  summary: string;
  features: string[];
  stack: string[];
  art: "tender" | "forecast" | "commerce";
  github?: string;
  demo?: string;
  privateNote?: string;
  featured?: boolean;
  /** Real screenshot used as the card thumbnail instead of the illustration. */
  cover?: Screen;
  caseStudy?: CaseStudy;
};

const tenderScreens: Screen[] = [
  {
    src: "/projects/medical-tender-ai/01-upload.webp",
    width: 1600,
    height: 850,
    label: "Upload",
    title: "Drop the tender, get a recommendation",
    caption:
      "The home page is written without any technical terms: the owner uploads the tender PDF as received, or reopens one already analysed.",
  },
  {
    src: "/projects/medical-tender-ai/02-requirements.webp",
    width: 1600,
    height: 1356,
    label: "Requirements",
    title: "Every line of the tender, read and structured",
    caption:
      "273 items and 202 technical requirements extracted from a real hospital tender. Counters show how many items the company actually sells.",
  },
  {
    src: "/projects/medical-tender-ai/03-review.webp",
    width: 1600,
    height: 1384,
    label: "Review",
    title: "The owner checks and corrects the extraction",
    caption:
      "Each requirement keeps the exact text it came from. Corrections are stored on top of the model output, never over it, so every change can be undone.",
  },
  {
    src: "/projects/medical-tender-ai/04-matching.webp",
    width: 1600,
    height: 1000,
    label: "Matching",
    title: "Tender lines matched against the catalogue",
    caption:
      "Coverage at a glance: compliant, to verify, not compliant, and lines outside the catalogue. Supplier names are blurred here.",
  },
  {
    src: "/projects/medical-tender-ai/05-check.webp",
    width: 1600,
    height: 882,
    label: "Check",
    title: "Requirement by requirement, with units",
    caption:
      "The needle gauge is stored without a unit in the catalogue, so the system asks for a confirmation instead of guessing.",
  },
  {
    src: "/projects/medical-tender-ai/06-report.webp",
    width: 1600,
    height: 1322,
    label: "Report",
    title: "A verdict the owner can read, and override",
    caption:
      "The decision report explains the verdict with six numbers. The owner can change it and add a note; the report shows both.",
  },
];

const tenderCaseStudy: CaseStudy = {
  slug: "medical-tender-ai",
  headline:
    "An AI assistant that reads public medical tenders, checks every requirement against the company's catalogue, and recommends whether to bid.",
  meta: [
    { label: "Role", value: "AI / ML Engineering Intern" },
    { label: "Company", value: "BM Médicale, Tunis" },
    { label: "Timeline", value: "9 weeks · Summer 2026" },
    { label: "Scope", value: "Extraction, rules, API, UI, tests" },
  ],
  stats: [
    { value: 273, label: "tender lines read" },
    { value: 202, label: "requirements extracted" },
    { value: 27, label: "lines matched to the catalogue" },
    { value: 43, label: "automated tests" },
    { value: 7350, suffix: "+", label: "lines of code" },
  ],
  problem: [
    "BM Médicale answers public tenders from Tunisian hospitals. Each tender is a long PDF, often mixing French and Arabic, listing hundreds of items with technical requirements hidden in free text.",
    "Deciding whether to bid meant reading every line by hand and comparing it with the company's products. It took hours, and a missed requirement has a real commercial cost.",
  ],
  pipeline: [
    { title: "Tender PDF", detail: "As received from the hospital", kind: "io" },
    { title: "Extraction", detail: "Gemini + JSON schema + Pydantic validation", kind: "llm", side: "Gemini API" },
    { title: "Review", detail: "Owner corrections, layered and reversible", kind: "rules" },
    { title: "Matching", detail: "Same family, name similarity, unit-aware checks", kind: "rules", side: "SQLite catalogue" },
    { title: "Decision", detail: "Fixed 80% / 50% thresholds", kind: "rules" },
    { title: "Report", detail: "React UI on a FastAPI backend", kind: "io" },
  ],
  pipelineNote:
    "Only the extraction step uses the language model. Every decision after it relies on fixed, written and tested rules, so each verdict can be explained.",
  screens: tenderScreens,
  highlights: [
    {
      title: "A strict contract for LLM output",
      text: "Requirements are typed (minimum, maximum, exact, range, boolean, categorical) and validated by Pydantic. A minimum without '>=' or a range without both bounds never leaves the extractor.",
      code: `@model_validator(mode="after")
def validate_requirement(self):
    if self.requirement_type == "numeric_minimum":
        if self.operator != ">=":
            raise ValueError("minimum needs '>='")`,
    },
    {
      title: "Ask, don't guess",
      text: "When the catalogue lacks information, such as a value stored without a unit, the line becomes 'to verify' instead of being rejected. A tool that rejects products for missing data gets abandoned quickly.",
    },
    {
      title: "Readable decision rules",
      text: "The verdict fits in a few lines anyone can check. Percentages are rounded down, so 79.6% can never show as 80% and cross the threshold.",
      code: `RECOMMENDED_CONFIRMED_PERCENT = 80
BID_AFTER_CHECKS_POSSIBLE_PERCENT = 50

def decide(rules) -> Verdict:
    for v in ("recommended", "bid_after_checks"):
        if all(r.passed for r in rules
               if r.verdict == v):
            return v
    return "not_recommended"`,
    },
    {
      title: "A catalogue that learns",
      text: "Every value the owner confirms is saved to the catalogue and reused for the next tender: a requirement checked once never needs checking again.",
    },
  ],
  results: {
    total: 273,
    covered: 27,
    compliant: 19,
    toVerify: 7,
    notCompliant: 1,
    verdict: "Bid after checks",
    summary: [
      "Tested on a real 2026 regional-hospital tender: 19 of the 27 lines the company can supply are compliant (70%), under the 80% threshold, with 7 lines to verify.",
      "All 7 checks come from missing catalogue information, not unsuitable products. Once confirmed, 26 of 27 lines become compliant and the verdict turns into 'Recommended to bid'.",
    ],
  },
  takeaways: [
    "Separate what is probabilistic from what is deterministic: the LLM reads, rules decide.",
    "Design for a non-technical user with incomplete, messy data, where errors have a real cost.",
    "Never overwrite model output: layered corrections keep history, allow undo and measure extraction quality.",
  ],
};

export const projects: Project[] = [
  {
    id: "medical-tender-ai",
    title: "Medical Tender AI",
    context: "AI/ML Engineering Internship · BM Médicale",
    period: "2026",
    summary:
      "Decision support for answering public medical tenders: an LLM reads the tender, extracts every technical requirement, matches it against the company's catalogue and recommends whether to bid.",
    features: [
      "Extracted 202 technical requirements from a real 273-line hospital tender",
      "Strict Pydantic schemas reject malformed LLM output before it reaches the app",
      "Explainable, unit-aware matching against the product catalogue",
      "Review screen with the PDF side by side, owner overrides and a printable bid report",
      "Took tender analysis from hours to minutes, delivered in 9 weeks",
    ],
    stack: ["Python", "Gemini API", "Pydantic", "FastAPI", "SQLite", "React", "Tailwind CSS", "pytest"],
    art: "tender",
    github: "https://github.com/ahmadbouzid/medical-tender-ai",
    featured: true,
    cover: tenderScreens[1],
    caseStudy: tenderCaseStudy,
  },
  {
    id: "odoo-forecasting",
    title: "Project Completion Forecasting in Odoo",
    context: "Machine Learning Internship · Yonnov'IA (research department)",
    period: "2025",
    summary:
      "An Odoo ERP extension for project and task management that predicts when a project will actually finish, with the forecast shown right where managers plan their work.",
    features: [
      "Predicts project completion dates with 76% precision",
      "Synthetic dataset of 100 projects and 661 tasks",
      "Compared Linear Regression, XGBoost, LightGBM and Random Forest",
      "Custom Odoo module with an interface to visualize predictions",
    ],
    stack: ["Python", "scikit-learn", "XGBoost", "LightGBM", "Odoo", "PostgreSQL"],
    art: "forecast",
    privateNote: "Code owned by Yonnov'IA",
  },
  {
    id: "ecommerce-platform",
    title: "Full-Stack E-commerce Platform",
    context: "Full Stack Internship · Prima Pub",
    period: "2024",
    summary:
      "A complete e-commerce platform built with Next.js for both the storefront and the API, backed by a relational data model in PostgreSQL.",
    features: [
      "Next.js front end and back end in one TypeScript codebase",
      "PostgreSQL schema managed with TypeORM",
      "Secure authentication with NextAuth.js and JWT sessions",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "TypeORM", "NextAuth.js"],
    art: "commerce",
    privateNote: "Client project, code private",
  },
];

export type TimelineEntry = {
  id: string;
  kind: "work" | "education";
  role: string;
  org: string;
  location: string;
  period: string;
  points: string[];
  tags?: string[];
  /** Slug of a project case study this entry links to. */
  caseStudy?: string;
};

export const timeline: TimelineEntry[] = [
  {
    id: "bm-medicale",
    kind: "work",
    role: "AI / Machine Learning Engineering Intern",
    org: "BM Médicale",
    location: "Tunis, Tunisia",
    period: "Jun 2026 – Aug 2026",
    points: [
      "Built an AI tool on the Google Gemini API that extracts requested products and technical requirements from medical tenders",
      "Designed structured JSON outputs validated by Pydantic models",
      "Matched requirements against the product catalogue to give the owners a coverage view and a bid recommendation",
    ],
    tags: ["Gemini API", "Pydantic", "FastAPI", "React"],
    caseStudy: "medical-tender-ai",
  },
  {
    id: "yonnovia",
    kind: "work",
    role: "Machine Learning Intern",
    org: "Yonnov'IA · Research department",
    location: "France",
    period: "Jun 2025 – Oct 2025",
    points: [
      "Designed an Odoo (ERP) extension for project and task management with an ML model forecasting completion dates",
      "Trained and compared Linear Regression, XGBoost, LightGBM and Random Forest",
      "Worked in an Agile Scrum team with daily stand-ups and weekly sprint reviews",
    ],
    tags: ["Python", "XGBoost", "Odoo", "Scrum"],
  },
  {
    id: "mazdev",
    kind: "work",
    role: "Front End Developer (Part-Time)",
    org: "MazDev",
    location: "Tunisia",
    period: "Feb 2025 – Jul 2025",
    points: [
      "Developed the Tunisian Automotive Association's front-end platform with Vue.js, improving the experience across devices",
    ],
    tags: ["Vue.js"],
  },
  {
    id: "ecg",
    kind: "education",
    role: "University project · ECG Arrhythmia Detection",
    org: "INSAT",
    location: "Tunis, Tunisia",
    period: "Mar 2025 – Jun 2025",
    points: [
      "Built a dual-branch deep learning model (CNN + Transformer) in a team of 3",
      "Used SMOTE and data augmentation to improve minority-class classification",
    ],
    tags: ["Deep learning", "CNN", "Transformer"],
  },
  {
    id: "prima-pub",
    kind: "work",
    role: "Full Stack Developer Intern",
    org: "Prima Pub",
    location: "Tunisia",
    period: "Aug 2024 – Oct 2024",
    points: [
      "Developed a full-stack e-commerce platform with Next.js, TypeScript, PostgreSQL and TypeORM",
      "Implemented secure authentication with NextAuth.js (JWT)",
    ],
    tags: ["Next.js", "PostgreSQL"],
  },
  {
    id: "insat",
    kind: "education",
    role: "National Engineering Diploma · Automation & Computer Science",
    org: "INSAT · National Institute of Applied Sciences and Technology",
    location: "Tunis, Tunisia",
    period: "Sep 2022 – 2027",
    points: [
      "Coursework in machine learning, computer science, automation and robotics (ROS 2, Gazebo, SLAM)",
      "SAP coursework with Wynsys: SAP PP production project and S/4HANA purchasing and sales processes",
    ],
    tags: ["Machine learning", "Robotics", "SAP"],
  },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export const caseStudies = projects
  .filter((project): project is Project & { caseStudy: CaseStudy } => Boolean(project.caseStudy))
  .map((project) => ({ project, study: project.caseStudy }));
