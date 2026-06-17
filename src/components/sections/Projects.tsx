"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData, Project } from "../../data/portfolioData";
import { GlassCard } from "../ui/GlassCard";
import { Button } from "../ui/Button";
import { ExternalLink, Code, ShieldCheck, ShoppingBag, Eye } from "lucide-react";

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Interactive Dashboard", "Fintech Platform", "E-Commerce"];

  const filteredProjects =
    filter === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === filter);

  // Render a simulated browser mock for each project
  const renderVisualMockup = (project: Project) => {
    if (project.title.includes("Dashboard")) {
      return (
        <div className="w-full h-full bg-neutral-900/60 p-4 rounded-xl flex flex-col justify-between border border-white/5 relative overflow-hidden font-mono text-[10px] text-neutral-400">
          {/* Browser Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="px-3 py-0.5 rounded bg-white/5 text-[8px] text-neutral-500 max-w-[120px] truncate">
              bihub-dashboard.dev
            </div>
            <div className="w-8" />
          </div>

          {/* Dynamic dashboard mock */}
          <div className="flex-1 grid grid-cols-3 gap-3">
            <div className="col-span-2 border border-white/5 rounded-lg p-3 bg-black/40 flex flex-col justify-between">
              <div className="flex justify-between items-center text-[8px] text-neutral-500">
                <span>REVENUE OVERVIEW</span>
                <span className="text-accent-cyan font-bold">LIVE</span>
              </div>
              {/* Fake Chart bars */}
              <div className="h-16 flex items-end gap-1.5 pt-4">
                <div className="flex-1 bg-accent-indigo/20 border-t border-accent-indigo h-[40%]" />
                <div className="flex-1 bg-accent-indigo/30 border-t border-accent-indigo h-[60%]" />
                <div className="flex-1 bg-accent-indigo/40 border-t border-accent-indigo h-[50%]" />
                <div className="flex-1 bg-accent-indigo/60 border-t border-accent-indigo h-[80%]" />
                <div className="flex-1 bg-gradient-to-t from-accent-indigo to-accent-cyan h-[95%]" />
              </div>
            </div>
            <div className="col-span-1 flex flex-col gap-2">
              <div className="border border-white/5 rounded-lg p-2 bg-black/40 text-center">
                <span className="text-[8px] text-neutral-500 block">USERS</span>
                <span className="text-xs font-bold text-white">4,821</span>
              </div>
              <div className="border border-white/5 rounded-lg p-2 bg-black/40 text-center">
                <span className="text-[8px] text-neutral-500 block">CTR</span>
                <span className="text-xs font-bold text-accent-cyan">18.4%</span>
              </div>
            </div>
          </div>

          {/* Code preview snippet */}
          <div className="mt-4 pt-3 border-t border-white/5 text-[9px] text-neutral-500">
            <span className="text-indigo-400">const</span>{" "}renderAnalytics = () =&gt; Recharts.render();
          </div>
        </div>
      );
    }

    if (project.title.includes("Fintech")) {
      return (
        <div className="w-full h-full bg-neutral-900/60 p-4 rounded-xl flex flex-col justify-between border border-white/5 relative overflow-hidden font-mono text-[10px] text-neutral-400">
          {/* Browser Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="px-3 py-0.5 rounded bg-white/5 text-[8px] text-neutral-500 max-w-[120px] truncate">
              neobyt-secure.gateway
            </div>
            <div className="w-8" />
          </div>

          {/* Secure UI content */}
          <div className="flex-1 flex flex-col justify-center items-center py-4 bg-black/40 border border-white/5 rounded-lg">
            <ShieldCheck className="w-8 h-8 text-accent-cyan animate-pulse mb-2" />
            <span className="text-[9px] text-neutral-300 font-bold uppercase tracking-wider">
              AES-256 Transaction Encryption
            </span>
            <span className="text-[8px] text-neutral-500 mt-0.5">
              Payload encrypted successfully
            </span>
          </div>

          <div className="mt-3 flex gap-2">
            <div className="flex-1 bg-white/5 rounded p-2 text-center border border-white/5">
              <span className="text-[7px] text-neutral-500 block">AEPS GATEWAY</span>
              <span className="text-[9px] text-emerald-400 font-bold">ONLINE</span>
            </div>
            <div className="flex-1 bg-white/5 rounded p-2 text-center border border-white/5">
              <span className="text-[7px] text-neutral-500 block">BBPS GATEWAY</span>
              <span className="text-[9px] text-emerald-400 font-bold">ONLINE</span>
            </div>
          </div>
        </div>
      );
    }

    // Default E-Commerce
    return (
      <div className="w-full h-full bg-neutral-900/60 p-4 rounded-xl flex flex-col justify-between border border-white/5 relative overflow-hidden font-mono text-[10px] text-neutral-400">
        {/* Browser Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <div className="px-3 py-0.5 rounded bg-white/5 text-[8px] text-neutral-500 max-w-[120px] truncate">
            clicknconnect.store
          </div>
          <div className="w-8" />
        </div>

        {/* Store Grid Mock */}
        <div className="flex-1 grid grid-cols-2 gap-2.5">
          <div className="bg-black/40 border border-white/5 rounded-lg p-2 flex flex-col justify-between">
            <div className="h-10 bg-white/5 rounded flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-accent-pink" />
            </div>
            <div className="flex justify-between items-center mt-2 text-[8px]">
              <span className="text-white">Smart Watch</span>
              <span className="text-accent-pink font-bold">$129</span>
            </div>
          </div>
          <div className="bg-black/40 border border-white/5 rounded-lg p-2 flex flex-col justify-between">
            <div className="h-10 bg-white/5 rounded flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-accent-indigo" />
            </div>
            <div className="flex justify-between items-center mt-2 text-[8px]">
              <span className="text-white">Earbuds Pro</span>
              <span className="text-accent-indigo font-bold">$89</span>
            </div>
          </div>
        </div>

        <div className="mt-3 text-[8px] text-neutral-500 flex justify-between">
          <span>Sort by: PRICE (Low to High)</span>
          <span className="text-white">Cart: 2 items</span>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      {/* Title */}
      <div className="flex flex-col mb-12 md:flex-row md:justify-between md:items-end gap-6">
        <div>
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold tracking-widest text-accent-pink uppercase mb-2"
          >
            04. Visual Showcases
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Case Studies & Work
          </motion.h2>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`relative px-4 py-2 text-xs font-bold rounded-full transition-all duration-300 cursor-pointer ${isActive
                  ? "text-white"
                  : "text-neutral-500 hover:text-neutral-300"
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFilterBg"
                    className="absolute inset-0 bg-white/10 border border-white/5 rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-16 mt-12">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              layout
            >
              <GlassCard
                glowColor="rgba(217, 70, 239, 0.08)"
                className="p-6 sm:p-10 border border-white/5 bg-white/[0.01]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                  {/* Visual Side */}
                  <div className="lg:col-span-5 h-[240px] sm:h-[320px] lg:h-auto flex flex-col">
                    {renderVisualMockup(project)}
                  </div>

                  {/* Narrative Side */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      {/* Category & Stat */}
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-bold text-accent-pink tracking-widest uppercase">
                          {project.category}
                        </span>
                        {project.stats && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                            {project.stats.label}: {project.stats.value}
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-4">
                        {project.title}
                      </h3>

                      {/* Overview */}
                      <p className="text-neutral-400 text-sm sm:text-base mb-6 leading-relaxed">
                        {project.overview}
                      </p>

                      {/* Problem / Solution Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8 border-t border-white/5 pt-6">
                        <div>
                          <h4 className="text-xs font-bold text-neutral-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                            The Problem
                          </h4>
                          <p className="text-xs text-neutral-400 leading-relaxed">
                            {project.problem}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-neutral-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            The Solution
                          </h4>
                          <p className="text-xs text-neutral-400 leading-relaxed">
                            {project.solution}
                          </p>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="mb-8">
                        <h4 className="text-xs font-bold text-neutral-300 uppercase tracking-wider mb-3">
                          Key Features Developed:
                        </h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-neutral-400">
                          {project.features.map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-center gap-2">
                              <span className="w-1 h-1 rounded-full bg-accent-pink" />
                              {feat}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Tech & Buttons */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-white/5">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-1 text-[10px] sm:text-xs font-semibold text-neutral-400 bg-white/5 border border-white/10 rounded"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Action Links */}
                      <div className="flex items-center gap-3">
                        {project.githubUrl && (
                          <Button
                            href={project.githubUrl}
                            variant="secondary"
                            size="sm"
                            className="w-full sm:w-auto text-[11px]"
                          >
                            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                            Source
                          </Button>
                        )}
                        {project.liveUrl && (
                          <Button

                            variant="primary"
                            size="sm"
                            className="w-full sm:w-auto text-[11px]"

                          >
                            <a
                              target="_blank"
                              rel="noopener noreferrer"
                              href={project.liveUrl}
                              className="flex items-center gap-1"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              Live Demo
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};
export default Projects;
