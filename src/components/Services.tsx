"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 border-t border-[#F5F2ED]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B0D1A]">
            How I Can Help
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#F5F2ED]">
            Services for Startups &amp; Teams
          </h2>
          <p className="mt-3 text-[#F5F2ED]/70 text-base sm:text-lg">
            Whether you need a freelance developer for a launch or a fast-learning intern for your engineering team.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {portfolioData.services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="p-6 sm:p-7 rounded-2xl border border-[#F5F2ED]/10 bg-[#F5F2ED]/[0.02] hover:border-[#8B0D1A]/60 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#8B0D1A]/15 border border-[#8B0D1A]/30 flex items-center justify-center text-[#8B0D1A] font-[family-name:var(--font-space-grotesk)] font-bold">
                  0{idx + 1}
                </div>
                <h3 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F5F2ED]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-[#F5F2ED]/70 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <ul className="mt-6 pt-5 border-t border-[#F5F2ED]/10 space-y-2.5">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs sm:text-sm text-[#F5F2ED]/85"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#8B0D1A] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
