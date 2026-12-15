import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { TechnicalArsenal } from "@/components/TechnicalArsenal";
import { Education } from "@/components/Education";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CommandPalette } from "@/components/ui/CommandPalette";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <CommandPalette />
      <Navbar />
      <main className="flex-1 bg-[#050505]">
        <Hero />
        <Projects />
        <Experience />
        <TechnicalArsenal />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
