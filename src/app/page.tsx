import React from "react";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Skills from "../components/sections/Skills";
import Experience from "../components/sections/Experience";
import Projects from "../components/sections/Projects";
import Certifications from "../components/sections/Certifications";
import Contact from "../components/sections/Contact";
import Dock from "../components/Layout/Dock";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col relative z-10 w-full min-h-screen pb-32">
      {/* Scrollable sections */}
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <Contact />

      {/* Floating Navigation Dock */}
      <Dock />

      {/* Elegant Footer */}
      <footer className="w-full py-10 px-6 border-t border-white/5 bg-black/40 text-center relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-medium">
          <p>© {new Date().getFullYear()} Sanket Kumar Gupta. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Designed & Engineered with React 19 & Next.js 16
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
          </p>
        </div>
      </footer>
    </main>
  );
}
