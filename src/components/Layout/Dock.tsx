"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  User,
  Cpu,
  Briefcase,
  FolderGit2,
  Mail,
  Award,
} from "lucide-react";

interface DockItem {
  label: string;
  targetId: string;
  icon: React.ComponentType<any>;
}

const dockItems: DockItem[] = [
  { label: "Home", targetId: "home", icon: Home },
  { label: "About", targetId: "about", icon: User },
  { label: "Skills", targetId: "skills", icon: Cpu },
  { label: "Experience", targetId: "experience", icon: Briefcase },
  { label: "Projects", targetId: "projects", icon: FolderGit2 },
  { label: "Awards", targetId: "certifications", icon: Award },
  { label: "Contact", targetId: "contact", icon: Mail },
];

export const Dock: React.FC = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const item of dockItems) {
        const element = document.getElementById(item.targetId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.targetId);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial run

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
        className="pointer-events-auto flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2.5 rounded-full border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl shadow-black/80 max-w-fit"
      >
        {dockItems.map((item, idx) => {
          const Icon = item.icon;
          const isActive = activeSection === item.targetId;

          return (
            <div
              key={item.targetId}
              className="relative"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <button
                onClick={() => scrollToSection(item.targetId)}
                className={`relative flex items-center justify-center p-2.5 sm:p-3 rounded-full transition-colors duration-300 cursor-pointer ${isActive
                  ? "text-white"
                  : "text-neutral-500 hover:text-neutral-200"
                  }`}
                aria-label={item.label}
              >
                {/* Active Backdrop Highlight */}
                {isActive && (
                  <motion.div
                    layoutId="activeDockBkg"
                    className="absolute inset-0 rounded-full bg-white/10 border border-white/5"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}

                <Icon className="w-4 h-4 sm:w-5 sm:h-5 relative z-10" />
              </button>

              {/* Tooltip */}
              <AnimatePresence>
                {hoveredIndex === idx && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: -80, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-1/2 -translate-x-1/2 px-2.5 py-1 text-[10px] sm:text-xs font-medium bg-neutral-900 border border-white/10 text-white rounded-md shadow-xl whitespace-nowrap pointer-events-none"
                  >
                    {item.label}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
};
export default Dock;
