# Techfest IIT Bombay — Cyborg Landing Page (30th Edition)

[![License: MIT](https://img.shields.io/badge/License-MIT-00F0FF.svg)](https://opensource.org/licenses/MIT)
[![System Status](https://img.shields.io/badge/System_Link-Stable_//_Online-FF6B35.svg)]()
[![Techfest Version](https://img.shields.io/badge/Techfest_Core-30.0_Augmented-8B5CF6.svg)]()

A responsive, visually stunning landing page with a **Cyborg / Cyberpunk Theme** built for **Techfest IIT Bombay — 30th Edition**. This web application coordinates registrations for the College Ambassador program under the core ethos *"The Future is Augmented"*.

---

## 🌌 Aesthetics & Theme

Inspired by *cybernetic enhancements*, *neural interfaces*, and *holographic display HUDs*, this application utilizes high-fidelity visual elements to immerse tech-enthusiasts and students:
- **Primary Color**: Neon Cyan (`#00F0FF`) — representing active system links & data nodes.
- **Secondary Color**: Neon Orange (`#FF6B35`) — representing biological-technological neural interfaces.
- **Accent Color**: Electric Purple (`#8B5CF6`) — representing the deep synthetic core grid.
- **Background Grid**: Dark slate matrix (`#0A0A0F` to `#121225`) combined with scanlines and glow animations.

---

## 🛠️ Tech Stack & Key Libraries

- **Framework**: React 19 (TypeScript)
- **Bundler & Dev Server**: Vite 6
- **Styling**: Tailwind CSS v4 (with custom `@theme` variables for neon glow accents, glass-morphism, and scanline overlay vectors)
- **Animations**: `motion` (for elegant smooth-scrolls, modal entrances, and custom transitions)
- **Icons**: `lucide-react` (clean, responsive developer icons)

---

## ⚡ Interactive Interfaces

1. **Cybernetic Particle Canvas Background**: Animated grid network connecting glowing floating nodes in real-time, simulating a moving neural computer matrix.
2. **Dynamic Typing Effect**: Typing simulation for subtitle alerts in the hero section.
3. **Symmetrical Impact Counter Matrix**: Numbers increment dynamically upon scrolling to the stats block.
4. **Interactive Node Ambassador Ticket Modal**: A fully functional mock registration terminal. Submitting student details shows active progress bar logs and issues a custom, screenshot-ready **Ambassador Node Access Ticket** with a unique sector code.
5. **Glass-morphism Top Navigation Bar**: Smooth, auto-highlighting navigation links with active-state indicators.

---

## 📁 System Architecture (Directory Layout)

```bash
├── LICENSE                       # MIT Licensing parameters
├── SECURITY.md                   # Vulnerability reporting framework
├── README.md                     # Central system documentation
├── index.html                    # SPA Main window frame
├── metadata.json                 # Project descriptor metadata
├── package.json                  # System node configurations & packages
├── vite.config.ts                # Bundler configurations (HMR adapted)
├── tsconfig.json                 # Type safety parameters
└── src
    ├── App.tsx                   # Central React container shell
    ├── main.tsx                  # Web entry indexer
    ├── index.css                 # Global CSS (custom Tailwind grid / scanlines)
    ├── types.ts                  # Standardized interface blueprints
    └── components
        ├── ParticleBackground.tsx # Interactive background particle network canvas
        ├── Navbar.tsx            # Header layout with mobile adapter
        ├── Hero.tsx              # Display headlines, CTA links, and Cyborg SVG face HUD
        ├── About.tsx             # Step-by-step "Human to Cyborg" evolution roadmap
        ├── Domains.tsx           # Interactive 6 domain modules with specific micro-details
        ├── Stats.tsx             # Animated scroll-triggered numerical matrix counter
        ├── Testimonials.tsx      # Past ambassadors' feedback and glowing cards
        ├── CTA.tsx               # Final immersive prompt panel with glowing buttons
        ├── Footer.tsx            # Footer navigation matrix & social link networks
        └── ApplicationModal.tsx  # Dynamic registration terminal & custom ticket generator
```

---

## 🚀 Uplinking the Local Server

Execute these operations in your development terminal to run the server:

### Prerequisites
Make sure you have Node.js (v18+) and npm installed.

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Local Dev Node
```bash
npm run dev
```
The server will boot up and bind to `http://localhost:3000`. Open this address in your web browser to test the interactive layout.

### 3. Build & Compile for Production
```bash
npm run build
```
This compiles the SPA and outputs fully optimized static production files inside the `dist/` directory.

---

## 📄 Licensing & Security

- **License**: Released under the **MIT License**. For complete guidelines, see the [LICENSE](./LICENSE) file.
- **Security Policies**: To report a vulnerability or read triage timelines, check out [SECURITY.md](./SECURITY.md).
