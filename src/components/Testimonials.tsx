"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Aarav delivered our landing page ahead of schedule. The attention to detail, mobile responsiveness, and animations immediately elevated our brand.",
    author: "Rohan Mehta",
    role: "Founder, Veloce Studio",
  },
  {
    quote:
      "Rare to see a young developer write such clean TypeScript and care this much about UX. He turned our rough wireframes into a fast, production-ready app.",
    author: "Priya Nair",
    role: "Product Lead, FinPulse",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-24 border-t border-[#F5F2ED]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B0D1A]">
            Client Feedback
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#F5F2ED]">
            Trusted by Founders &amp; Teams
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((item, idx) => (
            <motion.blockquote
              key={item.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="p-7 sm:p-8 rounded-2xl border border-[#F5F2ED]/10 bg-[#F5F2ED]/[0.02] hover:border-[#8B0D1A]/50 transition-colors flex flex-col justify-between"
            >
              <div>
                <Quote className="w-8 h-8 text-[#8B0D1A]/70 mb-4" />
                <p className="text-base sm:text-lg text-[#F5F2ED]/85 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-6 pt-5 border-t border-[#F5F2ED]/10">
                <div className="font-[family-name:var(--font-space-grotesk)] font-semibold text-[#F5F2ED]">
                  {item.author}
                </div>
                <div className="text-xs sm:text-sm text-[#F5F2ED]/60">{item.role}</div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
