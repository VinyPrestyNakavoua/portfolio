export const personalInfo = {
  name: "Viny Presty NAKAVOUA NSALOUMOUNA",
  shortName: "Viny Presty NAKAVOUA",
  title: "Data Scientist & Statistical Engineer",
  subtitle: "Future Quant — ENSAI 2026",
  tagline:
    "Building a strong data and applied statistics profile at the intersection of quantitative finance and software development.",
  email: "nakavouavinypresty@gmail.com",
  phone: "+33 06 17 08 16 12",
  github: "https://github.com/VinyPrestyNakavoua",
  linkedin: "https://www.linkedin.com/in/viny-presty-nakavoua/",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const cv = {
  path: "/CV_Viny_NAKAVOUA.pdf",
  downloadName: "CV_Viny_NAKAVOUA.pdf",
};

export const socialLinks = [
  {
    name: "GitHub",
    url: personalInfo.github,
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: personalInfo.linkedin,
    icon: "linkedin",
  },
  {
    name: "Email",
    url: `mailto:${personalInfo.email}`,
    icon: "email",
  },
];

export const bio =
  "I am building a strong data/applied statistics profile, with a keen interest in mathematics, quantitative finance, and software development. Graduated with a Bachelor's degree in Data Science (with distinction, 15.36/20) from Université Clermont Auvergne, I have been admitted to ENSAI engineering cycle starting September 2026, specializing in Quantitative Finance and Financial Engineering. My goal is to grow into quantitative finance roles (Quant Analyst, Quant Researcher).";

export const skillCategories = [
  {
    title: "Languages",
    skills: ["Python", "R", "SQL", "Java", "JavaScript", "Bash/Shell"],
  },
  {
    title: "Stats & ML",
    skills: [
      "EDA",
      "Statistical Modeling",
      "Machine Learning",
      "Deep Learning",
      "Time Series",
      "PCA",
      "Random Forest",
      "Elastic Net",
    ],
  },
  {
    title: "Data Engineering",
    skills: [
      "ETL",
      "PostgreSQL",
      "MongoDB",
      "NoSQL",
      "Power BI",
      "Talend",
      "RShiny",
    ],
  },
  {
    title: "Dev & Tools",
    skills: ["Git", "Linux", "Web Development", "Relational Databases"],
  },
  {
    title: "Languages (Human)",
    skills: ["French (native)", "English (B2)"],
  },
];

export const experience = [
  {
    id: "urssaf",
    role: "Statistician Apprentice",
    company: "Urssaf Auvergne",
    location: "Clermont-Ferrand",
    period: "Sept. 2025 – Aug. 2026",
    bullets: [
      "Automated and improved reliability of Power BI report updates",
      "Migrated queries and dashboards (Impromptu, DigDash, Power BI)",
      "Statistical analyses and ad hoc reporting",
    ],
  },
  {
    id: "cirad",
    role: "Data Analyst Intern",
    company: "CIRAD",
    location: "Montpellier",
    period: "Mar. – Jun. 2025",
    bullets: [
      "Designed and implemented a relational database (PostgreSQL)",
      "Automated data cleaning, harmonization and loading pipeline (R)",
      "Autonomous update process and documentation (RMarkdown, Git)",
    ],
  },
];

export const projects = [
  {
    id: "scooter-rental",
    title: "Electric Scooter Rental Volume Analysis — Tokyo",
    year: "2025",
    description:
      "End-to-end analysis of electric scooter rental volumes in Tokyo, from ETL extraction to statistical modeling and an interactive partner-facing web application.",
    bullets: [
      "ETL data extraction from server, EDA, statistical modeling",
      "PCA, multicollinearity analysis, Elastic Net regression (R)",
      "Interactive web application (RShiny — Orchy3D) deployed for partners",
    ],
    stack: ["R", "RShiny", "PostgreSQL", "Git"],
    github: "https://github.com/Projet-EMS-VCOD",
    featured: true,
  },
  {
    id: "growth-anomaly",
    title: "Pediatric Growth Anomaly Detection",
    year: "Oct.–Nov. 2025",
    description:
      "Longitudinal analysis pipeline for detecting atypical pediatric growth profiles using dimensionality reduction and leakage-free classification.",
    bullets: [
      "Longitudinal preprocessing + physiological spline interpolation (Python/R)",
      "Dimensionality reduction + leakage-free classification (PCA, Random Forest)",
      "Age-stratified Welch tests for atypical profile detection",
    ],
    stack: ["Python", "R", "scikit-learn"],
    github:
      "https://github.com/VinyPrestyNakavoua/Data_mining_girth_childreen_project",
    featured: true,
  },
  {
    id: "cycling-scraper",
    title: "Automated Web Scraping — Pro Cycling Performance Analysis",
    year: "2024",
    description:
      "Targeted data collection and visualization pipeline for professional cycling performance analysis from ProCyclingStats.",
    bullets: [
      "Targeted scraper on ProCyclingStats (requests, BeautifulSoup)",
      "Dynamic visualizations of race results and rankings",
      "Data collection on top 500 PCS-ranked cyclists",
    ],
    stack: ["Python", "BeautifulSoup", "Pandas", "Matplotlib"],
    github: "https://github.com/VinyPrestyNakavoua/Collecte_auto_webscraping",
    featured: true,
  },
  {
    id: "pg-mongo",
    title: "PostgreSQL to MongoDB Migration",
    year: "Jan. 2026",
    description:
      "Automated migration pipeline with performance benchmarking between SQL joins and MongoDB aggregation pipelines.",
    bullets: [
      "Automated pipeline: PostgreSQL → JSON → MongoDB",
      "Performance comparison: SQL joins vs MongoDB $lookup pipelines",
      "Reproducible architecture orchestrated with SQL, JavaScript and Bash scripts",
    ],
    stack: ["PostgreSQL", "MongoDB", "SQL", "JavaScript", "Bash"],
    github:
      "https://github.com/VinyPrestyNakavoua/Migration_Postgresql_to_MongoDB",
    featured: false,
  },
  {
    id: "france-saveurs",
    title: "Data Warehouse for France Saveurs",
    year: "2026",
    description:
      "Full decisional architecture with star schema data warehouse, ETL pipeline, and published Power BI reports.",
    bullets: [
      "Full decisional architecture: SIO/SID separation, star schema data warehouse",
      "ETL pipeline with Talend, published Power BI reports",
    ],
    stack: ["Talend", "PostgreSQL", "Power BI", "SQL"],
    github:
      "https://github.com/VinyPrestyNakavoua/Creation_data_warehouse_for_FranceSaveurs_DB",
    featured: false,
  },
];

export const education = [
  {
    id: "ensai",
    degree: "Engineering Cycle",
    specialization: "Quantitative Finance & Financial Engineering",
    school: "ENSAI",
    period: "from Sept. 2026",
    grade: null,
    distinction: null,
  },
  {
    id: "uca",
    degree: "Bachelor's in Data Science — VCOD track",
    school: "Université Clermont Auvergne",
    period: "2023–2026",
    grade: "15.36/20",
    distinction: "with distinction",
  },
  {
    id: "bts",
    degree: "BTS Applied Statistics",
    school: "CASP Brazzaville, Congo",
    period: "2021–2023",
    grade: "16.04/20",
    distinction: "with distinction",
  },
  {
    id: "bac",
    degree: "Scientific Baccalaureate (Maths & Physics)",
    school: "École Michel Gobin, Congo",
    period: "2020–2021",
    grade: null,
    distinction: null,
  },
];

export const contactLinks = [
  {
    id: "email",
    label: "Email",
    value: personalInfo.email,
    url: `mailto:${personalInfo.email}`,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "viny-presty-nakavoua",
    url: personalInfo.linkedin,
  },
  {
    id: "github",
    label: "GitHub",
    value: "VinyPrestyNakavoua",
    url: personalInfo.github,
  },
  {
    id: "phone",
    label: "Phone",
    value: personalInfo.phone,
    url: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
  },
];

export const ui = {
  heroGreeting: "Hi, my name is",
  sections: {
    about: "About Me",
    experience: "Experience",
    projects: "Projects",
    education: "Education",
    contact: {
      eyebrow: "05. What's Next?",
      title: "Get In Touch",
      description:
        "I'm currently preparing for ENSAI and open to opportunities in data science, applied statistics, and quantitative finance. Whether you have a question or just want to say hi, my inbox is always open.",
      cta: "Say Hello",
    },
  },
  projects: {
    viewOnGitHub: "View on GitHub",
    viewAria: (title) => `View ${title} on GitHub`,
  },
  footer: {
    builtWith: "Built with React, Tailwind CSS & Vite. Designed by",
  },
  language: {
    label: "Language",
    en: "EN",
    fr: "FR",
  },
  sidebar: {
    toggleMenu: "Toggle navigation menu",
  },
  cv: {
    view: "View CV",
    download: "Download",
    ariaView: "Open CV in a new tab",
    ariaDownload: "Download CV as PDF",
  },
};
