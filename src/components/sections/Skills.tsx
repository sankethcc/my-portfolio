"use client";

import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../../data/portfolioData";
import { GlassCard } from "../ui/GlassCard";
import { Code, Palette, Smartphone, Database, Terminal } from "lucide-react";

export const Skills: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Frontend Core":
        return <Code className="w-5 h-5 text-accent-indigo" />;
      case "Styling & UI":
        return <Palette className="w-5 h-5 text-accent-pink" />;
      case "Mobile & Hybrid":
        return <Smartphone className="w-5 h-5 text-accent-cyan" />;
      case "State & Data":
        return <Database className="w-5 h-5 text-emerald-400" />;
      default:
        return <Terminal className="w-5 h-5 text-amber-400" />;
    }
  };

  const getGlowColor = (category: string) => {
    switch (category) {
      case "Frontend Core":
        return "rgba(99, 102, 241, 0.15)";
      case "Styling & UI":
        return "rgba(217, 70, 239, 0.15)";
      case "Mobile & Hybrid":
        return "rgba(6, 182, 212, 0.15)";
      case "State & Data":
        return "rgba(52, 211, 153, 0.15)";
      default:
        return "rgba(251, 191, 36, 0.15)";
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      {/* Title */}
      <div className="flex flex-col mb-16">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-widest text-accent-cyan uppercase mb-2"
        >
          02. Technical Focus
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
        >
          Technology Stack & Toolkit
        </motion.h2>
      </div>

      {/* Grid of categories */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {portfolioData.skills.map((skillGroup) => {
          const glow = getGlowColor(skillGroup.category);
          return (
            <GlassCard
              key={skillGroup.category}
              glowColor={glow}
              className="p-8 border border-white/5 bg-white/[0.01] flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {getCategoryIcon(skillGroup.category)}
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-wide">
                    {skillGroup.category}
                  </h3>
                </div>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2.5">
                  {skillGroup.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{
                        scale: 1.05,
                        backgroundColor: "rgba(255, 255, 255, 0.08)",
                        borderColor: "rgba(255, 255, 255, 0.2)",
                        color: "#ffffff",
                      }}
                      className="px-3.5 py-1.5 text-xs font-medium text-neutral-400 bg-white/[0.03] border border-white/5 rounded-full cursor-default transition-colors duration-200"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </GlassCard>
          );
        })}

        {/* Dynamic decorative card indicating continuous growth */}
        <GlassCard
          glowColor="rgba(255, 255, 255, 0.08)"
          className="p-8 border border-white/5 bg-gradient-to-br from-white/[0.01] to-transparent flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-indigo opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-indigo"></span>
                </span>
              </div>
              <h3 className="text-lg font-bold text-white tracking-wide">
                Currently Learning
              </h3>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed mb-4">
              Exploring Next.js React Server Components, hydration performance benchmarks, and fine-tuning build configurations under Next.js 16.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 text-xs text-neutral-400 border border-white/10 bg-white/5 rounded-full">
                React 19 Server Actions
              </span>
              <span className="px-3 py-1 text-xs text-neutral-400 border border-white/10 bg-white/5 rounded-full">
                Webpack to Turbopack
              </span>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </section>
  );
};
export default Skills;
