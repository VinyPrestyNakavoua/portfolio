export const personalInfo = {
  name: "Viny Presty NAKAVOUA NSALOUMOUNA",
  shortName: "Viny Presty NAKAVOUA",
  title: "Data Scientist & Ingénieur Statisticien",
  subtitle: "Future Quant — ENSAI 2026",
  tagline:
    "Je construis un profil solide en data et statistique appliquée, à l'intersection de la finance quantitative et du développement logiciel.",
  email: "nakavouavinypresty@gmail.com",
  phone: "+33 06 17 08 16 12",
  github: "https://github.com/VinyPrestyNakavoua",
  linkedin: "https://www.linkedin.com/in/viny-presty-nakavoua/",
};

export const navLinks = [
  { id: "about", label: "À propos" },
  { id: "experience", label: "Expérience" },
  { id: "projects", label: "Projets" },
  { id: "education", label: "Formation" },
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
  "Je construis un profil solide en data et statistique appliquée, avec un vif intérêt pour les mathématiques, la finance quantitative et le développement logiciel. Diplômé d'une licence en Data Science (mention bien, 15,36/20) à l'Université Clermont Auvergne, j'ai été admis au cycle ingénieur de l'ENSAI à partir de septembre 2026, en spécialisation Finance Quantitative et Ingénierie Financière. Mon objectif est d'évoluer vers des rôles en finance quantitative (Quant Analyst, Quant Researcher).";

export const skillCategories = [
  {
    title: "Langages",
    skills: ["Python", "R", "SQL", "Java", "JavaScript", "Bash/Shell"],
  },
  {
    title: "Stats & ML",
    skills: [
      "EDA",
      "Modélisation statistique",
      "Machine Learning",
      "Deep Learning",
      "Séries temporelles",
      "PCA",
      "Random Forest",
      "Elastic Net",
    ],
  },
  {
    title: "Ingénierie des données",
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
    title: "Dev & Outils",
    skills: ["Git", "Linux", "Développement web", "Bases relationnelles"],
  },
  {
    title: "Langues",
    skills: ["Français (natif)", "Anglais (B2)"],
  },
];

export const experience = [
  {
    id: "urssaf",
    role: "Apprenti Statisticien",
    company: "Urssaf Auvergne",
    location: "Clermont-Ferrand",
    period: "Sept. 2025 – Août 2026",
    bullets: [
      "Automatisation et fiabilisation des mises à jour des rapports Power BI",
      "Migration de requêtes et tableaux de bord (Impromptu, DigDash, Power BI)",
      "Analyses statistiques et reporting ad hoc",
    ],
  },
  {
    id: "cirad",
    role: "Stagiaire Data Analyst",
    company: "CIRAD",
    location: "Montpellier",
    period: "Mars – Juin 2025",
    bullets: [
      "Conception et mise en place d'une base de données relationnelle (PostgreSQL)",
      "Automatisation du pipeline de nettoyage, harmonisation et chargement des données (R)",
      "Processus de mise à jour autonome et documentation (RMarkdown, Git)",
    ],
  },
];

export const projects = [
  {
    id: "scooter-rental",
    title: "Analyse des volumes de location de trottinettes électriques — Tokyo",
    year: "2025",
    description:
      "Analyse de bout en bout des volumes de location de trottinettes électriques à Tokyo, de l'extraction ETL à la modélisation statistique et une application web interactive pour les partenaires.",
    bullets: [
      "Extraction ETL depuis serveur, EDA, modélisation statistique",
      "ACP, analyse de multicolinéarité, régression Elastic Net (R)",
      "Application web interactive (RShiny — Orchy3D) déployée pour les partenaires",
    ],
    stack: ["R", "RShiny", "PostgreSQL", "Git"],
    github: "https://github.com/Projet-EMS-VCOD",
    featured: true,
  },
  {
    id: "growth-anomaly",
    title: "Détection d'anomalies de croissance pédiatrique",
    year: "Oct.–Nov. 2025",
    description:
      "Pipeline d'analyse longitudinale pour détecter des profils de croissance pédiatrique atypiques via réduction de dimension et classification sans fuite de données.",
    bullets: [
      "Prétraitement longitudinal + interpolation spline physiologique (Python/R)",
      "Réduction de dimension + classification sans fuite (ACP, Random Forest)",
      "Tests de Welch stratifiés par âge pour la détection de profils atypiques",
    ],
    stack: ["Python", "R", "scikit-learn"],
    github:
      "https://github.com/VinyPrestyNakavoua/Data_mining_girth_childreen_project",
    featured: true,
  },
  {
    id: "cycling-scraper",
    title: "Web scraping automatisé — Analyse des performances cyclistes pro",
    year: "2024",
    description:
      "Pipeline de collecte et visualisation de données pour l'analyse des performances cyclistes professionnelles sur ProCyclingStats.",
    bullets: [
      "Scraper ciblé sur ProCyclingStats (requests, BeautifulSoup)",
      "Visualisations dynamiques des résultats de courses et classements",
      "Collecte de données sur les 500 meilleurs cyclistes classés PCS",
    ],
    stack: ["Python", "BeautifulSoup", "Pandas", "Matplotlib"],
    github: "https://github.com/VinyPrestyNakavoua/Collecte_auto_webscraping",
    featured: true,
  },
  {
    id: "pg-mongo",
    title: "Migration PostgreSQL vers MongoDB",
    year: "Jan. 2026",
    description:
      "Pipeline de migration automatisé avec benchmark de performance entre jointures SQL et pipelines d'agrégation MongoDB.",
    bullets: [
      "Pipeline automatisé : PostgreSQL → JSON → MongoDB",
      "Comparaison de performance : jointures SQL vs pipelines $lookup MongoDB",
      "Architecture reproductible orchestrée avec scripts SQL, JavaScript et Bash",
    ],
    stack: ["PostgreSQL", "MongoDB", "SQL", "JavaScript", "Bash"],
    github:
      "https://github.com/VinyPrestyNakavoua/Migration_Postgresql_to_MongoDB",
    featured: false,
  },
  {
    id: "france-saveurs",
    title: "Entrepôt de données pour France Saveurs",
    year: "2026",
    description:
      "Architecture décisionnelle complète avec entrepôt en schéma en étoile, pipeline ETL et rapports Power BI publiés.",
    bullets: [
      "Architecture décisionnelle complète : séparation SIO/SID, entrepôt en schéma en étoile",
      "Pipeline ETL avec Talend, rapports Power BI publiés",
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
    degree: "Cycle ingénieur",
    specialization: "Finance Quantitative & Ingénierie Financière",
    school: "ENSAI",
    period: "à partir de sept. 2026",
    grade: null,
    distinction: null,
  },
  {
    id: "uca",
    degree: "Licence Data Science — parcours VCOD",
    school: "Université Clermont Auvergne",
    period: "2023–2026",
    grade: "15,36/20",
    distinction: "mention bien",
  },
  {
    id: "bts",
    degree: "BTS Statistique Appliquée",
    school: "CASP Brazzaville, Congo",
    period: "2021–2023",
    grade: "16,04/20",
    distinction: "mention bien",
  },
  {
    id: "bac",
    degree: "Baccalauréat Scientifique (Maths & Physique)",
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
    label: "Téléphone",
    value: personalInfo.phone,
    url: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
  },
];

export const ui = {
  heroGreeting: "Bonjour, je m'appelle",
  sections: {
    about: "À propos",
    experience: "Expérience",
    projects: "Projets",
    education: "Formation",
    contact: {
      eyebrow: "05. Et ensuite ?",
      title: "Me contacter",
      description:
        "Je prépare actuellement mon entrée à l'ENSAI et suis ouvert aux opportunités en data science, statistique appliquée et finance quantitative. Que vous ayez une question ou simplement envie de dire bonjour, ma boîte mail est toujours ouverte.",
      cta: "Dire bonjour",
    },
  },
  projects: {
    viewOnGitHub: "Voir sur GitHub",
    viewAria: (title) => `Voir ${title} sur GitHub`,
  },
  footer: {
    builtWith: "Réalisé avec React, Tailwind CSS & Vite. Conçu par",
  },
  language: {
    label: "Langue",
    en: "EN",
    fr: "FR",
  },
  sidebar: {
    toggleMenu: "Ouvrir le menu de navigation",
  },
  cv: {
    view: "Voir le CV",
    download: "Télécharger",
    ariaView: "Ouvrir le CV dans un nouvel onglet",
    ariaDownload: "Télécharger le CV en PDF",
  },
};
