import { MouseEvent } from "react";
import { Cpu, Instagram, Linkedin, Youtube, Twitter, Terminal, Mail, MapPin, Globe } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Domains", href: "#domains" },
    { name: "Stats", href: "#stats" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="relative bg-[#050508] border-t border-gray-900 py-16 overflow-hidden scanline">
      {/* Absolute grid decoration */}
      <div className="absolute inset-0 cyber-grid-dense opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Left Column: Brand & Logo */}
        <div className="md:col-span-5 space-y-6 text-left">
          <a href="#home" onClick={(e) => handleLinkClick(e, "#home")} className="flex items-center gap-3">
            <Cpu className="w-7 h-7 text-[#00F0FF] animate-pulse drop-shadow-[0_0_8px_rgba(0,240,255,0.6)]" />
            <span className="font-orbitron text-xl font-bold tracking-wider text-white">
              TECH<span className="text-[#00F0FF] neon-text-cyan">FEST</span>
              <span className="text-[10px] font-mono align-super text-[#FF6B35] ml-1">30.0</span>
            </span>
          </a>
          
          <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
            Techfest is Asia's largest Science and Technology Festival. The 30th edition brings forth the ultimate union of humanity and technology—The Future is Augmented.
          </p>

          {/* Social Icons with glows */}
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-slate-900 border border-gray-800 rounded-full text-gray-400 hover:text-[#00F0FF] hover:border-[#00F0FF]/40 hover:shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-all"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-slate-900 border border-gray-800 rounded-full text-gray-400 hover:text-[#00F0FF] hover:border-[#00F0FF]/40 hover:shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-slate-900 border border-gray-800 rounded-full text-gray-400 hover:text-[#FF6B35] hover:border-[#FF6B35]/40 hover:shadow-[0_0_10px_rgba(255,107,53,0.2)] transition-all"
              aria-label="YouTube"
            >
              <Youtube className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-slate-900 border border-gray-800 rounded-full text-gray-400 hover:text-[#00F0FF] hover:border-[#00F0FF]/40 hover:shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-all"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Middle Column: Quick Links */}
        <div className="md:col-span-3 text-left space-y-4">
          <h4 className="font-orbitron text-sm font-bold text-white tracking-widest uppercase border-l-2 border-[#00F0FF] pl-3">
            QUICK NODES
          </h4>
          <div className="flex flex-col gap-2">
            {quickLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-gray-400 hover:text-[#00F0FF] text-sm tracking-wide transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Right Column: Contact info */}
        <div className="md:col-span-4 text-left space-y-4">
          <h4 className="font-orbitron text-sm font-bold text-white tracking-widest uppercase border-l-2 border-[#FF6B35] pl-3">
            CENTRAL UPLINK
          </h4>
          <div className="space-y-3 text-sm text-gray-400">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#FF6B35] flex-shrink-0 mt-0.5" />
              <span>
                Techfest Office, Student Activity Centre (SAC), IIT Bombay, Powai, Mumbai - 400076, India
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#00F0FF] flex-shrink-0" />
              <a href="mailto:ambassador@techfest.org" className="hover:text-[#00F0FF] transition-colors">
                ambassador@techfest.org
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-[#8B5CF6] flex-shrink-0" />
              <a href="https://techfest.org" target="_blank" rel="noreferrer" className="hover:text-[#8B5CF6] transition-colors">
                www.techfest.org
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Divider */}
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-gray-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10 text-xs text-gray-500">
        <p className="font-mono">
          © 2026 Techfest IIT Bombay. All Rights Reserved.
        </p>
        <div className="font-mono flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded border border-gray-900">
          <Terminal className="w-3.5 h-3.5 text-[#00F0FF]" />
          <span>CYBER_SECURED_SYSTEM // 256_BIT</span>
        </div>
      </div>
    </footer>
  );
}
