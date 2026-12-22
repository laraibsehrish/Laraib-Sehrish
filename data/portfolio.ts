export const site = {
  name: "Laraib Sehrish",
  title: "Frontend Developer",
  headline:
    "Next.js & React (App Router, RSC) | TypeScript | AI-Native eCommerce Development",
  email: "517laraibkhan@gmail.com",
  linkedin: "https://linkedin.com/in/laraib-sehrish",
  linkedinLabel: "linkedin.com/in/laraib-sehrish",
  yearsExperience: "2.5+",
} as const;

export const seo = {
  title: "Laraib Sehrish | Frontend Developer, Next.js and React",
  description:
    "Frontend Developer with 2.5+ years building production Next.js and React applications. App Router, TypeScript, Tailwind CSS, eCommerce, Stripe, and Core Web Vitals.",
} as const;

export const navItems = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
] as const;

export const hero = {
  greeting: "Hi, I'm Laraib.",
  role: "Frontend Developer",
  summary:
    "2.5+ years of hands-on experience building production-grade, AI-native web applications with Next.js (App Router, Server & Client Components), React.js, strict TypeScript, and Tailwind CSS.",
  photo: {
    src: "/laraib-sehrish.jpg",
    alt: "Portrait of Laraib Sehrish",
  },
} as const;

export const tickerSkills = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "App Router",
  "Redux Toolkit",
  "Stripe",
  "Figma",
  "Git",
] as const;

export const about = {
  heading: "About",
  photo: {
    src: "/laraib-sehrish-about.png",
    alt: "Laraib Sehrish working on a laptop",
  },
  paragraphs: [
    "Frontend Developer with 2.5+ years of hands-on experience (freelance and professional) building production-grade, AI-native web applications with Next.js (App Router, Server & Client Components), React.js, strict TypeScript, and Tailwind CSS.",
    "Proven track record delivering complete eCommerce storefronts — product listing, search, filtering, cart, multi-step checkout, and Stripe payment flows — alongside customer portals with authentication, account management, and order history.",
    "Skilled at translating Figma designs and wireframes into pixel-accurate, responsive, accessible interfaces, implementing SSR/ISR and SEO-friendly architecture with JSON-LD structured data, and optimizing Core Web Vitals (LCP, CLS, INP).",
    "Integrates REST APIs and JSON-based services, and works daily with Claude, GitHub Copilot, and ChatGPT to accelerate scaffolding, debugging, refactoring, and test generation — while applying independent engineering judgment to review, correct, and harden every AI-generated line before it ships.",
  ],
} as const;

export const skillGroups = [
  {
    name: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript (strict mode)",
      "React.js",
      "Responsive Web Design",
    ],
  },
  {
    name: "Next.js",
    items: [
      "App Router",
      "Server Components",
      "Client Components",
      "SSR",
      "ISR",
      "Dynamic Routing",
      "Metadata/SEO",
      "JSON-LD Structured Data",
    ],
  },
  {
    name: "UI & Styling",
    items: [
      "Tailwind CSS",
      "ShadCN",
      "Material UI",
      "Bootstrap",
      "Pixel-Perfect UI from Figma/Wireframes",
      "Accessibility (WCAG)",
      "Cross-Browser Compatibility",
    ],
  },
  {
    name: "State & Data",
    items: [
      "Redux Toolkit",
      "React Query",
      "Context API",
      "RESTful API Integration",
      "JSON",
      "Axios",
      "Fetch",
    ],
  },
  {
    name: "eCommerce & Payments",
    items: [
      "Shopping Cart & Multi-Step Checkout Flows",
      "Stripe Integration",
      "Order History",
      "Authentication",
      "Role-Based Access Control (RBAC)",
      "Token Refresh",
      "MFA",
    ],
  },
  {
    name: "Performance & Engineering",
    items: [
      "Core Web Vitals (LCP, CLS, INP)",
      "Rendering & Bundle Optimization",
      "Reusable Component Architecture",
      "Debugging",
      "Clean Code",
      "Git/GitHub",
      "Code Reviews",
      "Agile/Scrum",
    ],
  },
  {
    name: "AI-Native Development",
    items: [
      "Claude",
      "GitHub Copilot",
      "ChatGPT",
      "Component Scaffolding",
      "Design-to-Code",
      "Boilerplate Generation",
      "Refactoring",
      "Test Generation",
      "AI-Output Review & Correction",
    ],
  },
  {
    name: "Backend & Deployment",
    items: [
      "REST API Design Concepts",
      "API Integration",
      "Vercel Deployment",
    ],
  },
] as const;

export const experience = [
  {
    role: "Junior Frontend Developer",
    company: "DiveDeepAI",
    start: "2025-06",
    startLabel: "June 2025",
    end: null,
    endLabel: "Present",
    highlights: [
      "Build production-ready, responsive web applications using React.js and Next.js (App Router), translating Figma designs into pixel-perfect, reusable UI components across desktop, tablet, and mobile.",
      "Structure Server and Client Components to reduce client-side JavaScript and improve rendering performance; implement SSR and ISR for data-driven pages balancing content freshness with load speed.",
      "Integrate RESTful APIs and JSON-based AI services, collaborating with backend engineers to align frontend implementations with API data contracts.",
      "Implement Redux Toolkit for scalable client-side state management, improving maintainability, UI responsiveness, and debugging efficiency.",
      "Build secure application workflows including Stripe payment integration, customer authentication, and role-based access control (RBAC).",
      "Develop accessible, cross-browser interfaces following modern accessibility standards and frontend web standards.",
      "Use Claude, GitHub Copilot, and ChatGPT to accelerate component development, debugging, refactoring, and repetitive implementation — independently reviewing all AI-generated code for correctness, accessibility, and maintainability before merging.",
      "Collaborate with backend, QA, and product teams throughout development, testing, debugging, and delivery.",
    ],
  },
  {
    role: "Junior Frontend Developer",
    company: "Tech Solutions Pro",
    start: "2024-10",
    startLabel: "Oct 2024",
    end: "2025-06",
    endLabel: "June 2025",
    highlights: [
      "Built and optimized production web applications using React.js, Next.js, TypeScript, Tailwind CSS, and RESTful APIs.",
      "Developed modular, reusable frontend components focused on maintainability, responsive design, and consistent UX.",
      "Improved application performance by 30% through optimized state management and rendering strategies, measuring impact via Core Web Vitals (LCP, CLS, INP) using Lighthouse/PageSpeed.",
      "Implemented Stripe payment systems and authentication workflows, collaborating with backend engineers on API integration and data handling.",
      "Delivered responsive, accessible, and cross-browser interfaces from design specifications in close collaboration with designers and QA engineers.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Discretelogix",
    start: "2024-08",
    startLabel: "Aug 2024",
    end: "2024-10",
    endLabel: "Oct 2024",
    highlights: [
      "Developed frontend features for an administrative portal, including user management and role-based access control (RBAC).",
      "Collaborated with engineering teams to deliver scalable and maintainable frontend functionality.",
      "Analyzed datasets using Python, NumPy, Pandas, and Matplotlib to support business insights and improve understanding of backend data.",
    ],
  },
] as const;

export const featuredProjects = [
  {
    name: "Fast4Car",
    stack: ["Next.js", "Chakra UI", "Redux Toolkit", "Stripe", "eCommerce"],
    highlights: [
      "Built a full eCommerce storefront for a car marketplace with product browsing, dynamic search and filtering, detailed listing pages, cart, and multi-step checkout — directly mirroring public storefront and checkout flows.",
      "Implemented SEO-friendly page structure and metadata across listing and product pages to support discoverability and organic search performance.",
      "Built a loan calculator and financing workflow integrated into checkout, and integrated Stripe for secure transaction processing and payment-state handling.",
      "Used Redux Toolkit for application-wide state management across the storefront.",
    ],
  },
  {
    name: "Scheduel",
    stack: [
      "React 19",
      "REST APIs",
      "AI",
      "Authentication",
      "Document Processing",
    ],
    highlights: [
      "Built an AI-powered, responsive case-management frontend integrating REST APIs and JSON-based data extraction workflows.",
      "Developed asynchronous evidence-upload and document-processing functionality with live progress tracking, structured data validation, and in-browser PDF previews.",
      "Built secure customer-facing dashboards with MFA authentication, token refresh, protected routing, and role-aware application flows.",
      "Used Claude to accelerate implementation of the asynchronous document-processing pipeline (progress tracking, structured data validation) — cutting development time on repetitive extraction logic significantly while personally reviewing and refining all generated code for correctness and edge cases.",
    ],
  },
  {
    name: "WorkZenPro",
    stack: [
      "React.js",
      "Stripe",
      "Authentication",
      "RBAC",
      "Order/Receipt History",
    ],
    highlights: [
      "Developed responsive, role-based customer and admin portals for employees, managers, and companies, including account management and order/transaction history views.",
      "Integrated Stripe payments and authentication workflows, including automated receipt generation for completed transactions.",
      "Implemented role-based access control (RBAC) to manage permissions across employee, manager, and company portals.",
    ],
  },
] as const;

export const moreProjects = [
  {
    name: "Aidra",
    stack: ["React.js", "AI Platform", "Stripe", "RBAC", "API Integration"],
    highlights: [
      "Built and optimized responsive frontend functionality for an AI-driven SaaS platform, integrating APIs for media uploads and real-time reporting across mobile, tablet, and desktop.",
      "Integrated Stripe payments and RBAC to manage user permissions across inspection workflows.",
    ],
  },
  {
    name: "Coaching Planner",
    stack: ["React.js", "Responsive UI", "Stripe", "RBAC", "SaaS"],
    highlights: [
      "Developed a responsive SaaS platform interface optimized for desktop and mobile, integrating Stripe payments and RBAC for coaches, teams, and admin users.",
    ],
  },
  {
    name: "BridgeVetPet",
    stack: ["Supabase", "REST APIs", "Real-Time Applications"],
    highlights: [
      "Built real-time chat functionality using Supabase with live updates and RESTful data integration, plus audio recording/transcription and responsive dashboards with search, filtering, and pagination.",
    ],
  },
] as const;

export const education = {
  degree: "Bachelor's in Information Technology",
  school: "International Islamic University, Islamabad",
  start: "2020-09",
  startLabel: "September 2020",
  end: "2024-07",
  endLabel: "July 2024",
} as const;

export const contact = {
  heading: "Contact.",
} as const;

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  email: site.email,
  description: seo.description,
  sameAs: [site.linkedin],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: education.school,
  },
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "App Router",
    "Server Components",
    "eCommerce",
    "Stripe",
    "Core Web Vitals",
  ],
  worksFor: {
    "@type": "Organization",
    name: "DiveDeepAI",
  },
} as const;
