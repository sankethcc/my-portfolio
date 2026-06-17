"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { portfolioData } from "../../data/portfolioData";
import { GlassCard } from "../ui/GlassCard";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll inside container to grow the timeline bar
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="py-24 px-6 max-w-7xl mx-auto relative z-10"
    >
      {/* Title */}
      <div className="flex flex-col mb-20">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-widest text-accent-indigo uppercase mb-2"
        >
          03. Career Track
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
        >
          Professional Chronology
        </motion.h2>
      </div>

      <div ref={containerRef} className="relative mt-12">
        {/* Static Background Timeline Line */}
        <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/5" />

        {/* Animated Glowing Active Timeline Line */}
        <motion.div
          style={{ scaleY, originY: 0 }}
          className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent-indigo via-accent-cyan to-accent-pink z-10"
        />

        {/* Timeline Items */}
        <div className="space-y-16">
          {portfolioData.experience.map((exp, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div
                key={exp.company + idx}
                className="relative flex flex-col md:flex-row items-stretch"
              >
                {/* Connector Node Dot */}
                <div className="absolute left-4 md:left-1/2 transform -translate-x-[7px] md:-translate-x-1/2 top-6 z-20">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
                    className="w-4 h-4 rounded-full bg-neutral-950 border-2 border-accent-indigo shadow-lg shadow-accent-indigo/40"
                  />
                </div>

                {/* Left side card space (for odd indices on desktop) */}
                <div
                  className={`w-full md:w-1/2 md:pr-12 md:pl-0 pl-12 flex ${isEven ? "md:justify-end" : "md:order-last md:pl-12"
                    }`}
                >
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full"
                  >
                    <GlassCard
                      glowColor="rgba(99, 102, 241, 0.08)"
                      className="p-6 sm:p-8 border border-white/5 bg-white/[0.01]"
                    >
                      {/* Date & Role */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 text-xs text-accent-indigo font-bold tracking-wider uppercase">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.duration}
                        </span>
                        {idx === 0 && (
                          <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                            Latest
                          </span>
                        )}
                      </div>

                      {/* Header Title */}
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-1">
                        {exp.role}
                      </h3>
                      <h4 className="text-sm font-semibold text-neutral-300 mb-6 flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-accent-cyan" />
                        {exp.company}
                      </h4>

                      {/* Achievements Bullet List */}
                      <ul className="space-y-3.5 mb-8 text-neutral-400 text-sm sm:text-base leading-relaxed list-none pl-0">
                        {exp.description.map((desc, dIdx) => (
                          <li key={dIdx} className="relative pl-6">
                            <span className="absolute left-0 top-[8px] w-1.5 h-1.5 rounded-full bg-accent-cyan opacity-80" />
                            {desc}
                          </li>
                        ))}
                      </ul>

                      {/* Stack Tags */}
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-[10px] sm:text-xs font-semibold text-neutral-400 bg-white/5 border border-white/10 rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </GlassCard>
                  </motion.div>
                </div>

                {/* Empty Spacer side on desktop to balance */}
                <div className="hidden md:block w-1/2" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default Experience;
