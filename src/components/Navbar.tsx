import { useState, useEffect, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Terminal, Cpu, Menu, X } from "lucide-react";

interface NavbarProps {
  onApplyClick: () => void;
}

export default function Navbar({ onApplyClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Domains", href: "#domains" },
    { name: "Stats", href: "#stats" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active section detection
      const scrollPos = window.scrollY + 200;
      for (const link of navLinks) {
        const id = link.href.substring(1);
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });
      setActiveSection(targetId);
    }
  };

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/80 backdrop-blur-xl border-b border-[#00F0FF]/20 shadow-[0_10px_30px_rgba(0,240,255,0.05)] py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, "#home")}
          className="flex items-center gap-3 group"
          id="nav-logo"
        >
          <div className="relative">
            <Cpu className="w-8 h-8 text-[#00F0FF] animate-pulse drop-shadow-[0_0_8px_rgba(0,240,255,0.6)]" />
            <div className="absolute inset-0 bg-[#00F0FF] rounded-full blur-md opacity-25 group-hover:opacity-60 transition-opacity duration-300"></div>
          </div>
          <span className="font-orbitron text-xl md:text-2xl font-bold tracking-wider text-white select-none">
            TECH<span className="text-[#00F0FF] neon-text-cyan">FEST</span>
            <span className="text-xs font-mono align-super text-[#FF6B35] ml-1">30.0</span>
          </span>
        </a>

        {/* Desktop Nav Items */}
        <div className="hidden lg:flex items-center gap-8" id="nav-links-desktop">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`font-orbitron font-medium tracking-wide text-sm relative py-2 transition-colors duration-300 ${
                activeSection === link.href.substring(1)
                  ? "text-[#00F0FF] neon-text-cyan font-semibold"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {link.name}
              {activeSection === link.href.substring(1) && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center gap-4" id="nav-actions">
          <button
            onClick={onApplyClick}
            id="nav-apply-btn"
            className="relative overflow-hidden px-5 py-2 rounded-md font-orbitron text-sm font-semibold text-white tracking-widest border border-[#00F0FF]/50 bg-transparent hover:bg-[#00F0FF]/10 transition-all duration-300 group shadow-[0_0_15px_rgba(0,240,255,0.15)] hover:shadow-[0_0_25px_rgba(0,240,255,0.4)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#00F0FF] group-hover:rotate-12 transition-transform" />
              UPLOAD NODE
            </span>
            <div className="absolute inset-0 w-0 bg-gradient-to-r from-[#00F0FF]/20 to-[#8B5CF6]/20 transition-all duration-500 ease-out group-hover:w-full"></div>
          </button>
        </div>

        {/* Hamburger */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            id="nav-hamburger"
            className="p-2 text-gray-400 hover:text-[#00F0FF] transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="nav-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-slate-950/95 backdrop-blur-2xl border-b border-[#00F0FF]/20 absolute top-full left-0 w-full overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`font-orbitron font-medium tracking-wider text-base py-2 transition-colors border-l-2 pl-4 ${
                    activeSection === link.href.substring(1)
                      ? "text-[#00F0FF] border-[#00F0FF] bg-[#00F0FF]/5"
                      : "text-gray-400 border-transparent hover:text-white"
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-gray-800 flex flex-col gap-4">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onApplyClick();
                  }}
                  id="nav-mobile-apply-btn"
                  className="w-full py-3 rounded-md font-orbitron font-bold text-center tracking-widest text-white border border-[#FF6B35]/50 hover:border-[#FF6B35] bg-[#FF6B35]/10 hover:bg-[#FF6B35]/20 shadow-[0_0_15px_rgba(255,107,53,0.15)] transition-all duration-300"
                >
                  UPLOAD NODE
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
