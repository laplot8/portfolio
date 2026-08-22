import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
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
    default: "Umar Azam — Full-Stack & React Native Mobile Developer",
    template: "%s | Umar Azam",
  },
  description:
    "Umar Azam is a Full-Stack & React Native Mobile Developer in Gujranwala, Pakistan. Specializing in iOS/Android apps, Node.js REST microservices, MongoDB, Next.js, and AI-native developer workflows.",
  keywords: [
    "Umar Azam",
    "Full-Stack Developer",
    "React Native Developer",
    "Mobile App Developer",
    "Node.js Developer",
    "Software Engineer Gujranwala",
    "Software Engineer Pakistan",
    "Bare CLI React Native",
    "Express.js REST API",
    "MongoDB Microservices",
    "Next.js 16 Developer",
    "TypeScript Engineer",
    "SmartMart Marketplace",
    "Mobile Engineer Internship",
    "AI Workflows Model Context Protocol",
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
    title: "Umar Azam — Full-Stack & React Native Mobile Developer",
    description:
      "Full-stack products end to end — mobile apps (React Native), web platforms, and REST microservices.",
    siteName: "Umar Azam",
    locale: "en_US",
    images: [
      {
        url: `${siteUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Umar Azam — Full-Stack & React Native Mobile Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Umar Azam — Full-Stack & React Native Mobile Developer",
    description:
      "Full-stack products end to end — mobile apps (React Native), web platforms, and REST microservices.",
    creator: "@laplot8",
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
      sameAs: [personal.linkedin, personal.github],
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
      </body>
    </html>
  );
}
