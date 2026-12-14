"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Code2, Zap, ShieldCheck } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section className="relative min-h-[90vh] flex items-center pt-28 pb-16 sm:pb-20 overflow-hidden">
      {/* Subtle Crimson Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[420px] h-[420px] rounded-full bg-[#8B0D1A]/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-32 w-[320px] h-[320px] rounded-full bg-[#8B0D1A]/10 blur-[120px]"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#F5F2ED]/15 bg-[#F5F2ED]/5 mb-7"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8B0D1A] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#8B0D1A]" />
            </span>
            <span className="text-xs sm:text-sm font-medium text-[#F5F2ED]/90">
              {personal.availability}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-[#F5F2ED]"
          >
            Hi, I&apos;m {personal.name}.{" "}
            <span className="text-[#8B0D1A] block mt-1">
              Building Digital Experiences
            </span>{" "}
            That Convert.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-[#F5F2ED]/70 max-w-xl leading-relaxed"
          >
            {personal.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#8B0D1A] hover:bg-[#A61120] text-[#F5F2ED] font-semibold text-sm sm:text-base transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              View My Work
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#F5F2ED]/20 hover:border-[#8B0D1A] hover:bg-[#8B0D1A]/10 text-[#F5F2ED] font-semibold text-sm sm:text-base transition-all duration-200"
            >
              <Sparkles className="w-4 h-4 text-[#8B0D1A]" />
              Let&apos;s Talk
            </a>
          </motion.div>
        </div>

        {/* Right Floating Showcase Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="lg:col-span-5"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="p-6 sm:p-7 rounded-2xl border border-[#F5F2ED]/15 bg-[#F5F2ED]/[0.03] backdrop-blur-md shadow-2xl"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#F5F2ED]/10">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#8B0D1A]" />
                <span className="w-3 h-3 rounded-full bg-[#F5F2ED]/25" />
                <span className="w-3 h-3 rounded-full bg-[#F5F2ED]/25" />
              </div>
              <span className="text-xs font-mono text-[#F5F2ED]/50">portfolio.tsx</span>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#8B0D1A]/15 text-[#8B0D1A] shrink-0">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] font-semibold text-[#F5F2ED]">
                    Clean React &amp; Next.js
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5F2ED]/65 mt-0.5">
                    Modular TypeScript architecture built for speed.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#8B0D1A]/15 text-[#8B0D1A] shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] font-semibold text-[#F5F2ED]">
                    Mobile-First Animations
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5F2ED]/65 mt-0.5">
                    60fps Framer Motion transitions on every screen.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#8B0D1A]/15 text-[#8B0D1A] shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] font-semibold text-[#F5F2ED]">
                    Conversion Ready
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5F2ED]/65 mt-0.5">
                    Designed to win internships &amp; freelance clients.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
