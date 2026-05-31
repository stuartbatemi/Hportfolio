export const PROFILE = {
  name:      "Happiness Respis Pasipaola",
  initials:  "HRP",
  role:      "Data Science Student",
  tagline:   "I turn messy data into clear decisions.",
  bio:       "Passionate about statistical modelling, machine learning, and building full-stack tools that make data useful. Based in Dar es Salaam, Tanzania.",
  email:     "hpasipaola@gmail.com",
  github:    "https://github.com/johndoe",
  linkedin:  "https://linkedin.com/in/johndoe",
  location:  "Dar es Salaam, TZ",
  available: true,
  avatar:    "/images/profile.jpeg",  // ← change to "/images/photo.jpg" when ready
};

export const SKILLS = [
  { name: "Python",       level: 4, group: "Data"  },
  { name: "R",            level: 3, group: "Data"  },
  { name: "SQL",          level: 4, group: "Data"  },
  { name: "Pandas",       level: 3, group: "Data"  },
  { name: "Scikit-learn", level: 3, group: "Data"  },
  { name: "Matplotlib",   level: 3, group: "Data"  },
  { name: "NumPy",        level: 3, group: "Data"  },
  { name: "HTML & CSS",   level: 4, group: "Web"   },
  { name: "JavaScript",   level: 3, group: "Web"   },
  { name: "React",        level: 3, group: "Web"   },
  { name: "PHP",          level: 3, group: "Web"   },
  { name: "Laravel",      level: 2, group: "Web"   },
  { name: "Node.js",      level: 2, group: "Web"   },
  { name: "Git",          level: 3, group: "Tools" },
  { name: "Jupyter",      level: 4, group: "Tools" },
  { name: "MySQL",        level: 3, group: "Tools" },
  { name: "VS Code",      level: 4, group: "Tools" },
];

export const PROJECTS = [
  {
    id:          "01",
    title:       "Customer Churn Prediction",
    category:    "Machine Learning",
    year:        "2024",
    description: "Supervised ML pipeline predicting telecom churn using logistic regression, random forest & XGBoost. Achieved 91% accuracy with actionable retention recommendations.",
    stack:       ["Python", "Scikit-learn", "XGBoost", "Pandas"],
    link:        "https://github.com/johndoe",
  },
  {
    id:          "02",
    title:       "COVID-19 Africa Dashboard",
    category:    "Data Visualisation",
    year:        "2024",
    description: "Interactive R Shiny dashboard visualising COVID-19 trends across 54 African countries with time-series analysis and comparative heat maps.",
    stack:       ["R", "Shiny", "ggplot2", "dplyr"],
    link:        "https://github.com/johndoe",
  },
  {
    id:          "03",
    title:       "Student Performance Analytics",
    category:    "Full-Stack",
    year:        "2024",
    description: "Full-stack web app collecting student data, running regression analysis on performance predictors, and surfacing results via a Laravel dashboard.",
    stack:       ["PHP", "Laravel", "MySQL", "Python"],
    link:        "https://github.com/johndoe",
  },
];

export const EDUCATION = [
  {
    degree: "BSc Data Science",
    school: "University — Dar es Salaam",
    period: "2022 – Present",
    note:   "Statistical modelling · Machine learning · Data engineering",
  },
  {
    degree: "Web Development Certificate",
    school: "Self-directed / Online",
    period: "2023",
    note:   "HTML · CSS · JavaScript · React · PHP · Laravel",
  },
];