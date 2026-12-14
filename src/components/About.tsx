"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function About() {
  const { personal } = portfolioData;

  return (
    <section id="about" className="py-20 sm:py-28 border-t border-[#F5F2ED]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Left Column */}
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B0D1A]">
              About Me
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#F5F2ED]">
              Turning ideas into fast, memorable web products.
            </h2>

            <div className="mt-6 space-y-4 text-[#F5F2ED]/75 text-base sm:text-lg leading-relaxed">
              {personal.about.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 inline-flex items-center gap-2 text-sm text-[#F5F2ED]/60">
              <MapPin className="w-4 h-4 text-[#8B0D1A]" />
              <span>{personal.location}</span>
            </div>
          </div>

          {/* Right Column: Stats */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {personal.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-6 rounded-2xl border border-[#F5F2ED]/10 bg-[#F5F2ED]/[0.03] hover:border-[#8B0D1A]/60 transition-colors"
              >
                <div className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#F5F2ED]">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-[#F5F2ED]/65">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
