"use client";

import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../../data/portfolioData";
import { GlassCard } from "../ui/GlassCard";
import { GraduationCap, Award, ExternalLink, ShieldCheck } from "lucide-react";

export const Certifications: React.FC = () => {
  return (
    <section
      id="certifications"
      className="py-24 px-6 max-w-7xl mx-auto relative z-10"
    >
      {/* Title */}
      <div className="flex flex-col mb-16">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-widest text-accent-indigo uppercase mb-2"
        >
          05. Credentials
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
        >
          Education & Certifications
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Education Side */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <GlassCard
            glowColor="rgba(6, 182, 212, 0.1)"
            className="p-8 sm:p-10 border border-white/5 bg-white/[0.01] flex-1 flex flex-col justify-between"
          >
            <div>
              <div className="p-3 bg-white/5 border border-white/10 rounded-2xl w-fit flex items-center justify-center mb-8">
                <GraduationCap className="w-6 h-6 text-accent-cyan" />
              </div>
              <span className="text-xs font-bold text-accent-cyan tracking-widest uppercase block mb-3">
                Academic Foundation
              </span>
              <h3 className="text-2xl font-bold text-white tracking-tight mb-2">
                {portfolioData.education.degree}
              </h3>
              <h4 className="text-sm font-semibold text-neutral-300 mb-6">
                {portfolioData.education.institution}
              </h4>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed mb-6">
                {portfolioData.education.details}
              </p>
            </div>
            
            <div className="pt-6 border-t border-white/5 flex justify-between items-center text-xs text-neutral-500 font-medium">
              <span>{portfolioData.education.year}</span>
              <span className="text-neutral-300">Vinoba Bhave University</span>
            </div>
          </GlassCard>
        </div>

        {/* Certifications Side */}
        <div className="lg:col-span-7 grid grid-cols-1 gap-6">
          {portfolioData.certifications.map((cert, idx) => {
            return (
              <GlassCard
                key={cert.name + idx}
                glowColor="rgba(99, 102, 241, 0.12)"
                className="p-6 border border-white/5 bg-white/[0.01]"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-white tracking-tight mb-1">
                        {cert.name}
                      </h4>
                      <p className="text-xs text-neutral-400 font-semibold flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-accent-indigo" />
                        Issued by: {cert.issuer}
                      </p>
                    </div>
                  </div>

                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-xs text-neutral-200 hover:text-white font-semibold transition-all duration-300 cursor-pointer"
                  >
                    Verify Credential
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-500" />
                  </a>
                </div>
              </GlassCard>
            );
          })}

          {/* Additional Skill Verification note */}
          <div className="p-6 rounded-3xl border border-dashed border-white/10 flex flex-col justify-center items-center text-center bg-transparent">
            <h4 className="text-sm font-semibold text-neutral-300 mb-1">
              HackerRank Verified Developer
            </h4>
            <p className="text-xs text-neutral-500 max-w-md">
              Skills including Advanced JavaScript, DOM Manipulation, CSS layouts, and React components successfully vetted.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Certifications;
