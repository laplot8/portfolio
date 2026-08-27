import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Services } from "@/components/sections/services";
import { Contact } from "@/components/sections/contact";
import { ScrollToTop } from "@/components/scroll-to-top";
import { CustomCursor } from "@/components/custom-cursor";
import { LazyCatMascot } from "@/components/lazy-cat-mascot";

export default function Home() {
  return (
    <div className="noise-overlay relative min-h-screen">
      <CustomCursor />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
      <LazyCatMascot />
      <ScrollToTop />
    </div>
  );
}
