import { motion } from "motion/react";
import { Terminal, ShieldAlert, Cpu } from "lucide-react";

interface CTAProps {
  onApplyClick: () => void;
}

export default function CTA({ onApplyClick }: CTAProps) {
  return (
    <section className="py-24 relative overflow-hidden bg-[#0A0A0F] scanline border-t border-gray-950">
      {/* Dynamic Backgrid with orange & cyan ambient filters */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/3 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-[#FF6B35] opacity-[0.05] blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-1/3 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-[#00F0FF] opacity-[0.05] blur-[120px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Border Box Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl bg-slate-950/80 backdrop-blur-xl p-8 md:p-16 border border-[#00F0FF]/30 text-center space-y-8 shadow-[0_0_30px_rgba(0,240,255,0.1)] overflow-hidden"
          id="cta-box"
        >
          {/* Neon Corner Brackets */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-[#00F0FF]"></div>
          <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-[#FF6B35]"></div>
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-[#FF6B35]"></div>
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-[#00F0FF]"></div>

          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#FF6B35]/40 bg-[#FF6B35]/5 text-[#FF6B35] text-xs font-mono tracking-widest uppercase mb-2">
              <Cpu className="w-4 h-4 animate-spin text-[#FF6B35]" />
              FINAL SYSTEM READY // NODE 30_INITIALIZE
            </div>
            
            <h2 className="font-orbitron text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tight uppercase leading-none">
              Ready to <span className="text-[#00F0FF] neon-text-cyan">Upload</span>?
            </h2>
            
            <p className="font-sans text-base sm:text-xl text-gray-300 font-medium tracking-wide max-w-2xl mx-auto">
              Join the Cyborg Army. Become a College Ambassador.
            </p>
          </div>

          <p className="text-gray-400 text-sm max-w-lg mx-auto">
            Upgrade your status and sync with Asia's largest Science and Technology Festival. The registration link is live and waiting for your node credentials.
          </p>

          {/* Glowing CTA Button */}
          <div className="flex flex-col items-center gap-4 pt-4">
            <button
              onClick={onApplyClick}
              id="cta-apply-btn"
              className="relative group overflow-hidden px-12 py-5 rounded-md font-orbitron font-extrabold text-white tracking-widest bg-gradient-to-r from-[#00F0FF] via-[#8B5CF6] to-[#FF6B35] hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:shadow-[0_0_50px_rgba(255,107,53,0.7)]"
            >
              <span className="relative z-10 flex items-center justify-center gap-3 text-sm sm:text-base">
                <Terminal className="w-5 h-5 animate-pulse" />
                APPLY AS AMBASSADOR NOW
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-[#FF6B35] to-[#8B5CF6] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></span>
            </button>

            <span className="font-mono text-[9px] text-gray-500 tracking-wider">
              ESTIMATED INTEGRATION TIME: 3 MINUTES | REQUIRES COLLEGE ID NODE
            </span>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
