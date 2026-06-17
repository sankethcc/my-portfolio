"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "../../data/portfolioData";
import { GlassCard } from "../ui/GlassCard";
import { Button } from "../ui/Button";
import { Mail, Phone, MapPin, Send, Copy, Check, Sparkles } from "lucide-react";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [copiedType, setCopiedType] = useState<"email" | "phone" | null>(null);

  const handleCopy = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      {/* Title */}
      <div className="flex flex-col mb-16">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-widest text-accent-cyan uppercase mb-2"
        >
          06. Connection
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
        >
          Initiate Conversation
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Recruiter Cheat Sheet / Info */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <GlassCard
            glowColor="rgba(6, 182, 212, 0.1)"
            className="p-8 sm:p-10 border border-white/5 bg-white/[0.01] flex flex-col justify-between flex-1"
          >
            <div>
              <span className="text-xs font-bold text-accent-cyan tracking-widest uppercase block mb-3">
                Direct Channels
              </span>
              <h3 className="text-2xl font-bold text-white mb-6">
                Recruiter Quick Links
              </h3>
              
              <div className="space-y-4">
                {/* Email Copy Card */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors group">
                  <div className="flex items-center gap-3.5">
                    <div className="p-2.5 bg-accent-indigo/10 border border-accent-indigo/20 text-accent-indigo rounded-xl">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-500 block">EMAIL ME</span>
                      <span className="text-sm font-semibold text-neutral-200 group-hover:text-white transition-colors">
                        {portfolioData.contact.email}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(portfolioData.contact.email, "email")}
                    className="p-2 hover:bg-white/5 rounded-lg text-neutral-400 hover:text-white transition-colors cursor-pointer"
                    title="Copy Email"
                  >
                    {copiedType === "email" ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Phone Copy Card */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors group">
                  <div className="flex items-center gap-3.5">
                    <div className="p-2.5 bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan rounded-xl">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-500 block">CALL / TEXT ME</span>
                      <span className="text-sm font-semibold text-neutral-200 group-hover:text-white transition-colors">
                        {portfolioData.contact.phone}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(portfolioData.contact.phone, "phone")}
                    className="p-2 hover:bg-white/5 rounded-lg text-neutral-400 hover:text-white transition-colors cursor-pointer"
                    title="Copy Phone"
                  >
                    {copiedType === "phone" ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Location Card */}
                <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                  <div className="p-2.5 bg-white/5 border border-white/10 text-neutral-300 rounded-xl">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 block">LOCATION</span>
                    <span className="text-sm font-semibold text-neutral-200">
                      {portfolioData.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Grid */}
            <div className="mt-12 pt-6 border-t border-white/5 flex gap-4">
              <a
                href={portfolioData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-semibold text-neutral-300 hover:text-white transition-all duration-300 cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                LinkedIn
              </a>
              <a
                href={portfolioData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-semibold text-neutral-300 hover:text-white transition-all duration-300 cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                GitHub
              </a>
            </div>
          </GlassCard>
        </div>

        {/* Message Form */}
        <div className="lg:col-span-7 flex">
          <GlassCard
            glowColor="rgba(217, 70, 239, 0.1)"
            className="p-8 sm:p-10 border border-white/5 bg-white/[0.01] flex-1 flex flex-col justify-between"
          >
            <form onSubmit={handleSubmit} className="space-y-6 flex flex-col justify-between h-full">
              <div className="space-y-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-accent-pink tracking-widest uppercase">
                    Connect Form
                  </span>
                  <span className="text-neutral-500 text-[10px] flex items-center gap-1 font-semibold">
                    <Sparkles className="w-3 h-3 text-accent-pink" />
                    <span>Responds &lt; 24h</span>
                  </span>
                </div>

                {/* Name Field */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-semibold text-neutral-300 block uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Sanket Gupta"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-accent-pink focus:ring-1 focus:ring-accent-pink/50 transition-all duration-300"
                  />
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-semibold text-neutral-300 block uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="recruiter@company.com"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-accent-pink focus:ring-1 focus:ring-accent-pink/50 transition-all duration-300"
                  />
                </div>

                {/* Message Field */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-semibold text-neutral-300 block uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="We'd love to chat about a Frontend Developer role at our company..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-accent-pink focus:ring-1 focus:ring-accent-pink/50 transition-all duration-300 resize-none"
                  />
                </div>
              </div>

              {/* Submit Trigger */}
              <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <AnimatePresence mode="wait">
                  {submitStatus === "success" && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-xs font-semibold text-emerald-400"
                    >
                      Message transmitted! Speak soon.
                    </motion.p>
                  )}
                  {submitStatus === "error" && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-xs font-semibold text-rose-400"
                    >
                      Transmission failed. Please copy email directly.
                    </motion.p>
                  )}
                </AnimatePresence>

                <Button
                  type="submit"
                  disabled={isSubmitting || !formData.name || !formData.email || !formData.message}
                  variant="gradient"
                  className="w-full sm:w-auto ml-auto cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      Sending Message...
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    </>
                  ) : (
                    <>
                      Transmit Message
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};
export default Contact;
