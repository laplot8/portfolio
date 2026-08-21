export const siteUrl = "https://umarazamportfolio.netlify.app";

export const personal = {
  name: "Umar Azam",
  role: "Mobile App & Full-Stack Developer",
  tagline: "I BUILD DIGITAL PRODUCTS THAT PEOPLE ACTUALLY USE.",
  subtagline:
    "Mobile apps, web platforms, and backend systems — built with React Native (bare CLI), Node.js, and AI-native development workflows.",
  location: "Gujranwala, Pakistan",
  timezone: "PKT (UTC+5)",
  email: "umaarazaam@gmail.com",
  phone: "+92-300-2693693",
  linkedin: "https://www.linkedin.com/in/umar-azam-52384031a/",
  github: "https://github.com/laplot8",
  githubUsername: "laplot8",
  resumeUrl: "/resume.pdf",
  availability: "Available for Junior Full-Time Roles & High-Impact Contracts",
  about: [
    "I'm a BS Computer Science student (5th semester, University of the Punjab) and a mobile app development intern at Technic Mentors in Gujranwala.",
    "I don't just write isolated code snippets — I build complete, end-to-end digital products. My flagship project, SmartMart, went from raw React Native & Express architecture through automated test suites to a signed Android APK.",
    "I specialize in mobile app engineering, RESTful microservices, role-based access systems, and AI-native developer tooling (Claude Code, MCP, LLM APIs).",
  ],
  strengths: [
    "End-to-End Product Shipping",
    "Bare CLI React Native Expertise",
    "Production Automated Testing (Jest/Supertest)",
    "AI-Native Engineering Workflows",
  ],
  languages: [
    { name: "Urdu", level: "Native" },
    { name: "English", level: "Professional Working" },
  ],
  stats: [
    { value: "04", label: "Production Products Shipped" },
    { value: "01+", label: "Year Software House Experience" },
    { value: "30+", label: "Mastered Tech & Tools" },
    { value: "100%", label: "Focus on Code & Product Quality" },
  ],
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Mobile App Engineering",
    items: [
      "React Native 0.86 (bare CLI)",
      "React Navigation v7",
      "Reanimated 3",
      "Firebase FCM Push Notifications",
      "Notifee Local Display",
    ],
  },
  {
    category: "Frontend Web & Architecture",
    items: ["React 19", "TypeScript 5", "Tailwind CSS v4", "shadcn/ui", "Next.js 16"],
  },
  {
    category: "Backend & Microservices",
    items: [
      "Node.js 22",
      "Express.js 4",
      "MongoDB 7 / Mongoose 8",
      "Zod 4 Schema Validation",
      "RBAC Security Middleware",
      "JWT (15m/7d) + bcrypt",
    ],
  },
  {
    category: "AI & Modern Workflows",
    items: [
      "Model Context Protocol (MCP)",
      "Claude Code CLI",
      "NVIDIA NIM & LLM APIs",
      "OpenRouter Integrations",
      "Prompt Engineering",
    ],
  },
  {
    category: "Testing & DevOps",
    items: [
      "Jest Unit Testing",
      "Supertest API Tests",
      "mongodb-memory-server",
      "GitHub Actions CI/CD",
      "Docker & Docker Compose",
      "Netlify Deployment",
    ],
  },
  {
    category: "Core Tooling",
    items: ["Git / GitHub", "Cloudinary Media", "Brevo Transactional Email", "C++ Algorithms", "VS Code"],
  },
];

export type ScreenshotItem = {
  title: string;
  category: "Customer" | "Seller" | "Admin" | "Email & Auth";
  path: string;
};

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
  screenshots?: ScreenshotItem[];
  architectureDetails?: {
    frontend?: string;
    backend?: string;
    testing?: string;
    security?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "smartmart",
    name: "SmartMart",
    year: "2026",
    status: "shipped",
    tagline: "Full-stack e-commerce marketplace mobile application, shipped to a production-signed Android APK",
    description:
      "SmartMart is a production-grade multi-vendor e-commerce marketplace app built with React Native (bare CLI), Node.js 22, Express, and MongoDB. It implements role-based access control across Customer, Seller, and Admin roles within a single codebase and unified user account system.",
    problem:
      "Most mobile marketplace projects are superficial CRUD demos. SmartMart was engineered for true operational reality — with multi-method auth (JWT, Google OAuth, OTP), per-color product variants, coupon redemption race-condition guards, seller withdrawal mechanics, automated Jest/Supertest suites, and a GitHub Actions pipeline producing signed release APKs.",
    contribution:
      "Engineered the entire monorepo stack solo: React Native bare CLI client, Express REST API with 14 Mongoose models, Zod validation, Cloudinary magic-byte image upload verification, automated unit/API test suites (76 passing tests), and GitHub Actions keystore signing workflow.",
    features: [
      "Unified Role-Based Access Control (Customer, Seller, Admin in 1 account)",
      "Multi-method Auth: Short-lived JWT (15m), Refresh Tokens (7d), Google OAuth & Email OTP",
      "Atomic Concurrency Protection: Stock conditional decrements, per-user coupon redemption locks",
      "Per-color product variants with per-variant pricing, stock, and Cloudinary image uploads",
      "Seller earnings dashboard, refund approval workflows & held vs available balance tracking",
      "Unified push notification resolver (@react-native-firebase/messaging + @notifee/react-native)",
      "Automated test coverage (8 Jest suites / 76 backend tests / 34 frontend tests)",
      "GitHub Actions CI/CD pipeline building production-signed Android APKs",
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
    screenshots: [
      { title: "App Launch & Splash Screen", category: "Customer", path: "/smartmart/smartmart-splash.jpg" },
      { title: "Multi-method Auth Login", category: "Email & Auth", path: "/smartmart/smartmart-auth-login.jpg" },
      { title: "Email OTP Verification Code", category: "Email & Auth", path: "/smartmart/smartmart-otp-verification.jpg" },
      { title: "Customer Account Registration", category: "Customer", path: "/smartmart/smartmart-register-account.jpg" },
      { title: "Marketplace Home Feed & Banners", category: "Customer", path: "/smartmart/smartmart-home-feed.jpg" },
      { title: "Category Catalog & Filters", category: "Customer", path: "/smartmart/smartmart-category-products.jpg" },
      { title: "Product Listing & Color Variants", category: "Customer", path: "/smartmart/smartmart-product-detail.jpg" },
      { title: "Per-Color Variant Selector", category: "Customer", path: "/smartmart/smartmart-product-variants.jpg" },
      { title: "Cart & Coupon Discount Code", category: "Customer", path: "/smartmart/smartmart-cart-checkout.jpg" },
      { title: "Coupons & Eligibility Guard", category: "Customer", path: "/smartmart/smartmart-coupons-discounts.jpg" },
      { title: "Checkout Order Summary & Address", category: "Customer", path: "/smartmart/smartmart-order-summary.jpg" },
      { title: "Real-time Order Tracking Status", category: "Customer", path: "/smartmart/smartmart-order-tracking.jpg" },
      { title: "Purchase-Verified Customer Reviews", category: "Customer", path: "/smartmart/smartmart-customer-reviews.jpg" },
      { title: "Seller Dashboard & Overview", category: "Seller", path: "/smartmart/smartmart-seller-dashboard.jpg" },
      { title: "Seller Inventory & Listings", category: "Seller", path: "/smartmart/smartmart-seller-products.jpg" },
      { title: "Add Product & Color Variant Pricing", category: "Seller", path: "/smartmart/smartmart-add-product-variant.jpg" },
      { title: "Seller Order Fulfillment List", category: "Seller", path: "/smartmart/smartmart-seller-orders.jpg" },
      { title: "Seller Sales & Payout Analytics", category: "Seller", path: "/smartmart/smartmart-seller-analytics.jpg" },
      { title: "Seller Withdrawal Request (Held vs Available)", category: "Seller", path: "/smartmart/smartmart-seller-withdrawal.jpg" },
      { title: "Platform Admin Control Panel", category: "Admin", path: "/smartmart/smartmart-admin-dashboard.jpg" },
      { title: "Admin Product & Seller Moderation", category: "Admin", path: "/smartmart/smartmart-admin-moderation.jpg" },
      { title: "Admin Seller Applications Review", category: "Admin", path: "/smartmart/smartmart-admin-sellers.jpg" },
      { title: "Platform-wide Financial Analytics", category: "Admin", path: "/smartmart/smartmart-admin-analytics.jpg" },
      { title: "FCM & Notifee Push Notification Center", category: "Customer", path: "/smartmart/smartmart-push-notifications.jpg" },
      { title: "Brevo Transactional Email OTP Code", category: "Email & Auth", path: "/smartmart/smartmart-email-otp-brevo.jpg" },
      { title: "Brevo Account Verification Email", category: "Email & Auth", path: "/smartmart/smartmart-email-welcome.jpg" },
      { title: "Marketplace Overview Screen", category: "Customer", path: "/smartmart/smartmart-marketplace-overview.jpg" },
      { title: "Product Catalog Explorer", category: "Customer", path: "/smartmart/smartmart-catalog-browse.jpg" },
      { title: "Shopping Cart Item List", category: "Customer", path: "/smartmart/smartmart-cart-view.jpg" },
      { title: "Checkout Payment Step", category: "Customer", path: "/smartmart/smartmart-checkout-step.jpg" },
      { title: "Order Confirmation Screen", category: "Customer", path: "/smartmart/smartmart-order-confirmed.jpg" },
      { title: "User Account & Profile Settings", category: "Customer", path: "/smartmart/smartmart-user-account.jpg" },
    ],
    architectureDetails: {
      frontend: "React Native 0.86 bare CLI, React Navigation v7, Context API (7 contexts), react-native-keychain, Axios interceptors with offline queueing",
      backend: "Node.js 22, Express 4, 14 Mongoose schemas with atomic indexes, Zod validation per route, Brevo email API, FCM push notifications",
      testing: "76 passing backend tests (mongodb-memory-server), 34 passing frontend tests (Jest + React Native Testing Library)",
      security: "Helmet, express-mongo-sanitize NoSQL injection protection, magic-byte file upload sniffing, timingSafeEqual OTP checks, RBAC authorization gates",
    },
  },
  {
    slug: "pharmacy-pos",
    name: "Pharmacy POS System",
    year: "2026",
    status: "in-progress",
    tagline: "Point-of-sale and real-time inventory management for pharmacies",
    description:
      "A point-of-sale app designed for pharmacy counters — managing rapid medicine billing, batch expiration tracking, and stock inventory.",
    features: [
      "Inventory management for medical supplies",
      "Fast checkout billing counter UI",
      "Sales report analytics & stock alerts",
    ],
    tech: ["React Native", "TypeScript", "Node.js", "Express", "MongoDB"],
    featured: false,
  },
  {
    slug: "aps-school-college",
    name: "APS School & College Kharian",
    year: "2026",
    status: "shipped",
    tagline: "8-page institutional web application with an authenticated admin portal",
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
    status: "shipped",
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
    role: "Mobile App Developer — Intern",
    org: "Technic Mentors",
    location: "Gujranwala, Pakistan",
    period: "Jun 2026 — Present",
    current: true,
    points: [
      "Architect and maintain production-ready React Native applications under active software house sprints.",
      "Implement REST API integrations, responsive mobile layouts, state management, and strict code reviews.",
      "Collaborate directly with cross-functional teams to resolve mobile app performance bottlenecks.",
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
  school: "University of the Punjab, Gujranwala",
  period: "5th Semester (Current Enrollment)",
};

export const certifications = [
  { name: "Introduction to Mobile Development", issuer: "Coursera", year: "2025" },
  {
    name: "Effective Presentations & Job Interviewing",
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
    title: "Mobile App Engineering",
    description:
      "Cross-platform React Native apps (bare CLI) with clean navigation, push notifications, offline caching, and production APK release packaging.",
    tags: ["React Native 0.86", "Firebase FCM", "CI/CD APK"],
  },
  {
    title: "Full-Stack Web Applications",
    description:
      "React and Next.js interfaces backed by custom Node.js and Express REST APIs — built, tested, and deployed as cohesive products.",
    tags: ["React 19", "Next.js 16", "Node.js 22"],
  },
  {
    title: "Backend & API Security",
    description:
      "Scalable REST APIs with MongoDB data modeling, Zod validation, role-based access control (RBAC), and JWT token management.",
    tags: ["Express 4", "MongoDB 7", "RBAC Security"],
  },
  {
    title: "AI-Integrated Workflows",
    description:
      "Embedding LLM APIs, Model Context Protocol (MCP), and automated developer workflows to ship high-quality products faster.",
    tags: ["MCP Protocol", "Claude Code", "LLM Integration"],
  },
];

export const nav = [
  { label: "Overview", href: "#top" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About & Story", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];
