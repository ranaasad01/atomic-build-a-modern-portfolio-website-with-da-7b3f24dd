export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  category: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: string;
  challenges: string;
  outcome: string;
}

export interface Skill {
  name: string;
  level: number;
  category: string;
  icon?: string;
}

export const projects: Project[] = [
  {
    slug: "nexus-ai-platform",
    title: "Nexus AI Platform",
    description: "A full-stack AI-powered analytics platform that processes real-time data streams and generates actionable business insights using GPT-4 and custom ML models.",
    longDescription: "Nexus is an enterprise-grade AI analytics platform built to help businesses make data-driven decisions at scale. The platform ingests data from multiple sources, processes it through a custom ML pipeline, and surfaces insights through an intuitive dashboard. It features real-time streaming with WebSockets, a natural language query interface powered by GPT-4, and automated report generation.",
    image: "https://cdn.blink.new/screenshots/nexus-trading-dashboard-n05zsf0x.sites.blink.new-1774554868062.webp",
    tags: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Redis", "OpenAI", "Docker"],
    category: "Full Stack",
    liveUrl: "https://nexus-ai.demo",
    githubUrl: "https://github.com/alexdev/nexus-ai",
    featured: true,
    year: "2024",
    challenges: "The biggest challenge was building a real-time data pipeline that could handle thousands of concurrent events without latency. I implemented a Redis-based pub/sub system with worker queues to distribute the processing load efficiently.",
    outcome: "Reduced client reporting time by 78% and increased data processing throughput by 10x compared to their previous solution. Currently serving 50+ enterprise clients.",
  },
  {
    slug: "aurora-design-system",
    title: "Aurora Design System",
    description: "A comprehensive React component library with 60+ accessible components, dark mode support, and full TypeScript coverage — used by 3 production applications.",
    longDescription: "Aurora is a production-ready design system built from scratch to ensure consistency across multiple product teams. It includes 60+ components ranging from basic primitives to complex data tables and form builders. Every component is fully accessible (WCAG 2.1 AA), supports dark mode, and ships with comprehensive Storybook documentation and automated visual regression tests.",
    image: "https://s3-alpha.figma.com/hub/file/2325671009244315451/f9171fe7-5c98-4077-b546-f9aed7d38059-cover.png",
    tags: ["React", "TypeScript", "Storybook", "Radix UI", "Tailwind CSS", "Vitest", "Chromatic"],
    category: "Frontend",
    liveUrl: "https://aurora-ds.demo",
    githubUrl: "https://github.com/alexdev/aurora-ds",
    featured: true,
    year: "2024",
    challenges: "Ensuring accessibility across all components while maintaining design flexibility was complex. I adopted Radix UI primitives as the foundation and built a custom theming layer on top, which gave us both accessibility guarantees and full visual customization.",
    outcome: "Adopted by 3 product teams, reducing UI development time by 40%. The library has 200+ GitHub stars and is actively maintained with weekly releases.",
  },
  {
    slug: "velocity-ecommerce",
    title: "Velocity E-Commerce",
    description: "A high-performance headless e-commerce storefront built with Next.js 14 and Shopify Storefront API, achieving 98/100 Lighthouse scores.",
    longDescription: "Velocity is a blazing-fast headless e-commerce experience built for a fashion brand with 10,000+ SKUs. The storefront leverages Next.js 14 App Router with React Server Components for optimal performance, Shopify's Storefront API for product data, and a custom cart implementation with optimistic UI updates. The site features advanced filtering, instant search, and a streamlined checkout flow.",
    image: "https://media.licdn.com/dms/image/v2/C560BAQHbe1qwWBJUjA/company-logo_200_200/company-logo_200_200/0/1631419173591/velocity_e_commerce_logo?e=2147483647&v=beta&t=mTpsyUD61FlzRl1YZTQn1pWJZbJ7qFNmlrDaDzlfi8I",
    tags: ["Next.js", "TypeScript", "Shopify", "GraphQL", "Tailwind CSS", "Vercel"],
    category: "Full Stack",
    liveUrl: "https://velocity-store.demo",
    githubUrl: "https://github.com/alexdev/velocity-store",
    featured: true,
    year: "2023",
    challenges: "Handling 10,000+ product variants with real-time inventory updates while maintaining sub-second page loads required careful use of ISR, edge caching, and optimistic UI patterns.",
    outcome: "Achieved 98/100 Lighthouse performance score. Conversion rate improved by 23% and bounce rate dropped by 31% compared to the previous Shopify theme.",
  },
  {
    slug: "pulse-health-tracker",
    title: "Pulse Health Tracker",
    description: "A cross-platform mobile health app built with React Native that syncs with Apple Health and Google Fit to provide personalized wellness insights.",
    longDescription: "Pulse is a wellness tracking application that aggregates health data from wearables and health platforms to provide a unified view of your wellbeing. The app features custom data visualizations, AI-powered health trend analysis, medication reminders, and a social accountability system. It integrates with Apple HealthKit, Google Fit, and Fitbit APIs.",
    image: "https://pulsehealthinc.com/wp-content/uploads/2025/07/Iphone-with-pulse-screen.webp",
    tags: ["React Native", "TypeScript", "Expo", "Node.js", "MongoDB", "HealthKit", "Google Fit"],
    category: "Mobile",
    liveUrl: "https://pulse-health.demo",
    githubUrl: "https://github.com/alexdev/pulse-health",
    featured: false,
    year: "2023",
    challenges: "Synchronizing health data across multiple platforms with different data schemas and update frequencies was the core challenge. I built a normalization layer that maps all health metrics to a unified schema.",
    outcome: "4.8/5 App Store rating with 10,000+ downloads. Featured in Apple's 'Apps We Love' section in Q3 2023.",
  },
  {
    slug: "codeflow-ide",
    title: "CodeFlow IDE",
    description: "A browser-based collaborative code editor with real-time multiplayer editing, AI code completion, and integrated terminal — built with Monaco Editor and WebRTC.",
    longDescription: "CodeFlow is a web-based IDE that brings the power of VS Code to the browser with added collaboration features. It supports 40+ programming languages, real-time multiplayer editing via WebRTC, AI-powered code completion using Codex, an integrated terminal via xterm.js, and Git integration. The editor state is synchronized using CRDTs for conflict-free collaborative editing.",
    image: "https://developer.stackblitz.com/assets/settings-json.Dj4gTrAz.png",
    tags: ["React", "TypeScript", "Monaco Editor", "WebRTC", "Node.js", "WebSockets", "Docker"],
    category: "Full Stack",
    liveUrl: "https://codeflow.demo",
    githubUrl: "https://github.com/alexdev/codeflow",
    featured: false,
    year: "2023",
    challenges: "Implementing conflict-free real-time collaboration for code editing required deep research into CRDTs. I used Yjs as the CRDT library and built a custom WebRTC signaling server to handle peer connections.",
    outcome: "Used by 500+ developers for pair programming sessions. Reduced context-switching for remote teams by providing a zero-setup collaborative environment.",
  },
  {
    slug: "terraflow-devops",
    title: "TerraFlow DevOps",
    description: "An infrastructure-as-code automation tool that generates Terraform configurations from a visual drag-and-drop interface, reducing cloud setup time by 90%.",
    longDescription: "TerraFlow is a visual infrastructure designer that lets DevOps engineers design cloud architectures through an intuitive drag-and-drop interface and automatically generates production-ready Terraform code. It supports AWS, GCP, and Azure, includes cost estimation, security scanning, and one-click deployment pipelines.",
    image: "https://miro.medium.com/1*962en4DMtA2vLiMuq3BF5w.jpeg",
    tags: ["React", "TypeScript", "Node.js", "Terraform", "AWS", "Docker", "PostgreSQL"],
    category: "DevOps",
    liveUrl: "https://terraflow.demo",
    githubUrl: "https://github.com/alexdev/terraflow",
    featured: false,
    year: "2022",
    challenges: "Translating visual graph representations into valid, idiomatic Terraform HCL required building a custom AST and code generation engine that handles complex dependency graphs.",
    outcome: "Reduced infrastructure setup time from days to hours. Adopted by 15 engineering teams and saved an estimated 2,000+ engineering hours in its first year.",
  },
];

export const skills: Skill[] = [
  // Frontend
  { name: "React / Next.js", level: 96, category: "Frontend" },
  { name: "TypeScript", level: 94, category: "Frontend" },
  { name: "Tailwind CSS", level: 92, category: "Frontend" },
  { name: "Framer Motion", level: 85, category: "Frontend" },
  { name: "React Native", level: 80, category: "Frontend" },
  // Backend
  { name: "Node.js / Express", level: 90, category: "Backend" },
  { name: "Python / FastAPI", level: 82, category: "Backend" },
  { name: "PostgreSQL", level: 85, category: "Backend" },
  { name: "Redis", level: 78, category: "Backend" },
  { name: "GraphQL", level: 80, category: "Backend" },
  // Tools & DevOps
  { name: "Docker / Kubernetes", level: 75, category: "DevOps" },
  { name: "AWS / Vercel", level: 82, category: "DevOps" },
  { name: "Git / GitHub Actions", level: 90, category: "DevOps" },
  { name: "Terraform", level: 70, category: "DevOps" },
];

export const categories = ["All", "Full Stack", "Frontend", "Mobile", "DevOps"];

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/alexdev", icon: "Github" },
  { name: "LinkedIn", url: "https://linkedin.com/in/alexdev", icon: "Linkedin" },
  { name: "Twitter", url: "https://twitter.com/alexdev", icon: "Twitter" },
];

export const personalInfo = {
  name: "Alex Morgan",
  title: "Full-Stack Engineer & UI Craftsman",
  tagline: "I build fast, beautiful, and accessible web experiences.",
  bio: "I'm a full-stack engineer with 6+ years of experience building products that people love. I specialize in React, Next.js, and Node.js, with a deep passion for performance optimization, developer experience, and pixel-perfect UI design.",
  bioExtended: "When I'm not shipping code, you'll find me contributing to open source, writing technical articles, or exploring the latest in AI/ML tooling. I believe great software is a blend of engineering rigor and thoughtful design — and I strive to bring both to every project I work on.",
  location: "San Francisco, CA",
  email: "alex@alexmorgan.dev",
  available: true,
  yearsExp: "6+",
  projectsShipped: "40+",
  openSourceContribs: "200+",
};
