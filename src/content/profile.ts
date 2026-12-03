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
  kind: "io" | "llm" | "ml" | "rules";
  side?: string;
};

/** A heading whose last words are set in the italic serif accent. */
export type Heading = { text: string; em: string };

export type CoverageResults = {
  kind: "coverage";
  title: string;
  total: number;
  covered: number;
  compliant: number;
  toVerify: number;
  notCompliant: number;
  verdict: string;
  summary: string[];
};

export type ModelResults = {
  kind: "models";
  title: string;
  metric: string;
  models: { name: string; value: number; detail: string; chosen?: boolean }[];
  summary: string[];
};

export type DemoVideo = {
  src: string;
  poster: string;
  width: number;
  height: number;
  caption: string;
};

export type CaseStudy = {
  slug: string;
  headline: string;
  /** Address shown in the browser frame around screenshots. */
  appUrl: string;
  meta: { label: string; value: string }[];
  stats: { value: number; suffix?: string; label: string }[];
  headings: { problem: Heading; pipeline: Heading; tour: string };
  problem: string[];
  pipeline: PipelineStep[];
  pipelineNote: string;
  /** Short muted highlight clip shown at the top instead of the first screenshot. */
  video?: DemoVideo;
  /** Screenshot shown at the top when there is no video (defaults to the first screen). */
  hero?: Screen;
  screens: Screen[];
  highlights: { title: string; text: string; code?: string }[];
  results: CoverageResults | ModelResults;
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
    width: 1920,
    height: 1200,
    label: "Upload",
    title: "Drop the tender, get a recommendation",
    caption:
      "The home page uses no technical terms: the owner uploads the tender PDF as received, or reopens one already analysed.",
  },
  {
    src: "/projects/medical-tender-ai/02-requirements.webp",
    width: 1920,
    height: 1200,
    label: "Requirements",
    title: "Every line of the tender, read and structured",
    caption:
      "One of the 273 lines: “Compresse stérile 8*7 /12 plis” becomes four typed requirements (sterile, length, width, ply count), each with the exact words it came from.",
  },
  {
    src: "/projects/medical-tender-ai/03-review.webp",
    width: 1920,
    height: 1200,
    label: "Review",
    title: "The owner checks and corrects the extraction",
    caption:
      "The tender PDF opens beside the list. Here the owner corrected the length and width the model had read; the original reading stays visible, so every change can be undone.",
  },
  {
    src: "/projects/medical-tender-ai/04-matching.webp",
    width: 1920,
    height: 1200,
    label: "Matching",
    title: "Tender lines matched against the catalogue",
    caption:
      "Coverage at a glance: 19 lines compliant, 7 to verify, 1 not compliant, 246 outside the catalogue. Supplier names are blurred here.",
  },
  {
    src: "/projects/medical-tender-ai/05-check.webp",
    width: 1920,
    height: 1200,
    label: "Check",
    title: "Requirement by requirement, with units",
    caption:
      "The tender asks for 8 × 7 cm; the catalogue stores 8 and 7 without a unit, so the rules ask the owner to confirm instead of guessing.",
  },
  {
    src: "/projects/medical-tender-ai/06-report.webp",
    width: 1920,
    height: 1200,
    label: "Report",
    title: "A verdict the owner can read, and override",
    caption:
      "The decision report explains the verdict with six numbers. The owner can change it and add a note; the report shows both.",
  },
];

const tenderCaseStudy: CaseStudy = {
  slug: "medical-tender-ai",
  appUrl: "medical-tender-ai.app",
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
  headings: {
    problem: { text: "Hours of reading for a ", em: "yes or no." },
    pipeline: { text: "The model reads. ", em: "Rules decide." },
    tour: "From a PDF to a decision, in six screens.",
  },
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
  hero: tenderScreens[2],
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
    kind: "coverage",
    title: "Results on a real tender",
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

const odooScreens: Screen[] = [
  {
    src: "/projects/odoo-forecasting/01-list.webp",
    width: 1784,
    height: 962,
    label: "Projects",
    title: "A forecast for every project",
    caption:
      "A Predicted End Date column added to Odoo's project list, with the predicted duration next to the real one. Red when the forecast lands after the planned end, green when it is on time.",
  },
  {
    src: "/projects/odoo-forecasting/02-project.webp",
    width: 1160,
    height: 626,
    label: "Project",
    title: "The prediction, inside the project form",
    caption:
      "Alpha-16: 183 predicted days against 216 real days. The forecast sits in a Project Prediction block, next to the dates the manager already edits.",
  },
  {
    src: "/projects/odoo-forecasting/03-task.webp",
    width: 1160,
    height: 626,
    label: "Task",
    title: "Every task carries the model's inputs",
    caption:
      "Planned and effective hours, actual dates, dependencies and assigned employees with their absences. The module turns them into seven features stored on the task.",
  },
  {
    src: "/projects/odoo-forecasting/04-dependencies.webp",
    width: 1160,
    height: 626,
    label: "Dependencies",
    title: "Dependencies feed the delay",
    caption:
      "Linking a task to the tasks it waits on. The dependency delay, the worst slip among them, is one of the model's features.",
  },
  {
    src: "/projects/odoo-forecasting/05-live.webp",
    width: 1784,
    height: 962,
    label: "Live",
    title: "New project, instant forecast",
    caption:
      "A project created during the demo ('tester', near the bottom) gets its predicted end date as soon as its tasks are filled in.",
  },
];

const odooCaseStudy: CaseStudy = {
  slug: "odoo-forecasting",
  appUrl: "localhost:8069 · Odoo 17",
  headline:
    "An Odoo module that forecasts when a project will really finish, from its tasks, hours, dependencies and team absences, and shows it where managers already plan.",
  meta: [
    { label: "Role", value: "Machine Learning Intern" },
    { label: "Company", value: "Yonnov'IA · R&D, France" },
    { label: "Timeline", value: "Summer 2025 · remote" },
    { label: "Scope", value: "Data, features, models, Odoo module" },
  ],
  stats: [
    { value: 76, suffix: "%", label: "mean precision on unseen projects" },
    { value: 4, label: "models compared" },
    { value: 7, label: "features per task" },
    { value: 100, label: "synthetic projects" },
    { value: 660, label: "synthetic tasks" },
  ],
  headings: {
    problem: { text: "Deadlines slip ", em: "before anyone notices." },
    pipeline: { text: "Trained offline. ", em: "Predicted live." },
    tour: "Inside Odoo, in five screens.",
  },
  problem: [
    "Project plans drift: a dependency finishes late, someone is absent, a task takes more hours than planned. The planned end date stays the same until the deadline is already missed.",
    "Yonnov'IA's R&D team wanted Odoo, where projects and tasks are already managed, to forecast each project's real completion date from its task data, so a manager sees a delay coming instead of discovering it.",
  ],
  pipeline: [
    { title: "Odoo data", detail: "Projects, tasks, hours, dependencies, employees", kind: "io", side: "PostgreSQL" },
    { title: "Task features", detail: "7 computed fields, refreshed on every change", kind: "rules" },
    { title: "Project vector", detail: "Task features averaged per project", kind: "rules" },
    { title: "Random Forest", detail: "Predicts the duration in days", kind: "ml", side: "scikit-learn" },
    { title: "End date", detail: "Start date + predicted duration", kind: "rules" },
    { title: "Odoo views", detail: "List column, project form, red / green flag", kind: "io" },
  ],
  pipelineNote:
    "Training happens offline on the synthetic history: four models were tuned with GridSearchCV and the Random Forest ships inside the module. Because the features are stored computed fields, editing hours, assignees or dependencies updates the forecast at once.",
  video: {
    src: "/projects/odoo-forecasting/demo.mp4",
    poster: "/projects/odoo-forecasting/demo-poster.webp",
    width: 1280,
    height: 690,
    caption:
      "Demo, sped up: forecasts in the project list, a project's prediction, task features, then a new project whose forecast updates as tasks and dependencies are added. All data is synthetic.",
  },
  screens: odooScreens,
  highlights: [
    {
      title: "Predict a duration, not a date",
      text: "Predicting the end date directly gave imprecise results. Predicting the number of days and adding it to the start date made the target simpler and the forecast more reliable.",
      code: `days = int(model.predict(X)[0])
project.predicted_end_date = (
    project.date_start + timedelta(days=days)
)`,
    },
    {
      title: "Features that live in Odoo",
      text: "The features are stored computed fields on the task model. Odoo recomputes them, and the forecast with them, whenever hours, assignees or dependencies change: no separate job to run.",
      code: `@api.depends("planned_hours", "effective_hours",
             "employees_assigned_ids", "depends_ids")
def _compute_ai_features(self):
    for t in self:
        t.num_dependencies = len(t.depends_ids)`,
    },
    {
      title: "Split by project, not by task",
      text: "All tasks of a project share its duration. Splitting the train and test sets at project level keeps one project from appearing on both sides, so the score is not inflated by leakage.",
    },
    {
      title: "History, generated",
      text: "With no usable history, I wrote a generator with Faker: projects split into five phases from Planning to Deployment, task dependencies, and employees with absences, so every feature has something to learn from.",
    },
  ],
  results: {
    kind: "models",
    title: "Model comparison",
    metric: "Mean precision on held-out projects",
    models: [
      { name: "Random Forest", value: 75.9, detail: "MAE 37.7 days", chosen: true },
      { name: "Linear Regression", value: 75.8, detail: "MAE 37.7 days" },
      { name: "XGBoost", value: 74.9, detail: "MAE 34.3 days" },
      { name: "LightGBM", value: 52.9, detail: "MAE 60.4 days" },
    ],
    summary: [
      "Each model was tuned with GridSearchCV and scored on projects it never saw during training. Precision here is 100% minus the relative error on the project's duration.",
      "Random Forest came out on top at 76% and is the model shipped in the module. LightGBM trailed far behind on such a small dataset.",
    ],
  },
  takeaways: [
    "Reframe the target before tuning the model: predicting a duration worked where predicting a date did not.",
    "A model is useful where people already work: the forecast lives in Odoo's own views, not in a separate dashboard.",
    "Synthetic data gets a project started; real history and richer features are what move accuracy further.",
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
    cover: tenderScreens[5],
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
      "Synthetic dataset of 100 projects and 660 tasks",
      "Compared Linear Regression, XGBoost, LightGBM and Random Forest",
      "Custom Odoo module with an interface to visualize predictions",
    ],
    stack: ["Python", "scikit-learn", "XGBoost", "LightGBM", "Odoo", "PostgreSQL"],
    art: "forecast",
    privateNote: "Code owned by Yonnov'IA",
    cover: odooScreens[0],
    caseStudy: odooCaseStudy,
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
    caseStudy: "odoo-forecasting",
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
