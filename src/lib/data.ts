export const siteUrl = "https://umarazam.dev";

export const personal = {
  name: "Umar Azam",
  role: "Full-Stack & Mobile Developer",
  tagline: "I build full-stack products, end to end.",
  subtagline:
    "Mobile apps, web platforms, and backend systems — built with React Native, Node.js, and AI-native development workflows.",
  location: "Gujranwala, Pakistan",
  email: "umaarazaam@gmail.com",
  phone: "+92-300-2693693",
  linkedin: "https://www.linkedin.com/in/umar-azam-52384031a/",
  github: "https://github.com/laplot8",
  githubUsername: "laplot8",
  resumeUrl: "/resume.pdf",
  availability:
    "Open to junior full-time roles and freelance/contract work",
  about: [
    "I'm a BS Computer Science student (5th semester, University of the Punjab) and a mobile app development intern, currently building React Native applications at Technic Mentors in Gujranwala.",
    "I ship complete products rather than isolated features — SmartMart, my flagship project, went from a React Native + Node.js/Express/MongoDB backend through automated testing and CI/CD to a production-signed Android APK. That end-to-end habit — design, build, test, ship — carries through everything I work on.",
    "Alongside mobile and full-stack development, I've spent time working directly with LLM APIs, MCP (Model Context Protocol), and AI-assisted development tools like Claude Code — using them as a real part of how I plan, build, and debug, not as a novelty.",
  ],
  strengths: [
    "Quick Learner",
    "Problem Solving",
    "Team Collaboration",
    "Detail-Oriented",
  ],
  languages: [
    { name: "Urdu", level: "Native" },
    { name: "English", level: "Intermediate" },
  ],
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Mobile",
    items: [
      "React Native (bare CLI)",
      "React Navigation",
      "Reanimated",
      "Firebase (FCM)",
    ],
  },
  {
    category: "Frontend",
    items: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui", "HTML5/CSS3"],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
      "Mongoose",
      "RBAC",
      "JWT",
    ],
  },
  {
    category: "AI & Dev Workflows",
    items: [
      "MCP (Model Context Protocol)",
      "Claude Code",
      "Multi-Provider LLM Integration",
      "NVIDIA NIM / APIs",
      "OpenRouter",
      "Advanced Prompting",
    ],
  },
  {
    category: "Testing & CI/CD",
    items: [
      "Jest",
      "Supertest",
      "RN Testing Library",
      "GitHub Actions",
      "Docker",
    ],
  },
  {
    category: "Tools",
    items: ["Git/GitHub", "Cloudinary", "21st.dev", "C++"],
  },
];

export type Project = {
  slug: string;
  name: string;
  year: string;
  status: "shipped" | "in-progress";
  tagline: string;
  description: string;
  problem?: string;
  contribution?: string;
  features: string[];
  challenges?: string[];
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  repoPrivate?: boolean;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "smartmart",
    name: "SmartMart",
    year: "2026",
    status: "shipped",
    tagline: "Full-stack mobile marketplace, shipped to a signed Android APK",
    description:
      "A full-stack marketplace app built with React Native, Node.js, Express, and MongoDB. SmartMart handles multi-method authentication, role-based access across buyers/sellers/admins, and the complete purchase flow from cart to order tracking.",
    problem:
      "Most student marketplace projects stop at a CRUD demo. SmartMart was built to work like a real product — with proper auth, role separation, automated testing, and a real deployment pipeline, not just a happy-path prototype.",
    contribution:
      "Designed and built the full stack solo: the React Native client, the Express/MongoDB API, the RBAC and auth system, the analytics dashboards, and the CI/CD pipeline that signs and ships the release APK.",
    features: [
      "Role-based access control (RBAC) across buyer, seller, and admin roles",
      "Multi-method authentication — JWT, Google, and OTP",
      "Cart, checkout, and order tracking system",
      "Seller payout and admin moderation analytics dashboards",
      "Automated test suite with Jest and Supertest",
      "GitHub Actions CI pipeline producing production-signed Android APKs",
    ],
    challenges: [
      "Coordinating three distinct role-based experiences (buyer/seller/admin) inside one React Native codebase without the permission logic leaking into every screen",
      "Supporting three parallel auth methods (JWT, Google, OTP) behind a single consistent session model",
      "Setting up a GitHub Actions pipeline that reliably signs and produces installable release APKs, not just debug builds",
    ],
    tech: [
      "React Native",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Jest",
      "Supertest",
      "GitHub Actions",
    ],
    liveUrl: "https://tinyurl.com/smartmartv1",
    repoPrivate: true,
    featured: true,
  },
  {
    slug: "pharmacy-pos",
    name: "Pharmacy POS System",
    year: "In Progress",
    status: "in-progress",
    tagline: "Point-of-sale and inventory management for pharmacies",
    description:
      "A point-of-sale application to manage pharmacy inventory, billing, and sales records — built for the operational reality of a pharmacy counter, not just a generic POS template.",
    features: [
      "Inventory tracking for pharmacy stock",
      "Billing and point-of-sale checkout flow",
      "Sales record management",
    ],
    tech: ["React Native", "TypeScript", "Node.js", "Express", "MongoDB"],
    featured: false,
  },
  {
    slug: "aps-school-college",
    name: "APS School & College Kharian",
    year: "2026",
    status: "shipped",
    tagline: "8-page responsive website with an authenticated admin dashboard",
    description:
      "A responsive institutional website for APS School & College Kharian, featuring an authentication system, a role-based admin dashboard, and interactive elements across 8 pages.",
    features: [
      "Authentication system with role-based admin dashboard",
      "Image slider and animated statistics",
      "Live news ticker",
      "8-page responsive layout",
    ],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
    liveUrl: "https://gakwebsite.netlify.app/",
    featured: false,
  },
  {
    slug: "foodonroute",
    name: "FoodOnRoute",
    year: "2025",
    status: "shipped",
    tagline: "Food delivery concept app for current or future GPS locations",
    description:
      "A food delivery concept app for ordering to a current or future GPS location, with nearby restaurant discovery and real-time order tracking.",
    features: [
      "Order-ahead to a current or future GPS location",
      "Nearby restaurant discovery",
      "Real-time order tracking",
    ],
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Zustand",
      "React Map GL",
      "Framer Motion",
    ],
    featured: false,
  },
];

export type ExperienceItem = {
  role: string;
  org: string;
  location: string;
  period: string;
  current: boolean;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Mobile App Developer — Intern",
    org: "Technic Mentors",
    location: "Gujranwala",
    period: "Jun 2026 — Present",
    current: true,
    points: [
      "Collaborate with the engineering team to build, maintain, and improve React Native applications through feature development, bug fixes, and code reviews.",
      "Work across the full mobile development cycle at a Gujranwala-based software house.",
    ],
  },
];

export type Education = {
  degree: string;
  school: string;
  period: string;
};

export const education: Education = {
  degree: "Bachelor of Science in Computer Science (BSCS)",
  school: "University of the Punjab, Gujranwala",
  period: "5th Semester (Current)",
};

export const certifications = [
  { name: "Introduction to Mobile Development", issuer: "Coursera", year: "2025" },
  {
    name: "Effective Presentations, and Resume Writing & Job Interviewing",
    issuer: "HP LIFE",
    year: "2025",
  },
  { name: "Digital Marketing", issuer: "e-Rozgaar", year: "2024" },
  { name: "Virtual Assistant Training", issuer: "Alibaba.com", year: "2025" },
  { name: "Basic Life Support", issuer: "Rescue 1122", year: "2024" },
];

export type Service = {
  title: string;
  description: string;
  tags: string[];
};

export const services: Service[] = [
  {
    title: "Mobile App Development",
    description:
      "Cross-platform React Native apps — from auth and navigation to push notifications and production release pipelines.",
    tags: ["React Native", "Firebase", "CI/CD"],
  },
  {
    title: "Full-Stack Web Development",
    description:
      "React/Next.js frontends paired with Node.js/Express backends — built, tested, and deployed as a complete product.",
    tags: ["React", "Next.js", "Node.js"],
  },
  {
    title: "Backend & API Engineering",
    description:
      "REST APIs with proper authentication, role-based access control, and MongoDB data modeling.",
    tags: ["Express", "MongoDB", "JWT", "RBAC"],
  },
  {
    title: "AI-Integrated Development",
    description:
      "Using LLM APIs, MCP, and AI-assisted workflows to plan, build, and ship faster without sacrificing code quality.",
    tags: ["MCP", "Claude Code", "LLM Integration"],
  },
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
