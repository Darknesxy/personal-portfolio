<div align="center">

<!-- Animated Typing Header -->
<img src="https://readme-typing-svg.demolab.com?font=Space+Grotesk&weight=700&size=32&pause=1000&color=F5F2ED&background=0B0B0B00&center=true&vCenter=true&width=700&lines=Personal+Portfolio+Website;Built+with+Next.js+16+%26+Framer+Motion;Obsidian+Black+%E2%80%A2+Crimson+Red+%E2%80%A2+Off-White" alt="Typing SVG" />

<p align="center">
  A modern, mobile-first personal portfolio crafted for freelancers &amp; teenlancers to showcase skills, projects, and convert visitors into internships or freelance clients.
</p>

<!-- Badges -->
<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-0B0B0B?style=for-the-badge&logo=nextdotjs&logoColor=F5F2ED" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-0B0B0B?style=for-the-badge&logo=react&logoColor=8B0D1A" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-0B0B0B?style=for-the-badge&logo=typescript&logoColor=F5F2ED" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-0B0B0B?style=for-the-badge&logo=tailwindcss&logoColor=8B0D1A" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-Animated-8B0D1A?style=for-the-badge&logo=framer&logoColor=F5F2ED" alt="Framer Motion" />
</p>

</div>

---

## 🎨 Color Palette

| Color | Hex | Usage |
| :--- | :--- | :--- |
| **Obsidian Black** | `#0B0B0B` | Primary background & dark surfaces |
| **Crimson Red** | `#8B0D1A` | Accents, CTAs, hover states, & highlights |
| **Warm Off-White** | `#F5F2ED` | Primary text & high-contrast elements |

---

## ✨ Features

- **Smooth 60fps Animations:** Powered by Framer Motion (`ScrollProgress`, floating hero showcase, `TechMarquee`, and `whileInView` reveals).
- **Interactive Project Filtering:** Filter projects by category (`All`, `Web App`, `Landing Page`, `UI/UX`) with smooth layout transitions.
- **Mobile-First & Responsive:** Clean hamburger drawer, responsive grids, and touch-friendly buttons across phone, tablet, and desktop.
- **Spotlight Cursor:** Subtle radial crimson glow following the cursor on desktop.
- **Easy Customization:** Edit a single file (`src/data/portfolio.ts`) to update your name, bio, skills, projects, and links.

---

## 🚀 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/Darknesxy/personal-portfolio.git

# 2. Navigate into the folder
cd personal-portfolio

# 3. Install dependencies
npm install

# 4. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see it live.

---

## 📁 Project Structure

```text
src/
├── app/
│   ├── globals.css        # 3-color theme & custom scrollbar
│   ├── layout.tsx         # Google Fonts (Space Grotesk & Plus Jakarta Sans)
│   └── page.tsx           # Main portfolio page
├── components/
│   ├── Navbar.tsx         # Sticky navbar + mobile drawer
│   ├── ScrollProgress.tsx # Top crimson scroll progress bar
│   ├── SpotlightCursor.tsx# Desktop radial cursor glow
│   ├── Hero.tsx           # Hero section + floating showcase card
│   ├── TechMarquee.tsx    # Infinite scrolling tech strip
│   ├── About.tsx          # Bio & key stats
│   ├── Skills.tsx         # Categorized tech stack
│   ├── Projects.tsx       # Filterable project cards
│   ├── Services.tsx       # Freelance & internship services
│   ├── Testimonials.tsx   # Client feedback cards
│   ├── Contact.tsx        # Interactive contact form & socials
│   └── Footer.tsx         # Clean footer with back-to-top
└── data/
    └── portfolio.ts       # Centralized portfolio content
```
