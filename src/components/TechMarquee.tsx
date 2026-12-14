"use client";

import { motion } from "framer-motion";

const marqueeItems = [
  "Next.js 16",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Node.js",
  "UI/UX Design",
  "Responsive Web",
  "SEO & Speed",
];

export default function TechMarquee() {
  return (
    <div className="border-y border-[#F5F2ED]/10 bg-[#F5F2ED]/[0.02] py-4 overflow-hidden select-none">
      <motion.div
        className="flex w-max gap-8 sm:gap-12"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 24,
        }}
      >
        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div key={idx} className="flex items-center gap-8 sm:gap-12">
            <span className="font-[family-name:var(--font-space-grotesk)] text-sm sm:text-base font-medium tracking-wide text-[#F5F2ED]/75 whitespace-nowrap">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B0D1A]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
