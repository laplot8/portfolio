export const siteUrl = "https://umarazam.vercel.app";

export const personal = {
  name: "Umar Azam",
  role: "Co-Founder & Product Lead",
  company: "Hantalyze",
  companyUrl: "https://hantalyze.com",
  tagline: "Mobile App & Full-Stack Developer",
  motto: "Build. Automate. Analyze. Grow.",
  availability: "Hantalyze · Product and engineering",
  location: "Gujranwala, Pakistan",
  timezone: "PKT (UTC+5)",
  email: "umar@hantalyze.com",
  linkedin: "https://www.linkedin.com/in/umarazamdev",
  facebook: "https://www.facebook.com/umarazamdev",
  github: "https://github.com/umarazamdev",
  instagram: "https://www.instagram.com/umarazamdev",
  githubUsername: "umarazamdev",
  resumeUrl: "/resume.pdf",
  strengths: [
    "Product strategy",
    "Mobile engineering",
    "Web platforms",
    "API design",
  ],
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Mobile engineering",
    items: [
      "React Native",
      "React Navigation",
      "Reanimated",
      "Firebase FCM",
      "Notifee",
      "Android tooling",
    ],
  },
  {
    category: "Frontend & web",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Vite",
      "Framer Motion",
      "Zustand",
    ],
  },
  {
    category: "Backend, databases & APIs",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
      "Mongoose",
      "Supabase",
      "JWT",
      "RBAC",
      "Zod",
    ],
  },
  {
    category: "AI tools & agents",
    items: [
      "Claude Code CLI",
      "Codex CLI",
      "Gemini CLI",
      "OpenCode CLI",
      "Cursor",
      "Windsurf",
      "Replit",
      "Lovable",
      "v0",
      "Bolt.new",
      "MCP",
      "Prompt engineering",
    ],
  },
  {
    category: "Models I’ve explored",
    items: [
      "Anthropic Claude",
      "OpenAI GPT",
      "Google Gemini",
      "DeepSeek",
      "Mistral AI",
      "Qwen",
      "GLM (Z.ai)",
      "Kimi (Moonshot AI)",
      "Grok (xAI)",
    ],
  },
  {
    category: "Testing, DevOps & tools",
    items: [
      "Jest",
      "Supertest",
      "GitHub Actions",
      "Docker",
      "Docker Compose",
      "Vercel",
      "Git",
      "GitHub",
      "Cloudinary",
      "Brevo",
      "VS Code",
    ],
  },
];

export type Project = {
  slug: string;
  logo?: string;
  cover?: string;
  name: string;
  year: string;
  status:
    | "launch-ready"
    | "demo"
    | "shipped"
    | "in-progress"
    | "production"
    | "concept";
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
  role?: string;
};

export const projects: Project[] = [
  {
    slug: "pharmacy-pos",
    name: "Pharmacy POS & SaaS Platform",
    year: "",
    status: "production",
    featured: false,
    tagline:
      "A pharmacy counter, batch inventory and subscription management in one multi-tenant platform.",
    description:
      "I built a pharmacy system that keeps each organization’s staff, stock and sales separate. At checkout it allocates the earliest expiring batch first, so staff can sell stock before it expires.",
    features: [
      "Each request checks the workspace against the signed-in user’s organization. Owners, admins, managers, pharmacists and cashiers have distinct permissions.",
      "Free, Starter, Professional and Business/Enterprise plans use server-side feature and resource limits.",
      "Atomic first-expiry, first-out (FEFO) stock allocation, an append-only transaction ledger and low-stock and expiry alerts.",
      "Refresh token rotation, TOTP two-factor sign-in, Keychain storage, biometric locking and Android screen capture protection.",
      "Idempotency keys prevent duplicate operations. Return checks keep cumulative refunds within the original sale.",
      "80+ integration and smoke checks with Supertest and mongodb-memory-server cover tenant isolation, permissions, sign-in and financial integrity.",
    ],
    tech: [
      "React Native 0.87 (New Architecture)",
      "React 19",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Docker",
      "Render",
      "Cloudinary",
      "Firebase FCM",
    ],
  },
  {
    slug: "dukanlo",
    name: "Dukanlo",
    year: "",
    status: "launch-ready",
    featured: false,
    role: "Product engineering & launch readiness",
    tagline:
      "I helped prepare an Android point of sale for launch by improving retail workflows, usability and security.",
    description:
      "I joined the Dukanlo team to turn everyday tasks at a busy shop counter into a more reliable experience. My work combined new features with corrections to the business rules behind them.",
    features: [
      "Added retail features and corrected business logic across the steps shopkeepers use to manage items, prepare bills and complete sales.",
      "Applied human–computer interaction (HCI) principles to screen layouts, touch controls and feedback so shopkeepers could follow the checkout flow on a handheld device.",
      "Improved security and addressed gaps in the user experience as part of the team’s preparation for market launch.",
    ],
    tech: ["React Native", "Supabase", "TypeScript", "Bluetooth ESC/POS"],
  },
  {
    slug: "pujc",
    name: "University of the Punjab, Jhelum Campus",
    cover: "/pujc.jpg",
    year: "",
    status: "shipped",
    role: "CMS development, UX & SEO",
    tagline:
      "I built the campus CMS and helped students find academic information, admissions links and results.",
    description:
      "My role on the Jhelum Campus team connected two sides of the website. Staff needed a practical way to maintain information, while students needed a clear route to the right university service.",
    features: [
      "Built the content management system for campus staff and refined the business rules behind content updates.",
      "Improved interface layouts, navigation and interaction feedback using human–computer interaction (HCI) principles.",
      "Worked on security improvements and search engine optimization (SEO) for public campus information.",
    ],
    tech: ["CMS", "UI/UX", "HCI", "Business logic", "Security", "SEO"],
    liveUrl: "https://pujc.edu.pk/",
    featured: false,
  },
  {
    slug: "pugc",
    name: "University of the Punjab, Gujranwala Campus",
    cover: "/pugc.jpg",
    year: "",
    status: "shipped",
    role: "CMS development, UX & SEO",
    tagline:
      "I developed the CMS and improved navigation across six departments, degree programs and admissions.",
    description:
      "On the Gujranwala Campus project, I focused on how staff maintain academic content and how applicants move between programs, eligibility criteria, fees and merit lists.",
    features: [
      "Built the content management system and improved the business logic that connects administrative updates to student-facing information.",
      "Refined page hierarchy, navigation and interface behavior using human–computer interaction (HCI) principles to make related resources easier to compare.",
      "Contributed security enhancements and optimized campus pages for search engines so applicants could discover relevant resources directly.",
    ],
    tech: ["CMS", "UI/UX", "HCI", "Business logic", "Security", "SEO"],
    liveUrl: "https://pugc-hantalyze.vercel.app/",
    featured: false,
  },
  {
    slug: "chick-n-chunks",
    name: "Chick N Chunks",
    cover: "/chick-n-chunks.webp",
    year: "",
    status: "demo",
    featured: false,
    tagline:
      "A restaurant ordering demo with a searchable menu, custom meals and a cart that stays on your device.",
    description:
      "I designed a mobile-first ordering experience for Chick N Chunks in Gujranwala. Customers can explore dishes, save favorites and customize a meal before choosing delivery or takeaway.",
    features: [
      "Category filters, dish search and one-tap cart additions",
      "Browser-saved favorites and cart contents",
      "A simulated checkout and order tracking flow with an admin dashboard",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://chicknchunks.vercel.app/",
  },
  {
    slug: "eellaa-studio",
    name: "EELLAA Studio",
    year: "",
    status: "demo",
    featured: false,
    tagline:
      "A children’s fashion storefront with searchable collections and guest checkout.",
    description:
      "I built EELLAA Studio to let families browse girls’ clothing by occasion, save a cart and review the full cost of an order without creating an account. The demo simulates orders without taking payment.",
    features: [
      "Explore new arrivals, browse categories or search the catalog directly.",
      "Choose whether to remember the cart for a future visit.",
      "Review charges and try a cash-on-delivery order through guest checkout.",
    ],
    tech: ["E-commerce", "Catalog search", "Cart persistence", "Checkout UX"],
    liveUrl: "https://eellaa-studio.vercel.app/",
  },
  {
    slug: "smartmart",
    name: "SmartMart",
    year: "2026",
    status: "shipped",
    tagline: "One marketplace for shoppers, sellers and administrators.",
    description:
      "A shopper can compare products and track an order. A seller can manage stock and payouts. Both can use the same account, with permissions that change by role.",
    problem:
      "Two customers can try to buy the last item at the same time. I used conditional stock updates and coupon redemption checks to keep checkout consistent.",
    contribution:
      "I built the React Native app, Express API and MongoDB data model, then automated testing and signed Android releases through GitHub Actions.",
    features: [
      "Compare prices and availability for each product color.",
      "Apply coupons at checkout and follow order updates by notification.",
      "Review refund requests and track funds available for payout.",
    ],
    challenges: [
      "Coordinating 3 distinct role experiences (Customer/Seller/Admin) without permission logic leaking into screens",
      "Hardening monetary operations against race conditions using atomic database indexes & updates",
      "Wiring release keystores into Gradle & GitHub Actions to produce installable production release APKs",
    ],
    tech: [
      "React Native 0.86 (bare CLI)",
      "TypeScript 5",
      "Node.js 22",
      "Express 4",
      "MongoDB 7 / Mongoose 8",
      "Zod 4",
      "JWT & bcrypt",
      "Cloudinary",
      "Jest & Supertest",
      "GitHub Actions",
    ],
    liveUrl: "https://tinyurl.com/smartmartv1",
    repoPrivate: true,
    featured: true,
  },
  {
    slug: "humanity",
    logo: "/humanity.png",
    name: "Humanity in Natural Hands",
    year: "",
    status: "shipped",
    tagline: "A 24-hour blood donor network for families across Pakistan.",
    description:
      "I built separate paths for families who need blood and volunteers who want to donate. Visitors can also follow welfare campaigns and see how to help.",
    features: [
      "Pakistan-wide donor registry by province, district, tehsil and city",
      "SOS requests ranked by urgency with formatted WhatsApp broadcasts for volunteer coordinators",
      "Versioned MongoDB content and site-wide emergency alerts",
      "Campaign funding, volunteer onboarding and Cloudinary media uploads",
    ],
    tech: [
      "Next.js 16",
      "React",
      "TypeScript",
      "Express.js",
      "MongoDB Atlas",
      "Tailwind CSS",
      "Cloudinary",
    ],
    liveUrl: "https://humanityinnaturalhands.vercel.app/",
    featured: false,
  },
  {
    slug: "scott",
    logo: "/scott.png",
    name: "The Scott Science College",
    year: "",
    status: "shipped",
    tagline:
      "A college website that guides students from course research to admissions.",
    description:
      "I brought academic programs, faculty profiles and admissions information together so students can compare their options and find the next step.",
    features: [
      "Academic programs and faculty directory",
      "Admissions guidance and searchable FAQs",
      "Campus news and career opportunities",
    ],
    tech: ["Higher education", "Web platform"],
    liveUrl: "https://the-scott-science-college.vercel.app/",
    featured: false,
  },
  {
    slug: "aps-school-college",
    name: "APS School & College Kharian",
    year: "2026",
    status: "shipped",
    tagline:
      "8-page institutional web application with an authenticated admin portal",
    description:
      "An 8-page responsive web portal for APS School & College Kharian, featuring an authenticated admin dashboard, live news ticker, and interactive campus media showcases.",
    features: [
      "Authenticated role-based admin dashboard",
      "Hero slider and animated statistical metrics",
      "Live news ticker for campus updates",
      "Responsive layout across desktop, tablet, and mobile",
    ],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
    liveUrl: "https://gakwebsite.netlify.app/",
    featured: false,
  },
  {
    slug: "foodonroute",
    name: "FoodOnRoute",
    year: "2025",
    status: "concept",
    tagline: "Food delivery app concept with real-time GPS location tracking",
    description:
      "A food delivery concept app enabling orders to current or future GPS destinations with interactive map routing and restaurant discovery.",
    features: [
      "Order delivery to current or scheduled GPS coordinates",
      "Nearby restaurant & menu discovery",
      "Real-time order map tracking",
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
    role: personal.role,
    org: personal.company,
    period: "2026 — Present",
    current: true,
    location: "Gujranwala, Pakistan / Remote",
    points: [
      "I set product roadmaps, plan the software architecture and lead UX decisions. I also write code, review changes and oversee testing and releases across web and mobile.",
    ],
  },
  {
    role: "Mobile App Developer — Intern",
    org: "Technic Mentors",
    location: "Gujranwala, Pakistan",
    period: "Jun 2026 — Sep 2026",
    current: false,
    points: [
      "Built and maintained React Native features with the engineering team.",
      "Integrated REST APIs and adapted screens to different device sizes.",
      "Reviewed changes with teammates and investigated performance issues.",
    ],
  },
];

export type Education = {
  degree: string;
  school: string;
  period: string;
};

export const education: Education = {
  degree: "BS Computer Science (BSCS)",
  school: "University of the Punjab, Gujranwala Campus",
  period: "Undergraduate program",
};

export const certifications = [
  {
    name: "Innovatex 2.0 · Computing Quiz Participant",
    issuer: "Brackets Private Limited × GIFT University, Gujranwala",
    year: "August 6, 2025",
  },
  {
    name: "Introduction to Mobile Development",
    issuer: "Coursera",
    year: "2025",
  },
  {
    name: "Effective Presentations, Resume Writing & Job Interviewing",
    issuer: "HP LIFE",
    year: "2025",
  },
  { name: "Digital Marketing", issuer: "e-Rozgaar", year: "2024" },
  { name: "Virtual Assistant Training", issuer: "Alibaba.com", year: "2025" },
  { name: "Basic Life Support (BLS)", issuer: "Rescue 1122", year: "2024" },
];

export type Service = {
  title: string;
  description: string;
  tags: string[];
};

export const services: Service[] = [
  {
    title: "Product planning",
    description:
      "We map the key user journey, test assumptions and decide what belongs in the first release.",
    tags: ["Discovery", "Prototyping"],
  },
  {
    title: "Mobile applications",
    description:
      "I build React Native apps with account access, notifications and a repeatable Android release process.",
    tags: ["React Native", "TypeScript"],
  },
  {
    title: "Web platforms",
    description:
      "I build public websites and staff dashboards so visitors can find answers and teams can manage updates.",
    tags: ["Next.js", "React"],
  },
  {
    title: "Backend systems",
    description:
      "I design APIs, access rules and automated tests for workflows such as checkout, inventory and account recovery.",
    tags: ["Node.js", "MongoDB"],
  },
];

export const nav = [
  { label: "Home", href: "#top" },
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Stack", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
