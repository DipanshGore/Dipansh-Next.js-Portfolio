// src/lib/data.ts
export interface Project {
  title: string;
  badge: string;
  tagline: string;
  description: string;
  engineeringHighlight: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const PERSONAL_INFO = {
  name: "Dipansh Gore",
  title: "Full-Stack Developer (MERN & Next.js)",
  location: "Maharashtra, India (Open to Relocate)",
  email: "dgore7078@gmail.com",
  resumeUrl: "/Dipansh Gore Resume.pdf",
  github: "https://github.com/DipanshGore",
  linkedin: "https://linkedin.com/in/dipansh-gore",
  summary:
    "Full-Stack Software Engineer specializing in Next.js 16 (App Router), React 19, Node.js, TypeScript, and real-time WebSocket architectures. Experienced in integrating Generative AI copilots (LLM APIs), managing complex state (Zustand, React Query), and deploying resilient applications on Vercel and Render.",
};

export const PROJECTS: Project[] = [
  {
    title: "OrbitChat",
    badge: "Real-Time AI & WebSockets",
    tagline: "Real-Time Messaging & AI Platform with 15–35ms relay latency and 0ms optimistic UI.",
    description:
      "Architected an end-to-end messaging platform handling 14 Socket.io events across 4 room types, backed by 6 Prisma ORM tables, 28 REST API endpoints with cursor pagination (30 messages/batch), unread counters, voice notes, and 15MB media uploads.",
    engineeringHighlight:
      "Integrated OrbitBot AI via Vercel AI SDK & OpenRouter (GPT-4o-mini) to summarize 25 messages in ~2s with a <10ms offline rule-based fallback, paired with a 7-endpoint dual-layer auth pipeline (HTTP-only cookies + Bearer token persistence).",
    tags: ["Next.js 16", "TypeScript", "Socket.io", "Prisma", "Tailwind CSS", "Vercel AI SDK"],
    liveUrl: "https://orbitchat-seven.vercel.app",
    githubUrl: "https://github.com/DipanshGore/orbitchat",
  },
  {
    title: "Product Admin Dashboard",
    badge: "Next.js App Router",
    tagline: "High-performance admin platform managing 194 products across 24 categories.",
    description:
      "Engineered a Next.js App Router dashboard with 5 two-way synced URL parameters (page, limit, search, category, sortBy) and optimistic local React state updates across 5 CRUD & detail-view workflows against DummyJSON API.",
    engineeringHighlight:
      "Eliminated asynchronous data race conditions during rapid typing by coupling a 400ms search debounce with native AbortController cancellation of stale Axios requests.",
    tags: ["Next.js", "Tailwind CSS", "Axios", "AbortController", "Vercel"],
    liveUrl: "https://product-admin-dashboard-chi.vercel.app",
    githubUrl: "https://github.com/DipanshGore/product-admin-dashboard",
  },
  {
    title: "AgriZONE",
    badge: "Farm-to-Consumer MERN",
    tagline: "Full-stack marketplace across 10 lazy-loaded React 19 pages and 28 REST endpoints.",
    description:
      "Architected a MERN marketplace backed by 4 Mongoose schemas on MongoDB Atlas with JWT auth, 3-role RBAC (admin, farmer, customer), bcrypt hashing, a 5 MB Multer + Cloudinary image pipeline, and ~95% hero video compression (45 MB → 2.3 MB WebM).",
    engineeringHighlight:
      "Engineered Razorpay checkout and COD workflows with server-side price validation, HMAC-SHA256 timing-safe signature verification, idempotency guards, and atomic MongoDB $inc stock deduction with rollback.",
    tags: ["React 19", "Express.js", "MongoDB", "Razorpay", "Cloudinary"],
    liveUrl: "https://agrizone-izdo.vercel.app",
    githubUrl: "https://github.com/DipanshGore/agrizone",
  },
];

export const SKILL_GROUPS = [
  {
    category: "Frontend",
    skills: ["React 19", "Next.js 16 (App Router, Turbopack)", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "RESTful APIs", "WebSockets (Socket.io)", "JWT Auth", "Razorpay", "Multer"],
  },
  {
    category: "Databases & ORM",
    skills: ["Prisma ORM", "Mongoose", "MongoDB", "MongoDB Atlas", "PostgreSQL", "SQLite"],
  },
  {
    category: "Styling & UI",
    skills: ["Tailwind CSS v4", "Material UI", "Bootstrap", "Asymmetric Glassmorphism", "Framer Motion"],
  },
  {
    category: "State & Architecture",
    skills: ["Zustand", "TanStack React Query", "React Hooks", "Context API", "Optimistic UI Updates"],
  },
  {
    category: "AI & Developer Tools",
    skills: ["Vercel AI SDK", "OpenRouter API (GPT-4o)", "Cloudinary", "Git/GitHub (CI/CD)", "Vercel", "Render", "Postman", "Vite"],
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
    focus: "Vercel AI SDK • OpenRouter (GPT-4o) • Prompt engineering • Rule-based fallbacks",
    evidence: "Shipped → OrbitBot AI in OrbitChat",
    link: "#projects",
  },
];