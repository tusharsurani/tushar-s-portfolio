import type { LucideIcon } from "lucide-react";
import {
  Github,
  Linkedin,
  Mail,
  Twitter,
  GraduationCap,
  Briefcase,
  Award,
  FolderGit2,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Personal info — replace placeholder URLs with your own.
// ---------------------------------------------------------------------------
export const personalInfo = {
  name: "Tushar Surani",
  shortName: "Tushar",
  role: "Data Scientist & ML Engineer",
  tagline:
    "B.E. Computer Science graduate transforming raw data into intelligent, real-world solutions.",
  location: "Surat, Gujarat, India",
  email: "tusharsurani55@gmial.com",
  resumeUrl: "/resume.pdf",
  avatarUrl: "/IMG_20230917_195604_402.jpg",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/tusharsurani",
      icon: Github,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/tushar-surani-8a83a12b6/",
      icon: Linkedin,
    },
    {
      label: "Twitter",
      href: "https://twitter.com/tusharsurani",
      icon: Twitter,
    },
    {
      label: "Email",
      href: "mailto:tusharsurani55@gmial.com",
      icon: Mail,
    },
  ] satisfies SocialLink[],
} as const;

export type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

// ---------------------------------------------------------------------------
// About skill bars
// ---------------------------------------------------------------------------
export type AboutSkill = {
  name: string;
  level: number;
};

export const aboutSkills: AboutSkill[] = [
  { name: "Python", level: 92 },
  { name: "TensorFlow", level: 85 },
  { name: "Scikit-learn", level: 90 },
  { name: "Pandas", level: 93 },
  { name: "NumPy", level: 90 },
  { name: "SQL", level: 82 },
  { name: "Tableau", level: 78 },
  { name: "Power BI", level: 75 },
];

// ---------------------------------------------------------------------------
// Skills section — categorised
// ---------------------------------------------------------------------------
export type SkillCategory = {
  title: string;
  description: string;
  skills: { name: string; level: number }[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Languages I reach for daily.",
    skills: [
      { name: "Python", level: 92 },
      { name: "JavaScript / TypeScript", level: 80 },
      { name: "SQL", level: 82 },
      { name: "C / C++", level: 70 },
      { name: "R", level: 65 },
    ],
  },
  {
    title: "ML / DL Frameworks",
    description: "Training, fine-tuning and shipping models.",
    skills: [
      { name: "TensorFlow / Keras", level: 85 },
      { name: "PyTorch", level: 78 },
      { name: "Scikit-learn", level: 90 },
      { name: "Hugging Face", level: 72 },
      { name: "OpenCV", level: 75 },
    ],
  },
  {
    title: "Data Tools",
    description: "From wrangling to visualisation.",
    skills: [
      { name: "Pandas", level: 93 },
      { name: "NumPy", level: 90 },
      { name: "Tableau", level: 78 },
      { name: "Power BI", level: 75 },
      { name: "Jupyter", level: 90 },
    ],
  },
  {
    title: "Web Technologies",
    description: "Wrapping models in delightful UIs.",
    skills: [
      { name: "React / Next.js", level: 80 },
      { name: "Node.js", level: 72 },
      { name: "FastAPI", level: 78 },
      { name: "Flask", level: 76 },
      { name: "Streamlit", level: 85 },
    ],
  },
  {
    title: "Soft Skills",
    description: "How I work with humans.",
    skills: [
      { name: "Problem Solving", level: 92 },
      { name: "Communication", level: 86 },
      { name: "Collaboration", level: 88 },
      { name: "Curiosity", level: 95 },
      { name: "Storytelling with Data", level: 84 },
    ],
  },
];

// Flat list used by the 3D sphere
export const sphereSkills = [
  "Python",
  "TensorFlow",
  "PyTorch",
  "Scikit-learn",
  "Pandas",
  "NumPy",
  "SQL",
  "Tableau",
  "Power BI",
  "Keras",
  "OpenCV",
  "Hugging Face",
  "FastAPI",
  "Flask",
  "Streamlit",
  "Next.js",
  "React",
  "Node.js",
  "Git",
  "Docker",
];

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------
export const PROJECT_CATEGORIES = [
  "All",
  "Machine Learning",
  "Deep Learning",
  "Data Analysis",
  "Web Apps",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export type Project = {
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  tech: string[];
  image: string;
  github?: string;
  demo?: string;
  highlight?: boolean;
};

export const projects: Project[] = [
  {
    slug: "customer-churn-predictor",
    title: "Customer Churn Predictor",
    category: "Machine Learning",
    description:
      "Gradient-boosted ensemble that flags telecom subscribers likely to churn within 30 days. Engineered 40+ features and reached 0.91 ROC-AUC on the holdout set.",
    tech: ["Python", "Scikit-learn", "XGBoost", "Pandas", "SHAP"],
    image: "/projects/churn.svg",
    github: "https://github.com/tusharsurani/churn-predictor",
    demo: "https://example.com/churn",
    highlight: true,
  },
  {
    slug: "image-classifier-cnn",
    title: "Plant Disease Classifier",
    category: "Deep Learning",
    description:
      "CNN trained on 50k leaf images to detect 14 plant diseases. Achieves 97% top-1 accuracy and exports to TF-Lite for on-device inference.",
    tech: ["TensorFlow", "Keras", "OpenCV", "TF-Lite"],
    image: "/projects/leaf.svg",
    github: "https://github.com/tusharsurani/plant-disease-cnn",
  },
  {
    slug: "stock-market-dashboard",
    title: "Stock Market Insights Dashboard",
    category: "Data Analysis",
    description:
      "Interactive Tableau / Power BI dashboard surfacing trends, volatility and sector rotation across NIFTY 500 with daily ETL refresh.",
    tech: ["Power BI", "Tableau", "SQL", "Pandas"],
    image: "/projects/stocks.svg",
    demo: "https://example.com/stocks",
  },
  {
    slug: "sentiment-analyzer",
    title: "Tweet Sentiment Analyser",
    category: "Deep Learning",
    description:
      "Fine-tuned DistilBERT on a custom 30k tweet corpus to classify sentiment in real time, served via a FastAPI micro-service.",
    tech: ["PyTorch", "Hugging Face", "FastAPI", "Docker"],
    image: "/projects/sentiment.svg",
    github: "https://github.com/tusharsurani/tweet-sentiment",
    demo: "https://example.com/sentiment",
  },
  {
    slug: "covid-eda",
    title: "COVID-19 Trend Explorer",
    category: "Data Analysis",
    description:
      "End-to-end EDA notebook covering 200+ countries, with statistical tests and an animated Plotly storyline of the pandemic's spread.",
    tech: ["Pandas", "NumPy", "Plotly", "Jupyter"],
    image: "/projects/covid.svg",
    github: "https://github.com/tusharsurani/covid-eda",
  },
  {
    slug: "ml-portfolio-app",
    title: "ML Playground",
    category: "Web Apps",
    description:
      "Streamlit app hosting eight of my trained models behind a unified UI — upload data, tweak hyper-params, view metrics live.",
    tech: ["Streamlit", "Python", "Scikit-learn", "Plotly"],
    image: "/projects/playground.svg",
    github: "https://github.com/tusharsurani/ml-playground",
    demo: "https://example.com/playground",
  },
];

// ---------------------------------------------------------------------------
// Experience timeline
// ---------------------------------------------------------------------------
export type TimelineKind =
  | "Education"
  | "Internship"
  | "Certification"
  | "Project";

export type TimelineEntry = {
  kind: TimelineKind;
  title: string;
  organisation: string;
  period: string;
  location?: string;
  description: string;
  bullets?: string[];
  icon: LucideIcon;
};

export const timeline: TimelineEntry[] = [
  {
    kind: "Education",
    title: "B.E. in Computer Science Engineering",
    organisation: "Gujarat Technological University",
    period: "2021 — 2025",
    location: "Ahmedabad, Gujarat",
    description:
      "Specialised in Data Science with a focus on machine learning, statistics and full-stack development.",
    bullets: [
      "Coursework: ML, Deep Learning, Statistics, Algorithms, DBMS",
      "Final-year capstone on multi-modal disease detection",
      "Active member of the AI / ML student chapter",
    ],
    icon: GraduationCap,
  },
  {
    kind: "Internship",
    title: "Data Science Intern",
    organisation: "Placeholder Analytics Pvt. Ltd.",
    period: "Summer 2024",
    location: "Remote",
    description:
      "Built end-to-end ML pipelines for customer-segmentation that drove a 12% lift in campaign engagement.",
    bullets: [
      "Productionised a clustering model with Airflow and Docker",
      "Designed Tableau dashboards shipped to 30+ stakeholders",
    ],
    icon: Briefcase,
  },
  {
    kind: "Certification",
    title: "Deep Learning Specialisation",
    organisation: "DeepLearning.AI / Coursera",
    period: "2024",
    description:
      "Five-course specialisation by Andrew Ng covering CNNs, RNNs, attention and transformer architectures.",
    icon: Award,
  },
  {
    kind: "Certification",
    title: "Google Data Analytics Certificate",
    organisation: "Google / Coursera",
    period: "2023",
    description:
      "Hands-on training in SQL, R, Tableau and the full data analytics workflow.",
    icon: Award,
  },
  {
    kind: "Project",
    title: "Multi-modal Disease Detection (Capstone)",
    organisation: "B.E. Final Year Project",
    period: "2024 — 2025",
    description:
      "Combined chest X-ray imagery with structured patient vitals using a late-fusion neural network for early disease screening.",
    bullets: [
      "Built two-tower model in PyTorch (CNN + tabular MLP)",
      "Reported 0.94 ROC-AUC across 6 disease classes",
    ],
    icon: FolderGit2,
  },
];
