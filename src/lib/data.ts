// src/lib/data.ts
export interface Project {
  title: string;
  badge: string;
  date?: string;
  tagline: string;
  description: string;
  engineeringHighlight: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const PERSONAL_INFO = {
  name: "Dipansh Bhaskar Gore",
  title: "Full-Stack Developer | MERN & Next.js",
  location: "Maharashtra, India (Open to Relocate)",
  email: "dgore7078@gmail.com",
  resumeUrl: "/Dipansh Gore Resume.pdf",
  github: "https://github.com/DipanshGore",
  linkedin: "https://linkedin.com/in/dipansh-gore",
  summary:
    "Full-Stack Software Engineer specializing in Next.js (App Router), React 19, Node.js, TypeScript, and real-time WebSocket applications. Experienced in building end-to-end client-server systems, integrating LLM-powered features (Vercel AI SDK, OpenRouter API), managing complex application state with Zustand and TanStack React Query, and deploying full-stack applications on Vercel and Render.",
};

export const PROJECTS: Project[] = [
  {
    title: "OrbitChat",
    badge: "Real-Time AI & WebSockets",
    date: "November 2026",
    tagline: "Real-Time Messaging & AI Platform with 15–35ms relay latency and live presence tracking.",
    description:
      "Built an end-to-end messaging platform handling 14 Socket.io events across 4 room types with instant optimistic UI updates, backed by 6 Prisma ORM relational tables and 28 REST API endpoints with cursor pagination (30 messages/batch), automated boot seeding, unread counters, voice notes, and 15 MB media uploads.",
    engineeringHighlight:
      "Integrated OrbitBot AI via Vercel AI SDK and OpenRouter (GPT-4o-mini) to summarize 25 channel messages in ~2s (/summarize) with a <10ms rule-based fallback for offline resilience, paired with a 7-endpoint dual-layer cross-origin auth flow (HTTP-only cookies + Bearer token persistence in localStorage) preventing 3rd-party cookie drop issues on mobile Safari and modern browsers.",
    tags: ["Next.js 16", "TypeScript", "Socket.io", "Prisma ORM", "Tailwind CSS", "Vercel AI SDK"],
    liveUrl: "https://orbitchat-seven.vercel.app",
    githubUrl: "https://github.com/DipanshGore/orbitchat",
  },
  {
    title: "AgriZONE",
    badge: "Farm-to-Consumer Marketplace",
    date: "July 2025 – November 2026",
    tagline: "Full-stack MERN marketplace with 10 lazy-loaded React 19 pages and 28 Express.js REST endpoints.",
    description:
      "Developed a full-stack MERN marketplace backed by 4 Mongoose schemas on MongoDB Atlas (deployed on Vercel and Render) with JWT authentication, 3-role RBAC (admin, farmer, customer), bcrypt hashing, a 5 MB Multer + Cloudinary image upload pipeline, and hero video compression cutting payload size by ~95% (45 MB → 2.3 MB WebM).",
    engineeringHighlight:
      "Engineered Razorpay checkout & COD workflows with server-side price validation, HMAC-SHA256 timing-safe verification, idempotency guards, and atomic MongoDB $inc stock rollback to prevent overselling.",
    tags: ["React 19", "Node.js", "Express.js", "MongoDB", "Razorpay", "Cloudinary"],
    liveUrl: "https://agrizone-izdo.vercel.app",
    githubUrl: "https://github.com/DipanshGore/agrizone",
  },
  {
    title: "Product Admin Dashboard",
    badge: "Next.js App Router",
    date: "September 2026",
    tagline: "Admin dashboard managing 194 products across 24 categories with deep-linkable URL state.",
    description:
      "Built a Next.js App Router dashboard with two-way URL query-parameter sync (page, limit, search, category, sortBy) and optimistic React state updates for full CRUD and detail-view workflows (List, Detail, Add, Edit, Delete) integrated with the DummyJSON REST API.",
    engineeringHighlight:
      "Improved API responsiveness with a 400ms search debounce and AbortController cancellation of stale Axios requests, preventing race conditions and redundant calls during rapid input.",
    tags: ["Next.js", "Tailwind CSS", "Axios", "AbortController", "Vercel"],
    liveUrl: "https://product-admin-dashboard-chi.vercel.app",
    githubUrl: "https://github.com/DipanshGore/product-admin-dashboard",
  },
];

export const SKILL_GROUPS = [
  {
    category: "Languages",
    skills: ["JavaScript (ES6+)", "TypeScript", "Python"],
  },
  {
    category: "Frontend",
    skills: ["React 19", "Next.js 16 (App Router, Turbopack)", "HTML5", "CSS3"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "RESTful APIs", "WebSockets (Socket.io)", "JWT Authentication", "RBAC", "Razorpay", "Multer"],
  },
  {
    category: "Databases & ORM",
    skills: ["Prisma ORM", "Mongoose", "MongoDB", "MongoDB Atlas", "PostgreSQL", "SQLite"],
  },
  {
    category: "Styling & UI",
    skills: ["Tailwind CSS v4", "Material UI", "Bootstrap", "Responsive Design", "Framer Motion"],
  },
  {
    category: "State & Architecture",
    skills: ["Zustand", "TanStack React Query", "React Hooks", "Context API", "Optimistic UI Updates"],
  },
  {
    category: "AI & Developer Tools",
    skills: ["Vercel AI SDK", "OpenRouter (GPT-4o-mini)", "Cloudinary", "Git", "GitHub", "CI/CD", "Vercel", "Render", "Postman", "Vite"],
  },
];

// Add this to the bottom of your src/lib/data.ts file



export const CERTIFICATIONS = [
  { 
    name: "AWS Educate Introduction to Cloud 101", 
    issuer: "Amazon" 
  },
  { 
    name: "MERN Stack Developer", 
    issuer: "JSpiders Hyderabad" 
  },
  { 
    name: "Build a Website with WordPress", 
    issuer: "Coursera" 
  },
  { 
    name: "Introduction to Next.js", 
    issuer: "Coursera"
  },
  { 
    name: "What Is Generative AI", 
    issuer: "Linkedin Learning"
  },
  { 
    name: "Generative AI Mastermind", 
    issuer: "OutSkill"
  }
];

export const SOFT_SKILLS = [
  "Agile Team Collaboration",
  "Technical Documentation",
  "Cross-functional Communication",
  "Rapid Problem Solving",
  "Adaptability to AI Tooling (Copilot/Cursor)"
];

// Add this to the bottom of src/lib/data.ts

export const CURRENTLY_LEARNING = [
  {
    id: "01",
    title: "Next.js",
    focus: "App Router • Server Components • Server Actions • SSR/SSG",
    evidence: "Built → OrbitChat & Admin Dashboard",
    link: "#projects",
  },
  {
    id: "02",
    title: "TypeScript",
    focus: "Types • Interfaces • Generics • Utility Types",
    evidence: "Applying in → Full-Stack Projects",
  },
  {
    id: "03",
    title: "Modern Frontend Architecture",
    focus: "Component isolation • State management • Data fetching",
    evidence: "Improving → Existing Architectures",
  },
  {
    id: "04",
    title: "Performance & Accessibility",
    focus: "Core Web Vitals • Image optimization • Semantic HTML",
    evidence: "Optimizing → Lighthouse Scores",
  },
  {
    id: "05",
    title: "AI-Powered Development",
    focus: "Vercel AI SDK • OpenRouter (GPT-4o-mini) • Prompt engineering • Rule-based fallbacks",
    evidence: "Shipped → OrbitBot AI in OrbitChat",
    link: "#projects",
  },
];