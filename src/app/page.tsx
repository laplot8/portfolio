import { profileGraph as jsonLdGraph } from "@/lib/seo";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Services } from "@/components/sections/services";
import { Contact } from "@/components/sections/contact";
import { ScrollToTop } from "@/components/scroll-to-top";

import { LazyCatMascot } from "@/components/lazy-cat-mascot";

export default function Home() {
  return (
    <div className="noise-overlay relative min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdGraph).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main tabIndex={-1} id="main" className="flex-1">
        <Hero />
        <Projects />
        <About />
        <Services />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <LazyCatMascot />
      <ScrollToTop />
    </div>
  );
}
