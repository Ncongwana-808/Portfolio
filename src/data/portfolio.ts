export const profile = {
  name: "Lwazi Ncongwana",
  location: "Clermont, KwaZulu-Natal, South Africa",
  email: "lwazikhulu273@gmail.com",
  phone: "068 370 1694",
  github: "https://github.com/Ncongwana-808?tab=repositories",
  githubProfile: "https://github.com/Ncongwana-808",
  linkedin: "https://www.linkedin.com/in/lwazi-ncongwana-a960012a9",
  headline: "ICT Graduate · ERP & Odoo Developer · Backend & Database Enthusiast",
  summary:
    "An Information and Communications Technology graduate from Durban University of Technology (2026) with hands-on experience troubleshooting software and database issues on a live Odoo ERP system, building expertise in backend engineering, databases, and enterprise software integration.",
  languages: ["Zulu (Fluent)", "English (Fluent)"],
};

export const education = [
  {
    institution: "Durban University of Technology (DUT)",
    location: "Durban",
    qualification: "Bachelor of Information and Communications Technology (BICT)",
    period: "2026",
    status: "Completed",
    focusAreas: [
      "Software Development",
      "Database Management",
      "Web Development",
      "Systems Analysis & Design",
      "Mobile Application Development",
    ],
  },
  {
    institution: "Sthengile Senior Secondary School",
    location: "Durban",
    qualification: "Matric",
    period: "2022",
    status: "Completed",
    focusAreas: [],
  },
];

export const experience = {
  role: "Software Development Intern",
  company: "XRA (Pty) Ltd",
  location: "KwaZulu-Natal, South Africa",
  period: "2026 – Present",
  description:
    "XRA works with ERP solutions, particularly Odoo, helping businesses implement, configure, and customise business management systems.",
  highlights: [
    "Troubleshoot and resolve software issues on a live Odoo ERP system using application logs, code, and database analysis.",
    "Test software changes to confirm they work correctly and meet business requirements.",
    "Work with SQL and PostgreSQL for database management, data imports, and data validation.",
    "Develop and customise Odoo ERP functionality and custom modules using Python and XML, based on business requirements.",
  ],
};

export const technicalWork = [
  {
    title: "Odoo Invoice Status Investigation",
    tag: "ERP Logic & Accounting",
    stack: ["Odoo 18", "Python", "PostgreSQL"],
    summary:
      "Investigated Odoo invoice status behaviour to understand differences between calculations based on delivered quantities versus invoiced quantities across partial and full invoicing.",
    points: [
      "Analysed sales order, delivered, and invoiced quantity workflows",
      "Evaluated potential changes without disrupting standard accounting logic",
    ],
  },
  {
    title: "Custom Odoo Invoice Reporting",
    tag: "Reporting & QWeb",
    stack: ["Odoo Studio", "QWeb", "Python", "PostgreSQL"],
    summary:
      "Worked on customising invoice reports to retrieve and display additional business information from related records.",
    points: [
      "Integrated External Order Number and Sales Order customer references",
      "Modified existing QWeb report layouts and invoice templates",
    ],
  },
  {
    title: "Odoo Database Restoration & Setup",
    tag: "Database & Environment",
    stack: ["PostgreSQL", "Windows", "Python", "Odoo"],
    summary:
      "Set up local Odoo development environments and restored existing PostgreSQL database backups for testing and troubleshooting.",
    points: [
      "Configured PostgreSQL users, permissions, and extensions",
      "Managed custom addons and resolved database dependency issues",
    ],
  },
  {
    title: "Sage Pastel Partner & Odoo Integration Research",
    tag: "Integration Research",
    stack: ["Sage Pastel Partner", "Odoo", "Python", "SDKs / APIs"],
    summary:
      "Conducted technical research into integrating Sage Pastel Partner with Odoo, evaluating SDK access, licensing, and system communication.",
    points: [
      "Explored Sage Pastel Partner Developer SDK and authorisation requirements",
      "Documented compatibility, client licensing, and testing considerations",
    ],
  },
];

export const projects = [
  {
    title: "Lost In Space",
    category: "Personal",
    status: "In Progress",
    stack: ["Next.js 15", "React", "Tailwind CSS", "Git / GitHub"],
    description:
      "A web development project built with the Next.js 15 and React ecosystem, practicing modern frontend workflows, dependency management, and Git branching.",
    link: "https://github.com/Ncongwana-808?tab=repositories",
  },
  {
    title: "Home Server & Infrastructure Exploration",
    category: "Personal",
    status: "Exploration",
    stack: ["Linux", "Networking", "Self-Hosting"],
    description:
      "Exploring repurposing existing laptop hardware into a local Linux home server for self-hosted applications, storage, and remote access.",
  },
  {
    title: "Articulation Project",
    category: "Personal",
    status: "In Exploration",
    stack: ["Software Development"],
    description:
      "A separate coding project currently under exploration to build practical software development experience.",
  },
  {
    title: "Student Recruitment Android Application",
    category: "Academic",
    status: "Academic Project",
    stack: ["Kotlin", "Firebase", "Android"],
    description:
      "An academic mobile application focused on student recruitment workflows, built with Kotlin and Firebase.",
  },
  {
    title: "Database Development Project",
    category: "Academic",
    status: "Academic Project",
    stack: ["SQL", "ERD", "Database Design"],
    description:
      "An academic database engineering project covering relational schema design, Entity Relationship Diagrams, and SQL querying.",
  },
  {
    title: "Website Development Project",
    category: "Academic",
    status: "Academic Project",
    stack: ["JavaScript", "HTML", "CSS"],
    description:
      "An academic web development project applying core frontend technologies to build a structured web interface.",
  },
];

export const skillGroups = [
  {
    title: "Troubleshooting & Support",
    items: [
      { name: "Troubleshooting & Debugging", level: "Practical experience" },
      { name: "Log Analysis", level: "Practical experience" },
      { name: "Software Testing", level: "Practical experience" },
      { name: "Problem Solving", level: "Core strength" },
    ],
  },
  {
    title: "ERP & Databases",
    items: [
      { name: "Odoo ERP & Studio", level: "Practical ERP experience" },
      { name: "QWeb / XML", level: "Practical experience" },
      { name: "PostgreSQL & SQL", level: "Practical exposure" },
      { name: "Data Imports & Validation", level: "Practical experience" },
      { name: "DBeaver", level: "Practical experience" },
    ],
  },
  {
    title: "Languages & Tools",
    items: [
      { name: "Python", level: "Practical experience" },
      { name: "Git & GitHub", level: "Comfortable" },
      { name: "Next.js / HTML / CSS", level: "Project experience" },
      { name: "JavaScript", level: "Beginner" },
      { name: "Kotlin & Firebase", level: "Academic exposure" },
    ],
  },
];

export const strengths = [
  "Analytical problem-solving",
  "Technical troubleshooting",
  "Independent research",
  "Technical communication",
  "Understanding business requirements",
  "Working with existing systems",
  "Version control & Git workflows",
  "Adaptability & fast learning",
];
