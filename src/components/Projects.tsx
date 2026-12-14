"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, ArrowUpRight } from "lucide-react";
import { portfolioData, Project } from "@/data/portfolio";

const categories = ["All", "Web App", "Landing Page", "UI/UX"] as const;

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 sm:py-28 border-t border-[#F5F2ED]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B0D1A]">
              Selected Work
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#F5F2ED]">
              Projects That Deliver Results
            </h2>
          </motion.div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#8B0D1A] text-[#F5F2ED]"
                      : "bg-[#F5F2ED]/5 text-[#F5F2ED]/70 hover:text-[#F5F2ED] hover:bg-[#F5F2ED]/10"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <motion.div layout className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedProject(project)}
                className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl border border-[#F5F2ED]/10 bg-[#F5F2ED]/[0.02] hover:border-[#8B0D1A]/70 transition-all duration-300 cursor-pointer"
              >
                <div>
                  {/* Visual Browser Mockup Preview */}
                  <div className="mb-5 rounded-xl border border-[#F5F2ED]/10 bg-[#0B0B0B] overflow-hidden">
                    <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#F5F2ED]/10 bg-[#F5F2ED]/[0.03]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#8B0D1A]" />
                        <span className="w-2 h-2 rounded-full bg-[#F5F2ED]/20" />
                        <span className="w-2 h-2 rounded-full bg-[#F5F2ED]/20" />
                      </div>
                      <span className="text-[10px] font-mono text-[#F5F2ED]/40">
                        {project.id}.app
                      </span>
                    </div>
                    <div className="p-4 h-28 flex flex-col justify-between bg-gradient-to-br from-[#8B0D1A]/15 via-[#0B0B0B] to-[#0B0B0B] group-hover:from-[#8B0D1A]/25 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="h-2.5 w-20 rounded-full bg-[#F5F2ED]/20" />
                        <div className="h-5 w-14 rounded-full bg-[#8B0D1A]/40 border border-[#8B0D1A]/60" />
                      </div>
                      <div className="space-y-1.5">
                        <div className="h-3 w-3/4 rounded-full bg-[#F5F2ED]/15" />
                        <div className="h-2 w-1/2 rounded-full bg-[#F5F2ED]/10" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#8B0D1A]">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F2ED]/55 group-hover:text-[#F5F2ED] transition-colors">
                      Case Study
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F5F2ED] group-hover:text-[#8B0D1A] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[#F5F2ED]/70 leading-relaxed">
                    {project.description}
                  </p>

                  <p className="mt-4 text-xs sm:text-sm text-[#F5F2ED]/90 bg-[#8B0D1A]/15 border border-[#8B0D1A]/30 rounded-lg px-3.5 py-2.5">
                    <strong className="text-[#F5F2ED]">Impact:</strong> {project.impact}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#F5F2ED]/10 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-[#0B0B0B] border border-[#F5F2ED]/10 text-[#F5F2ED]/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] bg-[#0B0B0B]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-[#F5F2ED]/15 bg-[#0B0B0B] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#8B0D1A]">
                    {selectedProject.category}
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-[#F5F2ED]">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="p-2 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/70 hover:text-[#F5F2ED] hover:border-[#8B0D1A] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="mt-5 text-sm sm:text-base text-[#F5F2ED]/80 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="mt-5 p-4 rounded-xl bg-[#8B0D1A]/15 border border-[#8B0D1A]/35">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#8B0D1A]">
                  Key Outcome
                </div>
                <p className="mt-1 text-sm text-[#F5F2ED]">{selectedProject.impact}</p>
              </div>

              <div className="mt-6">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#F5F2ED]/50 mb-2.5">
                  Technologies Used
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-[#F5F2ED]/5 border border-[#F5F2ED]/15 text-[#F5F2ED]/85"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#F5F2ED]/10 flex flex-wrap gap-3">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8B0D1A] hover:bg-[#A61120] text-[#F5F2ED] text-sm font-semibold transition-colors"
                >
                  Live Demo
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#F5F2ED]/20 hover:border-[#8B0D1A] text-[#F5F2ED] text-sm font-semibold transition-colors"
                >
                  View Source
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
