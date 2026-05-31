import { useState } from "react";
import { useActiveSection } from "../hooks/useActiveSection";
import Sidebar from "./Sidebar";
import Hero from "./Hero";
import About from "./About";
import Experience from "./Experience";
import Projects from "./Projects";
import Education from "./Education";
import Contact from "./Contact";

export default function Layout() {
  const activeSection = useActiveSection();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-navy">
      <Sidebar
        activeSection={activeSection}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main className="lg:ml-[45%] px-6 sm:px-12 lg:px-16 xl:px-24 pt-24 lg:pt-16 pb-16">
        <div className="max-w-2xl mx-auto lg:mx-0 lg:max-w-none">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Education />
          <Contact />

          <footer className="text-center lg:text-left pt-8 border-t border-slate/10">
            <p className="font-mono text-xs text-slate">
              Built with React, Tailwind CSS & Vite. Designed by{" "}
              <a
                href="https://github.com/VinyPrestyNakavoua"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green hover:underline underline-offset-4"
              >
                Viny Presty NAKAVOUA
              </a>
              .
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
