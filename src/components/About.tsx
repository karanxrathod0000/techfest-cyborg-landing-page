import { motion } from "motion/react";
import { User, Cpu, Award, ArrowRight, Layers, ShieldCheck, Database } from "lucide-react";
import { StepItem } from "../types";

export default function About() {
  const steps: StepItem[] = [
    {
      number: "01",
      phase: "HUMAN",
      title: "The Base Subject",
      description: "You start your journey as an eager college student wanting to make a difference.",
      details: ["Academic representative", "Enthusiastic explorer", "Local catalyst"],
    },
    {
      number: "02",
      phase: "AUGMENTED",
      title: "Neural Implantation",
      description: "We equip you with critical leadership modules, communication skill implants, and event management toolsets.",
      details: ["Upgraded network access", "Direct mentorship implants", "Exclusive training loops"],
    },
    {
      number: "03",
      phase: "CYBORG",
      title: "Apex Core Leader",
      description: "You emerge as a fully functional Cyborg Ambassador, coordinating massive nodes and commanding Techfest's outreach.",
      details: ["Regional command center", "Exclusive Techfest passes", "Elite certification protocol"],
    },
  ];

  const getIcon = (num: string) => {
    switch (num) {
      case "01":
        return <User className="w-8 h-8 text-[#FF6B35]" />;
      case "02":
        return <Cpu className="w-8 h-8 text-[#8B5CF6]" />;
      case "03":
        return <Award className="w-8 h-8 text-[#00F0FF]" />;
      default:
        return <User className="w-8 h-8" />;
    }
  };

  const getBorderClass = (num: string) => {
    switch (num) {
      case "01":
        return "neon-border-orange hover:shadow-[0_0_25px_rgba(255,107,53,0.3)]";
      case "02":
        return "neon-border-purple hover:shadow-[0_0_25px_rgba(139,92,246,0.3)]";
      case "03":
        return "neon-border-cyan hover:shadow-[0_0_25px_rgba(0,240,255,0.3)] animate-[pulseGlow_4s_infinite]";
      default:
        return "neon-border-cyan";
    }
  };

  const getGlowText = (num: string) => {
    switch (num) {
      case "01":
        return "text-[#FF6B35] neon-text-orange";
      case "02":
        return "text-[#8B5CF6] neon-text-purple";
      case "03":
        return "text-[#00F0FF] neon-text-cyan";
      default:
        return "text-[#00F0FF]";
    }
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#07070B] scanline">
      {/* Absolute Decorative Grid Elements */}
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="font-mono text-xs text-[#00F0FF] tracking-[0.4em] uppercase">SYSTEM PROTOCOL // EVOLUTION</p>
          <h2 className="font-orbitron text-3xl md:text-5xl font-black text-white uppercase tracking-tight">
            The Cyborg Journey
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-[#00F0FF] via-[#8B5CF6] to-[#FF6B35] mx-auto mt-2"></div>
          <p className="text-gray-400 font-sans text-sm sm:text-base mt-4">
            Transformation isn't just about code—it's about upgrading your capabilities. Follow the sequence to unlock your full cybernetic leadership potential.
          </p>
        </div>

        {/* 3-Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Connecting vector line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-[#FF6B35]/30 via-[#8B5CF6]/30 to-[#00F0FF]/30 -translate-y-12 z-0"></div>

          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className={`relative z-10 rounded-2xl bg-slate-950/80 backdrop-blur-xl p-8 flex flex-col justify-between h-full group ${getBorderClass(
                step.number
              )}`}
            >
              <div>
                {/* Header inside Card */}
                <div className="flex justify-between items-start mb-6">
                  {/* Step Icon Shield */}
                  <div className="p-4 rounded-xl bg-slate-900 border border-gray-800 flex items-center justify-center group-hover:border-gray-700 transition-colors">
                    {getIcon(step.number)}
                  </div>
                  {/* Phase Sequence */}
                  <div className="text-right">
                    <span className="font-mono text-xs text-gray-500 block">PHASE</span>
                    <span className={`font-orbitron text-sm font-bold tracking-widest ${getGlowText(step.number)}`}>
                      {step.phase}
                    </span>
                  </div>
                </div>

                {/* Title & Description */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-3xl font-extrabold text-gray-700 select-none">{step.number}</span>
                    <h3 className="font-orbitron text-lg font-bold text-white tracking-wide group-hover:text-white transition-colors">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>

              {/* Upgraded Specs list */}
              <div className="mt-8 pt-6 border-t border-gray-900/60 space-y-3">
                <p className="font-mono text-[10px] text-gray-500 tracking-wider">UPGRADE SCHEMATICS // </p>
                <ul className="space-y-2">
                  {step.details.map((detail, index) => (
                    <li key={index} className="flex items-center gap-2 text-xs text-gray-300">
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        step.number === "01" ? "bg-[#FF6B35]" : step.number === "02" ? "bg-[#8B5CF6]" : "bg-[#00F0FF]"
                      }`} />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Step indicator arrow */}
              {idx < 2 && (
                <div className="md:hidden flex justify-center py-4 text-gray-600">
                  <ArrowRight className="w-6 h-6 rotate-90" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Informational tech box */}
        <div className="mt-16 bg-[#121225]/40 border border-[#00F0FF]/10 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <ShieldCheck className="w-8 h-8 text-[#00F0FF] flex-shrink-0 animate-pulse" />
            <div className="text-left">
              <h4 className="font-orbitron text-sm font-bold text-white tracking-wide">SECURE CADRE VALIDATION</h4>
              <p className="text-xs text-gray-400 max-w-xl">
                Every cyborg node undergoes verification using Techfest security hashes. Your certificate is cryptographically signed and stored on our database arrays.
              </p>
            </div>
          </div>
          <div className="font-mono text-xs text-gray-500 text-right flex items-center gap-2 bg-slate-950/80 px-4 py-2 rounded border border-gray-800">
            <Database className="w-4 h-4 text-[#FF6B35]" />
            <span>SECURE_BLOCK: #30_TFIITB</span>
          </div>
        </div>

      </div>
    </section>
  );
}
