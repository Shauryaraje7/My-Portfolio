// ============================================================
// PORTFOLIO DATA — Edit this file to update all content
// ============================================================

export const personalInfo = {
  name: "Shauryaraje Yadav",
  nameShort: "Shauryaraje",
  role: "Full-Stack Developer",
  headline: "I BUILD DIGITAL PRODUCTS, NOT JUST PROJECTS.",
  subheadline:
    "Full-Stack Developer building web, mobile, AI and business applications for startups, businesses and clients.",
  status: "Currently building with Liomonk",
  email: "shauryarajeyadav@gmail.com",
  github: "https://github.com/shauryaraje7",
  linkedin: "https://linkedin.com/in/shauryaraje",
  techStack: [
    "React",
    "Next.js",
    "React Native",
    "TypeScript",
    "Node.js",
    "PHP",
    "AWS",
  ],
  seoTitle: "Shauryaraje Yadav — Full-Stack Developer",
  seoDescription:
    "Full-Stack Developer building web, mobile, AI and business applications.",
};

export const projects = [
  {
    id: "01",
    slug: "carelixy",
    category: "AI Healthcare Platform",
    title: "Carelixy — AI Healthcare Platform",
    shortTitle: "Carelixy",
    description:
      "An AI-powered healthcare platform focused on clinical intelligence, healthcare workflows, analytics and intelligent medical applications.",
    tags: ["Next.js", "React", "FastAPI", "PostgreSQL", "AI", "RAG", "OCR", "AWS"],
    url: "https://carelixy.com/",
    featured: true,
    accentColor: "#00ff88",
    mockupType: "carelixy" as const,
  },
  {
    id: "02",
    slug: "chalkmore",
    category: "School ERP Platform",
    title: "Chalkmore — School ERP & Management Platform",
    shortTitle: "Chalkmore",
    description:
      "A full-stack school ERP designed to centralize academic and administrative operations, including students, teachers, classes, attendance, academic workflows and institutional management.",
    tags: ["Next.js", "Laravel", "PHP", "MySQL", "React Native", "Livewire"],
    url: "#",
    featured: false,
    accentColor: "#6366f1",
    mockupType: "chalkmore" as const,
  },
  {
    id: "03",
    slug: "agroconnect",
    category: "Mobile Application",
    title: "AgroConnect — Farmer & FSP Management App",
    shortTitle: "AgroConnect",
    description:
      "A React Native mobile application connecting farmers and FSPs while supporting field operations, data collection and agricultural audit workflows.",
    tags: ["React Native", "APIs", "Mobile", "Database"],
    url: "#",
    featured: false,
    accentColor: "#10b981",
    mockupType: "agroconnect" as const,
  },
  {
    id: "04",
    slug: "published-app",
    category: "Shipped Product",
    title: "Published Mobile Application",
    shortTitle: "Play Store App",
    description:
      "A production mobile application developed and shipped to the Google Play Store.",
    tags: ["React Native", "Expo", "Android", "Production"],
    url: "https://play.google.com/store",
    featured: false,
    accentColor: "#f59e0b",
    mockupType: "playstore" as const,
    badge: "LIVE ON GOOGLE PLAY",
  },
];

export const skills = [
  {
    category: "WEB",
    icon: "Globe",
    technologies: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
    description: "Building fast, accessible, and visually polished web applications and interfaces — from landing pages to complex dashboards.",
    relatedProjects: ["Carelixy", "Chalkmore"],
  },
  {
    category: "BACKEND",
    icon: "Server",
    technologies: ["Node.js", "Express.js", "FastAPI", "Django", "Flask", "PHP"],
    description: "Designing and building robust server-side systems, REST APIs, authentication flows, and business logic layers.",
    relatedProjects: ["Carelixy", "Chalkmore", "AgroConnect"],
  },
  {
    category: "MOBILE",
    icon: "Smartphone",
    technologies: ["React Native", "Expo", "Firebase", "REST APIs"],
    description: "Shipping cross-platform mobile applications with native feel, offline support, and push notifications.",
    relatedProjects: ["AgroConnect", "Published App", "Chalkmore"],
  },
  {
    category: "DATABASE",
    icon: "Database",
    technologies: ["PostgreSQL", "MongoDB", "Firebase", "pgvector"],
    description: "Modeling data for scale, building efficient queries, managing migrations, and integrating vector search for AI applications.",
    relatedProjects: ["Carelixy", "Chalkmore"],
  },
  {
    category: "CLOUD & DEVOPS",
    icon: "Cloud",
    technologies: ["AWS", "Docker", "Git", "GitHub"],
    description: "Deploying, scaling, and maintaining production infrastructure. CI/CD pipelines, containerisation, and cloud services.",
    relatedProjects: ["Carelixy"],
  },
  {
    category: "AI",
    icon: "Cpu",
    technologies: ["RAG", "OCR", "Vector Search", "AI Integrations"],
    description: "Integrating large language models, retrieval-augmented generation, document intelligence, and AI-powered workflows into real products.",
    relatedProjects: ["Carelixy"],
  },
];

export const experience = [
  {
    id: "01",
    company: "Liomonk",
    role: "Founder & Full Stack Developer",
    period: "Nov 2025 — Present",
    description:
      "Founded and developed Liomonk, a technology agency focused on building web and mobile applications and digital solutions for clients. Work directly with clients from requirements and architecture through development, deployment and iteration.",
    highlights: ["Client Work", "Product Development", "Web", "Mobile", "AI"],
    current: true,
  },
  {
    id: "02",
    company: "SmartFlows",
    role: "Software Developer",
    period: "Jul 2025 — Nov 2025",
    description:
      "Worked as a Software Developer building and improving application features, working with modern web technologies, APIs, databases and software development workflows.",
    highlights: ["Web Development", "APIs", "Database"],
    current: false,
  },
];

export const process = [
  {
    step: "01",
    title: "DISCOVER",
    description: "Understand the problem and requirements.",
  },
  {
    step: "02",
    title: "DESIGN",
    description: "Plan the experience, architecture and technical approach.",
  },
  {
    step: "03",
    title: "BUILD",
    description: "Develop the web, mobile, backend and integrations.",
  },
  {
    step: "04",
    title: "DEPLOY",
    description: "Ship production-ready software.",
  },
  {
    step: "05",
    title: "ITERATE",
    description: "Improve the product based on real feedback.",
  },
];

export const labProjects = [
  {
    title: "AI Experiments",
    description: "Exploring LLM integrations, RAG pipelines, and AI tooling. More details coming soon.",
    tag: "AI",
    icon: "Cpu",
    status: "WIP",
  },
  {
    title: "UI Experiments",
    description: "Pushing creative boundaries with animations, interactions and design systems. More details coming soon.",
    tag: "Design",
    icon: "Layers",
    status: "WIP",
  },
  {
    title: "Small Prototypes",
    description: "Weekend ideas and quick-build projects. More experiments coming soon.",
    tag: "Prototype",
    icon: "FlaskConical",
    status: "Coming Soon",
  },
];

export const about = {
  bio: "I'm a Computer Science student and full-stack developer who enjoys turning messy ideas into usable products. I've worked across startups, client projects and my own products, building web applications, mobile apps, ERP systems and AI-powered platforms.",
  university: "VIT Bhopal University",
  degree: "B.Tech Computer Science & Engineering",
  focus: "Web & Application Development",
  graduation: "August 2027",
};
