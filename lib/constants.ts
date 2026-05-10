export const SITE = {
  name: "Tushar Surani",
  shortName: "TS",
  title: "Tushar Surani — Data Scientist & ML Engineer",
  description:
    "Portfolio of Tushar Surani — B.E. Computer Science graduate specialising in Data Science, Machine Learning, and Deep Learning. Based in Ahmedabad, India.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tusharsurani.dev",
  keywords: [
    "Tushar Surani",
    "Data Scientist",
    "Machine Learning Engineer",
    "Deep Learning",
    "Python",
    "TensorFlow",
    "Portfolio",
    "Ahmedabad",
    "B.E. Computer Science",
  ],
} as const;

export const NAV_LINKS = [
  { id: "hero", label: "Home", href: "#hero" },
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const ROLES = [
  "Data Scientist",
  "ML Engineer",
  "Problem Solver",
] as const;
