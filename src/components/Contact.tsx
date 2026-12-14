"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error("Failed to send message.");
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-[#F5F2ED]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B0D1A]">
              Get In Touch
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#F5F2ED]">
              Let&apos;s Build Something Great Together
            </h2>
            <p className="mt-4 text-[#F5F2ED]/70 text-base leading-relaxed">
              Have a freelance project, internship opportunity, or just want to say hi? Drop a message and I&apos;ll get back to you within 24 hours.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="inline-flex items-center gap-3 text-[#F5F2ED] hover:text-[#8B0D1A] transition-colors"
              >
                <span className="p-2.5 rounded-xl bg-[#8B0D1A]/15 border border-[#8B0D1A]/30 text-[#8B0D1A]">
                  <Mail className="w-5 h-5" />
                </span>
                <span className="font-medium">{portfolioData.personal.email}</span>
              </a>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={portfolioData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-3 rounded-xl border border-[#F5F2ED]/10 bg-[#F5F2ED]/[0.02] text-[#F5F2ED]/75 hover:text-[#F5F2ED] hover:border-[#8B0D1A] transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>
                <a
                  href={portfolioData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-3 rounded-xl border border-[#F5F2ED]/10 bg-[#F5F2ED]/[0.02] text-[#F5F2ED]/75 hover:text-[#F5F2ED] hover:border-[#8B0D1A] transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a
                  href={portfolioData.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="p-3 rounded-xl border border-[#F5F2ED]/10 bg-[#F5F2ED]/[0.02] text-[#F5F2ED]/75 hover:text-[#F5F2ED] hover:border-[#8B0D1A] transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 rounded-2xl border border-[#F5F2ED]/10 bg-[#F5F2ED]/[0.02]">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#8B0D1A]/20 text-[#8B0D1A] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F5F2ED]">
                    Message Sent!
                  </h3>
                  <p className="text-[#F5F2ED]/70 max-w-md mx-auto text-sm sm:text-base">
                    Thanks for reaching out. I&apos;ll review your message and reply shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-5 py-2.5 rounded-full border border-[#F5F2ED]/20 text-sm font-medium text-[#F5F2ED] hover:border-[#8B0D1A] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium uppercase tracking-wider text-[#F5F2ED]/70 mb-2">
                        Your Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Rahul Verma"
                        className="w-full px-4 py-3 rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/15 text-[#F5F2ED] placeholder:text-[#F5F2ED]/35 focus:outline-none focus:border-[#8B0D1A] transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium uppercase tracking-wider text-[#F5F2ED]/70 mb-2">
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="rahul@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/15 text-[#F5F2ED] placeholder:text-[#F5F2ED]/35 focus:outline-none focus:border-[#8B0D1A] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-medium uppercase tracking-wider text-[#F5F2ED]/70 mb-2">
                      Project / Opportunity Details
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project, timeline, or internship role..."
                      className="w-full px-4 py-3 rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/15 text-[#F5F2ED] placeholder:text-[#F5F2ED]/35 focus:outline-none focus:border-[#8B0D1A] transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-sm text-[#8B0D1A] font-medium">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#8B0D1A] hover:bg-[#A61120] disabled:opacity-60 text-[#F5F2ED] font-semibold text-sm sm:text-base transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    {loading ? "Sending..." : "Send Message"}
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
