import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ChevronDown, ShieldAlert, Zap, Cpu, Code2 } from "lucide-react";

interface HeroProps {
  onApplyClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onApplyClick, onExploreClick }: HeroProps) {
  const [typedText, setTypedText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const phrases = [
    "The Future is Augmented.",
    "Join the 30th Cyber-Revolution.",
    "Connect Your Neural Interface.",
    "Unleash Your Cybernetic Potential."
  ];

  const typingSpeed = 100;
  const deletingSpeed = 50;
  const delayBetweenPhrases = 2000;

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentPhrase.substring(0, typedText.length - 1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentPhrase.substring(0, typedText.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && typedText === currentPhrase) {
      timer = setTimeout(() => setIsDeleting(true), delayBetweenPhrases);
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, phraseIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16 px-6 cyber-grid"
    >
      {/* Background glow highlights */}
      <div className="absolute top-1/4 left-1/4 w-[250px] md:w-[450px] h-[250px] md:h-[450px] rounded-full bg-[#00F0FF] opacity-[0.08] blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[250px] md:w-[450px] h-[250px] md:h-[450px] rounded-full bg-[#FF6B35] opacity-[0.06] blur-[100px] pointer-events-none"></div>

      {/* Hero Container */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Copy */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6 md:space-y-8" id="hero-left">
          
          {/* Tag / Live Status Indicator */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00F0FF]/30 bg-slate-950/60 backdrop-blur-md text-[#00F0FF] text-xs font-mono tracking-widest uppercase select-none shadow-[0_0_15px_rgba(0,240,255,0.1)]"
            id="hero-badge"
          >
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00F0FF]"></span>
            </span>
            SYSTEM LINK ESTABLISHED // AMBASSADOR NODE 30.0
          </motion.div>

          {/* Main Title */}
          <div className="space-y-4">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="font-orbitron text-base md:text-lg font-bold tracking-[0.3em] text-[#FF6B35] uppercase"
              id="hero-edition"
            >
              Techfest IIT Bombay — 30th Edition
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="font-orbitron text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none text-white"
              id="hero-main-title"
            >
              Become a <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#8B5CF6] to-[#FF6B35] drop-shadow-[0_0_15px_rgba(0,240,255,0.4)]">Cyborg</span> <br />
              Ambassador
            </motion.h1>
          </div>

          {/* Typing Subtitle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="h-8 md:h-10 flex items-center"
            id="hero-typing-container"
          >
            <p className="font-mono text-base md:text-xl text-gray-300 tracking-wide">
              {typedText}
              <span className="inline-block w-[3px] h-5 ml-1 bg-[#00F0FF] animate-pulse"></span>
            </p>
          </motion.div>

          {/* Intro Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-gray-400 font-sans text-sm sm:text-base md:text-lg max-w-xl leading-relaxed"
            id="hero-intro"
          >
            Upgrade your neural network, guide your campus, and lead Asia's largest science and technology festival into the next cybernetic age. Your transformation begins now.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
            id="hero-cta-group"
          >
            {/* Primary CTA (Glow Apply Now) */}
            <button
              onClick={onApplyClick}
              id="hero-apply-btn"
              className="w-full sm:w-auto relative group overflow-hidden px-8 py-4 rounded-md font-orbitron font-bold text-white tracking-widest bg-gradient-to-r from-[#00F0FF] to-[#8B5CF6] hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.7)]"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <Zap className="w-5 h-5 text-white animate-bounce" />
                INITIATE APPLINK
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-[#FF6B35] to-[#8B5CF6] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></span>
            </button>

            {/* Secondary CTA (Explore Domains) */}
            <button
              onClick={onExploreClick}
              id="hero-explore-btn"
              className="w-full sm:w-auto group relative px-8 py-4 rounded-md font-orbitron font-bold text-gray-300 tracking-widest border border-gray-700 hover:border-[#FF6B35] hover:text-white bg-slate-950/40 hover:bg-[#FF6B35]/10 hover:scale-105 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <Code2 className="w-5 h-5 text-gray-400 group-hover:text-[#FF6B35] transition-colors" />
                EXPLORE IMPLANTS
              </span>
            </button>
          </motion.div>

          {/* Tech Spec Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="grid grid-cols-3 gap-6 pt-4 border-t border-gray-900/60 w-full"
            id="hero-specs"
          >
            <div>
              <p className="font-mono text-xs text-[#00F0FF]">COGNITIVE STATUS</p>
              <p className="font-orbitron text-lg font-bold text-white mt-1">AUGMENTED</p>
            </div>
            <div>
              <p className="font-mono text-xs text-[#FF6B35]">STABILITY CODE</p>
              <p className="font-orbitron text-lg font-bold text-white mt-1">99.98% OK</p>
            </div>
            <div>
              <p className="font-mono text-xs text-[#8B5CF6]">SYNC SPEED</p>
              <p className="font-orbitron text-lg font-bold text-white mt-1">1.2 TB/S</p>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Cybernetic Face & Grid Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="lg:col-span-5 relative flex items-center justify-center"
          id="hero-right"
        >
          {/* Cybernetic Hologram Ring */}
          <div className="absolute w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] rounded-full border border-dashed border-[#00F0FF]/20 animate-[spin_60s_linear_infinite] pointer-events-none"></div>
          <div className="absolute w-[240px] sm:w-[320px] h-[240px] sm:h-[320px] rounded-full border border-dashed border-[#FF6B35]/15 animate-[spin_30s_linear_infinite_reverse] pointer-events-none"></div>

          {/* Simulated Cyborg Face Visual using SVGs and CSS (visually incredible cyberpunk graphic) */}
          <div className="relative w-[280px] sm:w-[380px] h-[280px] sm:h-[380px] rounded-2xl border border-white/5 bg-[#0D0D17]/80 backdrop-blur-xl p-6 shadow-2xl flex flex-col justify-between overflow-hidden group scanline">
            
            {/* Top Corner Cyber-accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#00F0FF] rounded-tl-lg"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#FF6B35] rounded-tr-lg"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#FF6B35] rounded-bl-lg"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#00F0FF] rounded-br-lg"></div>

            {/* Glowing Grid inside card */}
            <div className="absolute inset-0 cyber-grid-dense opacity-40"></div>

            {/* Simulated Cyborg Face Holographic Drawing */}
            <div className="relative flex-1 flex items-center justify-center py-6">
              <svg
                viewBox="0 0 200 200"
                className="w-[180px] h-[180px] md:w-[240px] md:h-[240px] text-gray-500 drop-shadow-[0_0_15px_rgba(0,240,255,0.2)]"
              >
                {/* Circuit Track Lines */}
                <path d="M 20 20 L 50 50 L 50 150 L 20 180" fill="none" stroke="rgba(0, 240, 255, 0.15)" strokeWidth="1.5" />
                <path d="M 180 20 L 150 50 L 150 150 L 180 180" fill="none" stroke="rgba(255, 107, 53, 0.15)" strokeWidth="1.5" />

                {/* Cybernetic Skull / Face Contour */}
                <path
                  d="M 60,35 Q 100,20 140,35 Q 165,80 155,120 Q 145,160 130,175 Q 100,185 70,175 Q 55,160 45,120 Q 35,80 60,35 Z"
                  fill="none"
                  stroke="url(#headGradient)"
                  strokeWidth="2.5"
                  className="animate-pulse"
                />

                {/* Left Eye: Normal glowing */}
                <circle cx="75" cy="80" r="14" fill="none" stroke="#00F0FF" strokeWidth="1.5" />
                <circle cx="75" cy="80" r="6" fill="#00F0FF" className="animate-ping" />
                <circle cx="75" cy="80" r="4" fill="#00F0FF" />

                {/* Right Eye: Cyborg Cyber-optics */}
                <rect x="111" y="66" width="28" height="28" rx="4" fill="none" stroke="#FF6B35" strokeWidth="1.5" />
                <line x1="111" y1="80" x2="139" y2="80" stroke="#FF6B35" strokeWidth="1" />
                <line x1="125" y1="66" x2="125" y2="94" stroke="#FF6B35" strokeWidth="1" />
                <circle cx="125" cy="80" r="4" fill="#FF6B35" className="animate-pulse" />

                {/* Neural Connections (brain lines) */}
                <path d="M 100 22 L 100 55 M 100 55 L 80 65 M 100 55 L 120 65" fill="none" stroke="#8B5CF6" strokeWidth="1.5" />
                <circle cx="100" cy="22" r="3" fill="#8B5CF6" />
                <circle cx="80" cy="65" r="3" fill="#8B5CF6" />
                <circle cx="120" cy="65" r="3" fill="#8B5CF6" />

                {/* Robotic Mouth / Speaker Grill */}
                <path d="M 80 140 H 120 M 85 146 H 115 M 90 152 H 110" fill="none" stroke="#00F0FF" strokeWidth="2" />

                {/* Circuit Nodes */}
                <circle cx="50" cy="50" r="4" fill="#00F0FF" />
                <circle cx="150" cy="150" r="4" fill="#FF6B35" />

                {/* Gradients */}
                <defs>
                  <linearGradient id="headGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00F0FF" />
                    <stop offset="50%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#FF6B35" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* System Status Readout in overlay card */}
            <div className="bg-slate-950/90 border border-gray-800 rounded px-3 py-2 font-mono text-[10px] text-gray-400 space-y-1">
              <div className="flex justify-between text-[#00F0FF]">
                <span>CYBORG_UPLINK</span>
                <span>[ONLINE]</span>
              </div>
              <div className="flex justify-between">
                <span>MEM_SYNC_RATE</span>
                <span className="text-[#FF6B35]">974.2 GBPS</span>
              </div>
              <div className="truncate text-left text-[9px] text-gray-500">
                &gt; Loading cortex interface... ok.
              </div>
            </div>
          </div>

          {/* Tiny interactive floating badge */}
          <div className="absolute -bottom-6 -right-2 bg-slate-950/90 border border-[#FF6B35]/40 rounded-lg px-4 py-3 shadow-[0_4px_20px_rgba(255,107,53,0.15)] flex items-center gap-3 animate-bounce">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF6B35] animate-ping"></div>
            <div className="text-left">
              <p className="font-orbitron text-[10px] text-white font-bold tracking-wide">30TH ANNIVERSARY</p>
              <p className="font-mono text-[9px] text-gray-400">180K+ TOTAL TRAFFIC</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Down Arrow indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-70 hover:opacity-100 transition-opacity">
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#00F0FF]">SCROLL UPLINK</span>
        <ChevronDown className="w-5 h-5 text-[#00F0FF] animate-bounce" />
      </div>
    </section>
  );
}
