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
    slug: "chalkmore-website",
    category: "Institutional Platform",
    title: "Chalkmore — School ERP & Web Platform",
    shortTitle: "Chalkmore Web",
    description:
      "Chalkmore is an all-in-one school management system and institutional web portal designed to centralize attendance, fee management, staff payroll, photo ID card generation, academic timetables, and parent communication into a unified platform. Built so every role—Admins, Teachers, Parents, and Students—gets tailored views without clutter.",
    highlights: [
      "Attendance & Absence Alerts in seconds",
      "Automated Fee Invoicing & Receipts",
      "Staff Payroll & Expenditure tracking",
      "Instant Photo ID Card Generator",
      "Multi-Role Access (Super Admin, Admins, Parents, Students)"
    ],
    tags: ["Next.js", "Laravel", "PHP", "MySQL", "Tailwind CSS", "Livewire"],
    url: "https://chalkmore.com/",
    featured: true,
    accentColor: "#6366f1",
    mockupType: "chalkmore-web" as const,
    images: [
      "/assets/chalkmore website/Screenshot From 2026-08-28 17-46-38.png",
      "/assets/chalkmore website/Screenshot From 2026-08-28 17-46-49.png",
      "/assets/chalkmore website/Screenshot From 2026-08-28 17-47-13.png",
      "/assets/chalkmore website/Screenshot From 2026-08-28 17-48-07.png",
      "/assets/chalkmore website/Screenshot From 2026-08-28 17-48-26.png",
      "/assets/chalkmore website/Screenshot From 2026-08-28 17-48-35.png",
    ],
  },
  {
    id: "02",
    slug: "carelixy",
    category: "AI Healthcare Platform",
    title: "Carelixy — Clinical AI & Health OS",
    shortTitle: "Carelixy Platform",
    description:
      "Carelixy is an AI-powered clinical intelligence platform designed for medical diagnosis, symptom analysis, patient triage, and telemedicine automation. Features predictive analytics, EHR interoperability via HL7 FHIR, document OCR, and real-time clinical decision support built with HIPAA-compliant security standards.",
    highlights: [
      "AI Diagnosis & NLP Symptom Checker Engine",
      "Clinical Data Lake & HL7 FHIR Interoperability",
      "Automated Telemedicine & Patient Triage",
      "HIPAA Compliant & SOC 2 Certified Security",
      "Real-Time Population Health & Operational Analytics"
    ],
    tags: ["Next.js", "React", "FastAPI", "PostgreSQL", "AI / RAG", "OCR", "AWS", "HL7 FHIR"],
    url: "https://carelixy.com/",
    featured: false,
    accentColor: "#00ff88",
    mockupType: "carelixy" as const,
    images: [
      "/assets/carelixy/Screenshot From 2026-08-28 17-34-55.png",
      "/assets/carelixy/Screenshot From 2026-08-28 17-35-08.png",
      "/assets/carelixy/Screenshot From 2026-08-28 17-35-17.png",
      "/assets/carelixy/Screenshot From 2026-08-28 17-35-45.png",
      "/assets/carelixy/Screenshot From 2026-08-28 17-35-59.png",
      "/assets/carelixy/Screenshot From 2026-08-28 17-36-11.png",
    ],
  },
  {
    id: "03",
    slug: "chalkmore-app",
    category: "Mobile Application",
    title: "Chalkmore Mobile App — Parent & Student Portal",
    shortTitle: "Chalkmore Mobile App",
    description:
      "Cross-platform React Native mobile application providing parents, students, and teachers on-the-go access to real-time attendance alerts, fee invoice updates, academic progress reports, daily class timetables, and instant school broadcast announcements directly from their smartphone.",
    highlights: [
      "Instant Attendance & Exam Score Notifications",
      "Fee Dues & Online Payment Status",
      "Direct Parent-Teacher Communication",
      "Class Timetables & School Calendar"
    ],
    tags: ["React Native", "Expo", "Laravel REST API", "Push Notifications", "Android & iOS"],
    url: "https://chalkmore.com/",
    featured: false,
    accentColor: "#ec4899",
    mockupType: "chalkmore-app" as const,
    images: [
      "/assets/chalkmore app/WhatsApp Image 2026-08-21 at 23.06.25 (1).jpeg",
      "/assets/chalkmore app/WhatsApp Image 2026-08-21 at 23.06.25 (2).jpeg",
      "/assets/chalkmore app/WhatsApp Image 2026-08-21 at 23.06.25.jpeg",
      "/assets/chalkmore app/WhatsApp Image 2026-08-21 at 23.06.26 (1).jpeg",
      "/assets/chalkmore app/WhatsApp Image 2026-08-21 at 23.06.26 (2).jpeg",
      "/assets/chalkmore app/WhatsApp Image 2026-08-21 at 23.06.26.jpeg",
    ],
  },
  {
    id: "04",
    slug: "agroconnect",
    category: "Mobile Application",
    title: "AgroConnect — Farmer & FSP Field App",
    shortTitle: "AgroConnect",
    description:
      "A React Native mobile application connecting farmers and field service providers (FSPs) to streamline agricultural data collection, field visit logging, crop diagnostics, and multi-stage compliance audit workflows with full offline synchronization capability.",
    highlights: [
      "Offline-First Data Collection & Sync",
      "Farmer & Field Agent Audit Workflows",
      "FSP Service Scheduling & Crop Diagnostics"
    ],
    tags: ["React Native", "APIs", "Mobile", "Offline SQLite", "Field Operations"],
    url: "#",
    featured: false,
    accentColor: "#10b981",
    mockupType: "agroconnect" as const,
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
    company: "One Aim IT Solutions",
    role: "Software Developer",
    period: "Jul 2025 — Nov 2025",
    description:
      "Worked as a Software Developer at One Aim IT Solutions building and improving application features, working with modern web technologies, APIs, databases and software development workflows.",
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
  bio: "I'm a Computer Science student and Full-Stack Developer who builds end-to-end products — from scalable architectures and backend systems to web apps, mobile apps, and AI-powered platforms.",
  bioSecondary: "I've partnered with startups and clients across healthcare, education, and SaaS, and I also build technology products through Liomonk. Great software isn't just code — it's understanding real problems, making thoughtful engineering decisions, and shipping products people actually use.",
  focus: "Web, Mobile, Backend & AI Platforms",
  domains: "Healthcare · Education · SaaS",
};
