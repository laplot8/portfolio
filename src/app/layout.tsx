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
    default: "Umar Azam — Full-Stack & Mobile Developer",
    template: "%s — Umar Azam",
  },
  description:
    "Umar Azam builds full-stack products end to end — mobile apps, web platforms, and backend systems — with React Native, Node.js, and AI-native development workflows.",
  keywords: [
    "Umar Azam",
    "Full-Stack Developer",
    "React Native Developer",
    "Mobile App Developer",
    "Node.js Developer",
    "Software Engineer Pakistan",
  ],
  authors: [{ name: "Umar Azam" }],
  creator: "Umar Azam",
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Umar Azam — Full-Stack & Mobile Developer",
    description:
      "Full-stack products end to end — mobile apps, web platforms, and backend systems.",
    siteName: "Umar Azam",
  },
  twitter: {
    card: "summary_large_image",
    title: "Umar Azam — Full-Stack & Mobile Developer",
    description:
      "Full-stack products end to end — mobile apps, web platforms, and backend systems.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0d",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  url: siteUrl,
  jobTitle: personal.role,
  email: `mailto:${personal.email}`,
  description:
    "Umar Azam builds full-stack products end to end — mobile apps, web platforms, and backend systems.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gujranwala",
    addressCountry: "PK",
  },
  sameAs: [personal.linkedin, personal.github],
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
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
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
            __html: `if (location.hash) { var el = document.querySelector(location.hash); if (el) { setTimeout(function () { el.scrollIntoView({ behavior: "instant", block: "start" }); }, 0); } }`,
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
