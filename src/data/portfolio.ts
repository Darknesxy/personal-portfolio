export interface Project {
  id: string;
  title: string;
  category: "Web App" | "Landing Page" | "UI/UX";
  description: string;
  impact: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface Service {
  title: string;
  description: string;
  deliverables: string[];
}

export const portfolioData = {
  personal: {
    name: "Aarav Sharma",
    brand: "AARAV.",
    role: "Freelance Web Developer & UI Designer",
    tagline:
      "I craft fast, conversion-focused websites and web apps that help startups, creators, and businesses stand out online.",
    availability: "Available for Internships & Freelance",
    location: "India • Remote Worldwide",
    email: "hello@aaravsharma.dev",
    about: [
      "I'm a 19-year-old self-taught full-stack developer and teenlancer obsessed with clean interfaces, smooth micro-interactions, and high-performing code.",
      "Over the past 2 years, I've helped early-stage founders, local businesses, and creators turn rough ideas into polished digital products that actually convert.",
    ],
    stats: [
      { label: "Projects Shipped", value: "18+" },
      { label: "Happy Clients", value: "12+" },
      { label: "Avg. Lighthouse", value: "98%" },
    ],
  },
  skills: [
    {
      title: "Frontend & UI",
      items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "HTML5 / CSS3"],
    },
    {
      title: "Backend & Data",
      items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs", "Prisma"],
    },
    {
      title: "Tools & Workflow",
      items: ["Git & GitHub", "Figma", "Vercel", "VS Code", "Responsive Design", "SEO Basics"],
    },
  ] as SkillCategory[],
  projects: [
    {
      id: "veloce-studio",
      title: "Veloce Creative Studio",
      category: "Landing Page",
      description:
        "A high-converting agency landing page with bold typography, scroll-triggered reveals, and an interactive service estimator.",
      impact: "Increased client inquiry rate by 42% within the first month of launch.",
      tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      id: "finpulse-dashboard",
      title: "FinPulse Expense Tracker",
      category: "Web App",
      description:
        "A clean personal finance dashboard for students and freelancers to track invoices, monthly budgets, and recurring subscriptions.",
      impact: "Built with 100% responsive charts and zero-lag local state persistence.",
      tech: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      id: "kinetix-wear",
      title: "Kinetix Streetwear Store",
      category: "UI/UX",
      description:
        "Modern e-commerce storefront concept featuring quick-view product drawers, size selectors, and a minimal checkout flow.",
      impact: "Designed mobile-first with 99/100 performance and accessibility scores.",
      tech: ["Next.js", "TypeScript", "Framer Motion"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      id: "devlink-bio",
      title: "DevLink — Creator Hub",
      category: "Web App",
      description:
        "A customizable link-in-bio and mini-portfolio builder tailored for teenlancers and indie developers.",
      impact: "Used by 150+ student developers to showcase their work in one clean link.",
      tech: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
  ] as Project[],
  services: [
    {
      title: "Custom Portfolio & Landing Pages",
      description:
        "Fast, mobile-first websites designed to build instant trust and turn visitors into clients or internship offers.",
      deliverables: ["Responsive UI", "Smooth Animations", "SEO & Speed Optimized"],
    },
    {
      title: "Full-Stack Web Applications",
      description:
        "Interactive React & Next.js apps with clean architecture, authentication, and database integration.",
      deliverables: ["Next.js App Router", "API Integration", "Clean TypeScript Code"],
    },
    {
      title: "UI/UX Redesign & Polish",
      description:
        "Transform outdated or cluttered websites into modern, high-contrast experiences that feel effortless to navigate.",
      deliverables: ["Visual Hierarchy", "Mobile Fixes", "Micro-interactions"],
    },
  ] as Service[],
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://x.com",
  },
};
