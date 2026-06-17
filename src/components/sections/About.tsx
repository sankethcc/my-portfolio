"use client";

import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../../data/portfolioData";
import { GlassCard } from "../ui/GlassCard";
import { Feather, GraduationCap, Code2, ShieldAlert } from "lucide-react";

export const About: React.FC = () => {
  const iconMap: Record<string, React.ComponentType<any>> = {
    "Years of Experience": Code2,
    "Transactions Secured": ShieldAlert,
    "Performance Boost": GraduationCap,
    "Dashboards Created": Feather,
  };

  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      {/* Section Title */}
      <div className="flex flex-col mb-16">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-widest text-accent-indigo uppercase mb-2"
        >
          01. Narrative & Stats
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
        >
          The Story Behind The Code
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Story details */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-6 text-neutral-400 text-base sm:text-lg leading-relaxed font-normal"
        >
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
            Words to Code: A Linguistic Approach
          </h3>
          <p>{portfolioData.aboutStory}</p>
          <p className="border-l-2 border-accent-indigo pl-4 italic text-neutral-300">
            "Software engineering isn't just about instructively telling a computer what to do; it is about writing logic that other humans can read, modify, and build upon. The structure of language and the structure of systems are one and the same."
          </p>
          <p>
            With over 2 years of experience building HRMS applications, secure payment interfaces, and modular administrative portals, I translate business rules and complex workflows into high-speed, accessible React components.
          </p>
        </motion.div>

        {/* Statistics Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4 sm:gap-6 w-full">
          {portfolioData.statistics.map((stat, idx) => {
            const IconComponent = iconMap[stat.label] || Code2;
            return (
              <GlassCard
                key={stat.label}
                className="p-6 flex flex-col justify-between min-h-[160px] cursor-default border border-white/5 bg-white/[0.02] hover:bg-white/[0.04]"
                glowColor="rgba(6, 182, 212, 0.12)"
              >
                <div className="flex justify-between items-start">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-glow-gradient">
                    {stat.value}
                  </span>
                  <IconComponent className="w-5 h-5 text-accent-cyan" />
                </div>
                <div className="mt-4">
                  <h4 className="text-xs sm:text-sm font-semibold text-neutral-200">
                    {stat.label}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-neutral-500 mt-1">
                    {stat.description}
                  </p>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default About;
