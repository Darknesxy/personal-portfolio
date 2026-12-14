"use client";

import { motion } from "framer-motion";
import { Briefcase, Award, Rocket } from "lucide-react";

const milestones = [
  {
    period: "2025 — Present",
    title: "Independent Freelance Developer",
    org: "Remote • Global Clients",
    description:
      "Designed and shipped 12+ high-converting landing pages and full-stack Next.js web apps for early-stage startups and creators.",
    icon: Briefcase,
  },
  {
    period: "2024 — 2025",
    title: "Frontend Engineering Intern",
    org: "FinPulse Labs",
    description:
      "Built responsive dashboard modules in React & TypeScript, cutting page load times by 38% and improving mobile Lighthouse scores to 98+.",
    icon: Rocket,
  },
  {
    period: "2023 — 2024",
    title: "Hackathon Winner & Open Source",
    org: "National Student Tech Fest",
    description:
      "Led UI/UX and frontend architecture for a 48-hour fintech prototype, winning 1st place among 80+ competing teams.",
    icon: Award,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 border-t border-[#F5F2ED]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B0D1A]">
            Track Record
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#F5F2ED]">
            Experience &amp; Milestones
          </h2>
        </motion.div>

        <div className="mt-12 relative border-l border-[#F5F2ED]/15 ml-3 sm:ml-4 space-y-10">
          {milestones.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative pl-8 sm:pl-10"
              >
                <span className="absolute -left-[17px] top-1 w-8 h-8 rounded-full bg-[#0B0B0B] border border-[#8B0D1A] flex items-center justify-center text-[#8B0D1A]">
                  <Icon className="w-4 h-4" />
                </span>

                <span className="text-xs font-mono uppercase tracking-wider text-[#8B0D1A]">
                  {item.period}
                </span>
                <h3 className="mt-1 font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl font-bold text-[#F5F2ED]">
                  {item.title}
                </h3>
                <div className="text-sm text-[#F5F2ED]/55 font-medium">{item.org}</div>
                <p className="mt-2.5 text-sm sm:text-base text-[#F5F2ED]/75 max-w-2xl leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
