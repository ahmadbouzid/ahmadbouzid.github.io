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
  relocation: "Open to France & Europe",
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
