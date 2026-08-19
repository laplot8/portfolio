import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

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

const siteUrl = "https://umarazam.dev";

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
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
