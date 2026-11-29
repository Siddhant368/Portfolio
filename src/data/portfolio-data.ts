
import {
  AboutData,
  CertificationItem,
  ContactInfo,
  EducationItem,
  ExperienceItem,
  HeroData,
  NavItem,
  ProjectItem,
  SkillCategory,
} from "@/types";

// ==============================
// NAVIGATION DATA
// ==============================

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", iconName: "home" },
  { label: "About", href: "#about", iconName: "about" },
  { label: "Skills", href: "#skills", iconName: "skills" },
  { label: "Projects", href: "#projects", iconName: "projects" },
  { label: "Contact", href: "#contact", iconName: "contact" },
];

// ==============================
// HERO SECTION
// ==============================

export const HERO_DATA: HeroData = {
  badge: "Available for Opportunities",
  name: "Siddhant Singh Rajput",
  title: "Full Stack Developer",
  description:
    "Building modern, scalable, and user-friendly web applications. Passionate about translating complex engineering challenges into sleek, high-performance digital experiences.",

  primaryCta: {
    label: "View My Work",
    href: "#projects",
  },

  secondaryCta: {
    label: "Download Resume",
    href: "/resume.pdf",
  },

  socialLinks: [
    {
      name: "GitHub",
      href: "https://github.com/Siddhant368",
      icon: "github",
      ariaLabel: "Visit Siddhant's GitHub profile",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/siddhant-singh-sp0319/",
      icon: "linkedin",
      ariaLabel: "Connect with Siddhant on LinkedIn",
    },
    {
      name: "Email",
      href: "mailto:siddhantsingh0319@gmail.com",
      icon: "email",
      ariaLabel: "Send an email to Siddhant",
    },
  ],
};

// ==============================
// ABOUT SECTION
// ==============================

export const ABOUT_DATA: AboutData = {
  name: "Siddhant Singh Rajput",
  role: "Full Stack Developer",

  description:
    "I'm a passionate Full Stack Developer who enjoys building modern, scalable and user-friendly web applications. I work with frontend and backend technologies and love learning new tools and solving real-world problems through code.",

  intro:
    "Driven by curiosity and a commitment to software craftsmanship, I focus on building cohesive digital products from database schemas up to polished user interfaces.",

  interests: [
    "Full Stack Architecture & RESTful Services",
    "Modern Frontend Frameworks & Design Systems",
    "Real-World Problem Solving Through Clean Code",
    "Performance Optimization & Responsive UI/UX",
  ],

  stats: [
    {
      value: "4+",
      label: "Projects Built",
      description:
        "Modern web applications designed and developed",
    },
    {
      value: "Full Stack",
      label: "Development",
      description:
        "End-to-end expertise across frontend and backend",
    },
    {
      value: "Continuous",
      label: "Learning",
      description:
        "Exploring new paradigms, tools, and best practices",
    },
  ],
};

// ==============================
// SKILLS SECTION
// ==============================

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend Development",
    description:
      "Crafting fast, accessible, and responsive user interfaces",
    iconName: "frontend",

    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
    ],
  },

  {
    title: "Backend Development",
    description:
      "Designing robust server architectures and APIs",
    iconName: "backend",

    skills: [
      "Node.js",
      "Express.js",
      "NestJS",
      "REST APIs",
    ],
  },

  {
    title: "Databases & Caching",
    description:
      "Managing reliable, scalable, and high-performance data",
    iconName: "database",

    skills: [
      "MongoDB",
      "PostgreSQL",
      "Redis",
    ],
  },

  {
    title: "Tools & DevOps",
    description:
      "Modern workflows, version control, and deployment pipelines",
    iconName: "tools",

    skills: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Vercel",
      "Render",
    ],
  },
];

// ==============================
// EDUCATION SECTION
// ==============================

export const EDUCATION_DATA: EducationItem = {
  degree: "B.Tech in Computer Science Engineering",
  college: "Geetanjali Institute of Technical Studies (GITS)",
  status: "Final Year",
  field: "Computer Science & Engineering",

  highlights: [
    "Data Structures & Algorithms",
    "Database Management Systems",
    "Object-Oriented Programming",
    "Web Engineering & Systems Design",
  ],
};

// ==============================
// EXPERIENCE SECTION
// ==============================

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: "Full Stack Developer Intern",
    company: "WebSenor Pvt. Ltd., Udaipur",
    type: "Internship",

    description:
      "Worked on developing and maintaining web application modules, implementing responsive UI layouts, and integrating backend REST APIs.",

    skills: [
      "Full Stack Development",
      "React.js",
      "Node.js",
      "REST APIs",
      "Frontend Engineering",
    ],
  },
];

// ==============================
// CERTIFICATIONS SECTION
// ==============================

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    title: "MERN Stack Developer Certificate",
    issuer: "Full Stack Web Development",
    badgeText: "MERN Certified",
  },

  {
    title: "C++ NPTEL Certificate",
    issuer: "NPTEL",
    badgeText: "Programming in C++",
  },

  {
    title: "45-Day Grass Training",
    issuer: "Grass Academy",
    badgeText: "Technical Training",
  },
];

// ==============================
// PROJECTS SECTION
// ==============================

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "rtu-studyverse",
    title: "RTU StudyVerse",
    category: "Educational Platform",
    filterCategories: ["Full Stack", "Frontend"],

    description:
      "A student-focused educational platform that provides study materials, notes, previous year question papers and AI-powered learning assistance.",

    fullDescription:
      "RTU StudyVerse is a comprehensive academic resource hub engineered specifically for university students. It solves the friction of scattered study materials by organizing syllabus-aligned notes, historical examination papers, and digital PDF assets in a unified interface, augmented with an integrated Google Gemini AI chatbot to clarify concepts in real time.",

    features: [
      "Notes and PDF resources",
      "Previous year question papers",
      "Gemini AI chatbot",
      "Admin dashboard",
      "User authentication",
    ],

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini API",
    ],

    iconType: "education",
    githubUrl: "https://github.com/Siddhant368",
    liveDemoUrl: "https://rtuweb.vercel.app/",
  },

  {
    id: "foodhub",
    title: "FoodHub",
    category: "Restaurant SaaS Platform",
    filterCategories: ["Full Stack", "Backend"],

    description:
      "A restaurant management platform designed to simplify restaurant operations, menu management and order workflows.",

    fullDescription:
      "FoodHub is a specialized SaaS solution built to streamline restaurant workflows from floor orders to kitchen updates. It provides food business operators with granular control over menu items, categorization, and live order states, secured by role-based access controls and an analytical admin dashboard.",

    features: [
      "Restaurant management",
      "Menu and category management",
      "Role-based authentication",
      "Order management",
      "Admin dashboard",
    ],

    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
    ],

    iconType: "restaurant",
    githubUrl: "https://github.com/Siddhant368/FoodDash",
    liveDemoUrl: "https://fooddashsidd.vercel.app/",
  },
   

  {
    id: "pgmitra",
    title: "PGMitra",
    category: "PG Management Platform",
    filterCategories: ["Full Stack", "Backend"],

    description:
      "A smart PG management platform designed to help PG owners manage students, rooms, rent and daily operations.",

    fullDescription:
      "PGMitra is an operational management platform crafted for PG and hostel owners. It consolidates tenant onboarding, room allocation, recurring rent tracking, and attendance logs into a centralized dashboard, eliminating manual paperwork and enhancing operational clarity.",

    features: [
      "Student management",
      "Room management",
      "Rent tracking",
      "Attendance management",
      "Owner dashboard",
    ],

    technologies: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "MongoDB",
      "Tailwind CSS",
    ],

    iconType: "pg",
    githubUrl: "https://github.com/Siddhant368/Pg-Mitra",
    liveDemoUrl: "https://pg-mitra-sidd.vercel.app/",
  },

  {
    id: "image-gallery",
    title: "Image Gallery",
    category: "Image Gallery Platform",
    filterCategories: ["Full Stack", "Frontend"],

    description:
      "A modern image gallery application providing a clean interface to explore and manage images.",

    fullDescription:
      "Image Gallery is a web-based project focused on presenting and organizing images through a modern gallery interface. It provides an engaging visual browsing experience with a clean and responsive design.",

    features: [
      "Image gallery interface",
      "Image browsing",
      "Visual content presentation",
      "Responsive design",
    ],

    technologies: [
      "React.js",
      "JavaScript",
      "Web Development",
    ],

    iconType: "education",
    githubUrl: "https://github.com/Siddhant368",
    liveDemoUrl: "https://image-gallery-six-ruddy.vercel.app/",
  },

  {
    id: "netflix-clone",
    title: "Netflix Clone",
    category: "Entertainment Platform",
    filterCategories: ["Frontend"],

    description:
      "A Netflix-inspired streaming platform interface featuring a modern entertainment browsing experience.",

    fullDescription:
      "Netflix Clone is a frontend web development project inspired by the Netflix streaming platform. It focuses on recreating an entertainment-oriented interface with modern layouts and responsive design.",

    features: [
      "Netflix-inspired UI",
      "Entertainment browsing interface",
      "Movie and series presentation",
      "Responsive layout",
    ],

    technologies: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
    ],

    iconType: "restaurant",
    githubUrl: "https://github.com/Siddhant368",
    liveDemoUrl: "https://netflix-clone-sidd.vercel.app/",
  },

  {
    id: "agentforge",
    title: "AgentForge AI",
    category: "AI & Automation Platform",
    filterCategories: ["Full Stack", "Backend"],

    description:
      "An AI-powered automation platform designed to build and manage intelligent workflows using modern AI technologies.",

    fullDescription:
      "AgentForge AI is an AI and automation platform combining a Next.js frontend with a Python FastAPI backend. It explores AI agents, intelligent workflow management and AI-powered automation using modern AI development technologies.",

    features: [
      "AI-powered automation",
      "Intelligent workflow management",
      "AI agent integration",
      "Python FastAPI backend",
      "OpenAI integration",
    ],

    technologies: [
      "Next.js 15",
      "TypeScript",
      "Python",
      "FastAPI",
      "LangChain",
      "OpenAI",
    ],

    iconType: "education",
    githubUrl: "https://github.com/Siddhant368/AgentForge",
    liveDemoUrl: "https://agent-forge-drab-two.vercel.app/",
  },

  {
    id: "devnotes",
    title: "DevNotes",
    category: "Developer Productivity Platform",
    filterCategories: ["Full Stack", "Frontend"],

    description:
      "A developer-focused platform designed to organize programming notes and technical learning resources.",

    fullDescription:
      "DevNotes is a developer productivity project focused on organizing technical knowledge and programming notes through a dedicated web interface.",

    features: [
      "Developer notes interface",
      "Programming knowledge organization",
      "Technical learning resources",
      "Clean user interface",
    ],

    technologies: [
      "Next.js",
      "TypeScript",
      "React.js",
      "Tailwind CSS",
    ],

    iconType: "education",
    githubUrl: "https://github.com/Siddhant368",
    liveDemoUrl: "https://devnotes-gilt.vercel.app/",
  },

  {
    id: "pgmitra-admin",
    title: "PG Mitra Admin Dashboard",
    category: "PG Management Admin Platform",
    filterCategories: ["Full Stack", "Backend"],

    description:
      "An admin dashboard for managing PG properties, owners, students and hostel management operations.",

    fullDescription:
      "PG Mitra Admin Dashboard is an administrative interface for the PG Mitra management platform. It provides centralized administration for managing PG properties and overseeing platform operations.",

    features: [
      "Admin authentication",
      "PG property management",
      "Owner management",
      "Student management",
      "Room and bed management",
      "Administrative dashboard",
    ],

    technologies: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "MongoDB",
      "Tailwind CSS",
    ],

    iconType: "pg",
    githubUrl: "https://github.com/Siddhant368/Pg-Mitra",
    liveDemoUrl: "https://adminmitra.vercel.app/login",
  },

];

// ==============================
// CONTACT SECTION
// ==============================

export const CONTACT_INFO: ContactInfo = {
  email: "siddhantsingh0319@gmail.com",
  location: "Udaipur, Rajasthan, India",
  availability: "Available for Opportunities",
  githubUrl: "https://github.com/Siddhant368",
  linkedinUrl: "https://www.linkedin.com/in/siddhant-singh-sp0319/",
  resumeUrl: "/resume.pdf",
};

// ==============================
// CODE SNIPPET
// ==============================

export const CODE_SNIPPET = `// developer.config.ts

export const developer = {
  name: "Siddhant Singh Rajput",
  role: "Full Stack Developer",

  skills: {
    frontend: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS"
    ],

    backend: [
      "Node.js",
      "Express.js",
      "NestJS",
      "REST APIs"
    ],

    database: [
      "MongoDB",
      "PostgreSQL",
      "Redis"
    ],

    tools: [
      "Git",
      "GitHub",
      "Postman",
      "Vercel"
    ]
  },

  status: "Crafting modern web experiences",
  availableForHire: true
};`;
