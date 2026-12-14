import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-[#F5F2ED]/10 py-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#F5F2ED]/60">
        <p>
          &copy; 2026 {portfolioData.personal.name}. Built with Next.js &amp; Tailwind CSS.
        </p>

        <a
          href="#"
          className="inline-flex items-center gap-1.5 text-[#F5F2ED]/75 hover:text-[#8B0D1A] transition-colors"
        >
          Back to top
          <ArrowUp className="w-4 h-4" />
        </a>
      </div>
    </footer>
  );
}
