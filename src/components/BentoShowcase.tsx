"use client";

import { motion } from "framer-motion";
import { Gauge, Globe, Terminal, Layers } from "lucide-react";

export default function BentoShowcase() {
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Large Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="md:col-span-7 p-7 sm:p-9 rounded-3xl border border-[#F5F2ED]/12 bg-[#0B0B0B]/90 backdrop-blur-sm hover:border-[#8B0D1A]/70 transition-all duration-300 flex flex-col justify-between min-h-[240px]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#8B0D1A]">
                <Terminal className="w-4 h-4" />
                Engineering Craft
              </span>
              <span className="text-xs text-[#F5F2ED]/40 font-mono">01</span>
            </div>
            <div className="mt-6">
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-[#F5F2ED] leading-tight">
                Pixel-perfect UI meets production-grade TypeScript.
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#F5F2ED]/65 max-w-lg">
                Every component is architected for zero-lag interactions, clean accessibility, and effortless scalability.
              </p>
            </div>
          </motion.div>

          {/* Right Metric Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="md:col-span-5 p-7 sm:p-9 rounded-3xl border border-[#8B0D1A]/40 bg-gradient-to-br from-[#8B0D1A]/20 via-[#0B0B0B] to-[#0B0B0B] flex flex-col justify-between min-h-[240px]"
          >
            <div className="flex items-center justify-between">
              <Gauge className="w-6 h-6 text-[#8B0D1A]" />
              <span className="text-xs font-mono text-[#F5F2ED]/50">LIGHTHOUSE</span>
            </div>
            <div className="mt-6">
              <div className="font-[family-name:var(--font-space-grotesk)] text-5xl sm:text-6xl font-bold text-[#F5F2ED]">
                99<span className="text-[#8B0D1A]">%</span>
              </div>
              <p className="mt-2 text-sm text-[#F5F2ED]/70">
                Average Performance, SEO &amp; Best Practices score across shipped builds.
              </p>
            </div>
          </motion.div>

          {/* Bottom Left Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="md:col-span-5 p-7 rounded-3xl border border-[#F5F2ED]/12 bg-[#0B0B0B]/90 hover:border-[#8B0D1A]/60 transition-colors flex items-center gap-5"
          >
            <div className="p-3.5 rounded-2xl bg-[#8B0D1A]/15 text-[#8B0D1A] shrink-0">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F5F2ED]">
                Remote Worldwide
              </h4>
              <p className="text-xs sm:text-sm text-[#F5F2ED]/65 mt-0.5">
                Async-friendly workflow with daily progress updates.
              </p>
            </div>
          </motion.div>

          {/* Bottom Right Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="md:col-span-7 p-7 rounded-3xl border border-[#F5F2ED]/12 bg-[#0B0B0B]/90 hover:border-[#8B0D1A]/60 transition-colors flex items-center gap-5"
          >
            <div className="p-3.5 rounded-2xl bg-[#8B0D1A]/15 text-[#8B0D1A] shrink-0">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F5F2ED]">
                End-to-End Delivery
              </h4>
              <p className="text-xs sm:text-sm text-[#F5F2ED]/65 mt-0.5">
                From Figma wireframes and Framer Motion micro-interactions to Vercel deployment.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
