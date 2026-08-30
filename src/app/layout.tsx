import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { personal, siteUrl } from "@/lib/data";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Umar Azam — Full-Stack & React Native Mobile App Developer in Gujranwala, Pakistan",
    template: "%s | Umar Azam",
  },
  description:
    "Umar Azam is a Full-Stack & React Native Mobile App Developer in Gujranwala, Pakistan. He builds production-grade iOS & Android apps, cross-platform mobile applications, Node.js REST microservices, MongoDB databases, Next.js web platforms, and AI-native developer workflows.",
  keywords: [
    "Umar Azam",
    "Umar Azam Gujranwala",
    "Umar Azam Pakistan",
    "Umar Azam Developer",
    "Umar Azam Portfolio",
    "Full-Stack Developer",
    "Full-Stack Developer Gujranwala",
    "React Native Developer",
    "React Native Developer Gujranwala",
    "React Native Developer Pakistan",
    "Mobile App Developer Gujranwala",
    "Mobile App Developer Pakistan",
    "Mobile App Development Gujranwala",
    "Mobile App Development Company Gujranwala",
    "iOS App Developer Gujranwala",
    "Android App Developer Gujranwala",
    "Cross-Platform App Developer",
    "Software Engineer Gujranwala",
    "Software Engineer Pakistan",
    "Freelance Mobile App Developer Pakistan",
    "Next.js Developer Pakistan",
    "Node.js Developer Gujranwala",
    "MERN Stack Developer",
    "Bare CLI React Native",
    "Express.js REST API",
    "MongoDB Microservices",
    "SmartMart Marketplace",
    "Mobile Engineer Internship",
    "Junior Software Engineer Pakistan",
    "AI Workflows Model Context Protocol",
    "Umar Azam Facebook",
    "facebook.com/umarazamdev",
    "Umar Azam LinkedIn",
    "linkedin.com/in/umarazamdev",
    "Umar Azam Portfolio",
    "Umar Azam Developer Portfolio",
    "Gujranwala App Developer",
    "Pakistan React Native Developer",
    "Hire Mobile App Developer Pakistan",
    "Freelance React Native Developer",
    "Ecommerce App Developer Pakistan",
    "SmartMart Developer",
    "Cross-Platform Mobile App Development",
    "iOS App Development Pakistan",
    "Android App Development Gujranwala",
    "Web Application Developer Gujranwala",
    "Backend Developer Pakistan",
    "API Developer Gujranwala",
  ],
  authors: [{ name: "Umar Azam", url: siteUrl }],
  creator: "Umar Azam",
  publisher: "Umar Azam",
  applicationName: "Umar Azam Portfolio",
  category: "technology",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      "en-US": siteUrl,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Umar Azam — Full-Stack & React Native Mobile App Developer in Gujranwala, Pakistan",
    description:
      "Full-stack digital products end to end — mobile apps (React Native), web platforms, and REST microservices. Based in Gujranwala, Pakistan.",
    siteName: "Umar Azam",
    locale: "en_US",
    images: [
      {
        url: `${siteUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Umar Azam — Full-Stack & React Native Mobile App Developer in Gujranwala, Pakistan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Umar Azam — Full-Stack & React Native Mobile App Developer in Gujranwala, Pakistan",
    description:
      "Full-stack digital products end to end — mobile apps (React Native), web platforms, and REST microservices. Based in Gujranwala, Pakistan.",
    creator: "@umarazamdev",
    site: "@umarazamdev",
    images: [`${siteUrl}/opengraph-image`],
  },
  other: {
    "geo.region": "PK-PB",
    "geo.placename": "Gujranwala",
    "geo.position": "32.1603;74.1850",
    "ICBM": "32.1603, 74.1850",
  },
  verification: {
    google: "google9a7625836c1a0b23",
  },
};

export const viewport: Viewport = {
  themeColor: "#f8fafc",
  colorScheme: "light",
};

const jsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: personal.name,
      alternateName: personal.githubUsername,
      url: siteUrl,
      jobTitle: personal.role,
      email: `mailto:${personal.email}`,
      telephone: personal.phone,
      description:
        "Umar Azam is a Full-Stack & React Native Mobile Developer building production-grade iOS/Android applications, REST APIs with Node.js, and web platforms.",
      image: `${siteUrl}/profile.jpg`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Gujranwala",
        addressRegion: "Punjab",
        addressCountry: "PK",
      },
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "University of the Punjab",
      },
      worksFor: {
        "@type": "Organization",
        name: "Technic Mentors",
      },
      sameAs: [personal.linkedin, personal.github, personal.facebook],
      areaServed: [
        { "@type": "City", name: "Gujranwala" },
        { "@type": "AdministrativeArea", name: "Punjab" },
        { "@type": "Country", name: "Pakistan" },
      ],
      knowsLanguage: ["Urdu", "English"],
      knowsAbout: [
        "React Native",
        "TypeScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Next.js",
        "REST APIs",
        "Microservices",
        "Jest",
        "Supertest",
        "Zod Validation",
        "CI/CD APK Building",
        "Model Context Protocol",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Umar Azam — Full-Stack & React Native Mobile Developer",
      description:
        "Official portfolio and case studies of Umar Azam, Full-Stack & Mobile Developer specializing in React Native, Node.js, and AI workflows.",
      inLanguage: "en-US",
      author: { "@id": `${siteUrl}/#person` },
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: "Umar Azam Developer Portfolio",
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ItemList",
      "@id": `${siteUrl}/#projects`,
      name: "Featured Software Applications & Projects",
      itemListElement: [
        {
          "@type": "SoftwareApplication",
          position: 1,
          name: "SmartMart",
          operatingSystem: "Android, iOS",
          applicationCategory: "BusinessApplication, ECommerceApplication",
          description:
            "Full-stack multi-vendor e-commerce marketplace mobile app built with React Native (bare CLI), Express, and MongoDB with role-based access control.",
          url: "https://tinyurl.com/smartmartv1",
          author: { "@id": `${siteUrl}/#person` },
        },
        {
          "@type": "WebApplication",
          position: 2,
          name: "APS School & College Kharian Portal",
          applicationCategory: "EducationalApplication",
          description:
            "8-page responsive institutional web application with an authenticated role-based admin dashboard.",
          url: "https://gakwebsite.netlify.app/",
          author: { "@id": `${siteUrl}/#person` },
        },
        {
          "@type": "SoftwareApplication",
          position: 3,
          name: "FoodOnRoute",
          operatingSystem: "Android, Web",
          applicationCategory: "FoodAndDrinkApplication",
          description:
            "Food delivery concept application with real-time GPS location tracking and order scheduling.",
          author: { "@id": `${siteUrl}/#person` },
        },
      ],
    },
    {
      "@type": "OfferCatalog",
      "@id": `${siteUrl}/#services`,
      name: "Software Engineering Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mobile App Engineering",
            description:
              "Cross-platform React Native apps (bare CLI) with clean navigation, push notifications, offline caching, and production APK release packaging.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Full-Stack Web Applications",
            description:
              "React and Next.js interfaces backed by custom Node.js and Express REST APIs.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Backend & API Security",
            description:
              "Scalable REST APIs with MongoDB data modeling, Zod validation, role-based access control (RBAC), and JWT token management.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI-Integrated Workflows",
            description:
              "Embedding LLM APIs, Model Context Protocol (MCP), and automated developer workflows.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/#breadcrumbs`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Overview",
          item: `${siteUrl}/#top`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Projects",
          item: `${siteUrl}/#projects`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Skills",
          item: `${siteUrl}/#skills`,
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "About & Story",
          item: `${siteUrl}/#about`,
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "Services",
          item: `${siteUrl}/#services`,
        },
        {
          "@type": "ListItem",
          position: 6,
          name: "Contact",
          item: `${siteUrl}/#contact`,
        },
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#business`,
      name: "Umar Azam — Mobile & Full-Stack Development",
      description:
        "Professional mobile app and full-stack web development services by Umar Azam, a React Native & Full-Stack Developer based in Gujranwala, Pakistan.",
      url: siteUrl,
      email: `mailto:${personal.email}`,
      telephone: personal.phone,
      image: `${siteUrl}/profile.jpg`,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Gujranwala",
        addressRegion: "Punjab",
        addressCountry: "PK",
        postalCode: "52200",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 32.1603,
        longitude: 74.185,
      },
      areaServed: [
        { "@type": "City", name: "Gujranwala" },
        { "@type": "AdministrativeArea", name: "Punjab" },
        { "@type": "Country", name: "Pakistan" },
      ],
      founder: { "@id": `${siteUrl}/#person` },
      employee: { "@id": `${siteUrl}/#person` },
      sameAs: [personal.linkedin, personal.github, personal.facebook],
      makesOffer: { "@id": `${siteUrl}/#services` },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Who is Umar Azam?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Umar Azam is a Full-Stack and React Native Mobile App Developer based in Gujranwala, Pakistan. He is a Computer Science student who has completed a mobile app development internship and builds complete, production-grade digital products.",
          },
        },
        {
          "@type": "Question",
          name: "What services does Umar Azam provide?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "He provides mobile app engineering (React Native iOS/Android), full-stack web application development (Next.js + Node.js/Express), backend and API security with MongoDB, JWT and role-based access control, and AI-integrated developer workflows.",
          },
        },
        {
          "@type": "Question",
          name: "Where is Umar Azam located?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Umar Azam is based in Gujranwala, Punjab, Pakistan and works with clients locally and internationally.",
          },
        },
        {
          "@type": "Question",
          name: "What technologies does Umar Azam use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "React Native (bare CLI), TypeScript, Node.js, Express.js, MongoDB, Next.js, Zod, JWT, Cloudinary, Jest, Supertest, GitHub Actions CI/CD, and Model Context Protocol (MCP).",
          },
        },
        {
          "@type": "Question",
          name: "Can I hire Umar Azam for a mobile app project?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Umar Azam is available for junior full-time software engineering roles, contract mobile app builds, and freelance full-stack consulting. You can reach out through the contact section of his portfolio.",
          },
        },
        {
          "@type": "Question",
          name: "What is SmartMart?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SmartMart is Umar Azam's flagship production-grade multi-vendor e-commerce marketplace mobile app, built with React Native, Node.js, Express, and MongoDB, and shipped as a signed Android APK.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdGraph).replace(/</g, "\\u003c"),
          }}
        />
        <Script
          id="scroll-to-top-on-load"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `if ("scrollRestoration" in history) { history.scrollRestoration = "manual"; } if (!location.hash) { window.scrollTo(0, 0); }`,
          }}
        />
        <Script
          id="scroll-to-hash-on-load"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `if (location.hash) { try { var el = document.querySelector(location.hash); if (el) { setTimeout(function () { el.scrollIntoView({ behavior: "instant", block: "start" }); }, 0); } } catch(e){} }`,
          }}
        />
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
        >
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
