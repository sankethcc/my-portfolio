"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Copy, Check, Download, Mail, ExternalLink } from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import { Button } from "../ui/Button";

export const Hero: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const orbVariants = {
    animate1: {
      x: [0, 40, -20, 0],
      y: [0, -60, 40, 0],
      scale: [1, 1.15, 0.9, 1],
      transition: { duration: 12, repeat: Infinity, ease: "easeInOut" as const },
    },
    animate2: {
      x: [0, -30, 30, 0],
      y: [0, 40, -50, 0],
      scale: [1, 0.9, 1.1, 1],
      transition: { duration: 15, repeat: Infinity, ease: "easeInOut" as const, delay: 1 },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-[95vh] flex flex-col justify-center items-center px-6 py-20 overflow-hidden bg-dot-matrix"
    >
      {/* Background radial overlay to fade dot matrix on edges */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background pointer-events-none z-0" />
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-background/60 to-background pointer-events-none z-0" />

      {/* Floating Ambient Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          variants={orbVariants}
          animate="animate1"
          className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-accent-indigo/10 blur-[80px] sm:blur-[120px]"
        />
        <motion.div
          variants={orbVariants}
          animate="animate2"
          className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] rounded-full bg-accent-cyan/10 blur-[80px] sm:blur-[125px]"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center px-4 sm:px-8 mt-10 lg:mt-0"
      >
        {/* Left column: Text content */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Status Badge */}
          <motion.div
            variants={childVariants}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/5 text-indigo-300 text-xs font-semibold tracking-wide uppercase mb-6 sm:mb-8"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            Open to Opportunities
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={childVariants}
            className="text-4xl sm:text-7xl font-extrabold tracking-tight mb-6"
          >
            <span className="block text-neutral-400 font-medium text-lg sm:text-2xl tracking-wider uppercase mb-2">
              Hi, my name is
            </span>
            <span className="block text-glow-gradient mb-1">
              {portfolioData.name}
            </span>
            <span className="block text-cyan-indigo-gradient text-3xl sm:text-6xl font-black mt-2 leading-tight">
              Crafting Premium Web Products
            </span>
          </motion.h1>

          {/* Tagline / Subtitle */}
          <motion.p
            variants={childVariants}
            className="text-base sm:text-xl text-neutral-400 max-w-2xl leading-relaxed mb-10 font-normal"
          >
            I am a <span className="text-white font-medium">Frontend Engineer</span> with 2+ years of experience building performant, secure, and gorgeous interfaces at fast-paced companies.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={childVariants}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto"
          >
            <Button
              href="#projects"
              variant="gradient"
              size="lg"
              className="w-full sm:w-auto"
            >
              View Projects
              <ArrowUpRight className="w-4 h-4" />
            </Button>

            <Button
              href="https://drive.google.com/drive/folders/1KvF-Sv"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              View Credentials
              <ExternalLink className="w-4 h-4 text-neutral-400" />
            </Button>

            <Button
              onClick={handleCopyEmail}
              variant="ghost"
              size="lg"
              className="w-full sm:w-auto text-neutral-300 hover:text-white"
            >
              {copied ? (
                <>
                  Copied Email!
                  <Check className="w-4 h-4 text-emerald-400" />
                </>
              ) : (
                <>
                  Copy Email
                  <Copy className="w-4 h-4" />
                </>
              )}
            </Button>
          </motion.div>
        </div>

        {/* Right column: Premium Developer Portrait */}
        <motion.div
          variants={childVariants}
          className="lg:col-span-5 flex justify-center items-center w-full"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[350px] lg:h-[350px] group">
            {/* Ambient background glow behind picture */}
            <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-accent-indigo via-blue-500 to-accent-cyan opacity-40 blur-xl group-hover:opacity-60 transition duration-1000 group-hover:duration-200" />
            
            {/* The portrait card frame */}
            <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/10 bg-neutral-900/40 backdrop-blur-md p-2 flex items-center justify-center">
              <Image
                src="/developer_portrait.png"
                alt="Sanket Kumar Gupta"
                width={350}
                height={350}
                className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
                priority
              />
              {/* Inner subtle shining overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Background grid texture overlay */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-[0.15] z-0" />
    </section>
  );
};
export default Hero;
