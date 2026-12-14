"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 border-t border-[#F5F2ED]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B0D1A]">
            Tech Stack
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#F5F2ED]">
            Skills &amp; Tools I Build With
          </h2>
          <p className="mt-3 text-[#F5F2ED]/70 text-base sm:text-lg">
            Focused on modern, reliable technologies that keep websites fast, accessible, and easy to scale.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {portfolioData.skills.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="p-6 sm:p-7 rounded-2xl border border-[#F5F2ED]/10 bg-[#F5F2ED]/[0.02] hover:border-[#8B0D1A]/60 transition-all duration-300"
            >
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F2ED] flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#8B0D1A]" />
                {category.title}
              </h3>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[#0B0B0B] border border-[#F5F2ED]/15 text-[#F5F2ED]/85 hover:border-[#8B0D1A] hover:text-[#F5F2ED] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
