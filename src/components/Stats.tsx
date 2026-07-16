import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Users, School, Globe2, Eye } from "lucide-react";
import { StatItem } from "../types";

export default function Stats() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const statsConfig = [
    { target: 22000, suffix: "+", label: "College Ambassadors", icon: "Users", speed: 50 },
    { target: 25000, suffix: "+", label: "Indian Colleges", icon: "School", speed: 45 },
    { target: 500, suffix: "+", label: "International Universities", icon: "Globe2", speed: 30 },
    { target: 180000, suffix: "+", label: "Annual Footfall", icon: "Eye", speed: 60 },
  ];

  return (
    <section
      id="stats"
      ref={containerRef}
      className="py-24 relative bg-[#06060B] border-y border-gray-950 scanline"
    >
      {/* Absolute decorative gradient highlights */}
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[#8B5CF6] opacity-[0.05] blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="font-mono text-xs text-[#8B5CF6] tracking-[0.4em] uppercase">SYSTEM ANALYTICS // METRICS</p>
          <h2 className="font-orbitron text-3xl md:text-5xl font-black text-white uppercase tracking-tight">
            Techfest Impact Matrix
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-[#00F0FF] via-[#8B5CF6] to-[#FF6B35] mx-auto mt-2"></div>
        </div>

        {/* Counter Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsConfig.map((stat, idx) => (
            <CounterCard
              key={idx}
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
              iconName={stat.icon}
              speed={stat.speed}
              trigger={isInView}
              delay={idx * 0.1}
            />
          ))}
        </div>

        {/* Cyber telemetry readout footer */}
        <div className="mt-12 text-center">
          <p className="font-mono text-[10px] text-gray-500 tracking-widest uppercase">
            // TELEMETRY REFRESH RATE: 0.4MS | NETWORK INTEGRITY: ACTIVE | SYSTEM LINK: STABLE
          </p>
        </div>

      </div>
    </section>
  );
}

interface CounterCardProps {
  key?: number;
  target: number;
  suffix: string;
  label: string;
  iconName: string;
  speed: number;
  trigger: boolean;
  delay: number;
}

function CounterCard({ target, suffix, label, iconName, speed, trigger, delay }: CounterCardProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    let start = 0;
    const end = target;
    const duration = 2000; // 2 seconds total animation time
    const stepTime = Math.max(Math.floor(duration / speed), 15);
    
    // Calculate increment amount per step to finish in ~2 seconds
    const totalSteps = duration / stepTime;
    const increment = Math.ceil(end / totalSteps);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [trigger, target, speed]);

  const getIcon = () => {
    switch (iconName) {
      case "Users":
        return <Users className="w-6 h-6 text-[#00F0FF]" />;
      case "School":
        return <School className="w-6 h-6 text-[#FF6B35]" />;
      case "Globe2":
        return <Globe2 className="w-6 h-6 text-[#8B5CF6]" />;
      case "Eye":
        return <Eye className="w-6 h-6 text-[#00F0FF]" />;
      default:
        return <Users className="w-6 h-6 text-white" />;
    }
  };

  const getBorderColor = () => {
    switch (iconName) {
      case "Users":
        return "border-[#00F0FF]/20 hover:border-[#00F0FF] hover:shadow-[0_0_15px_rgba(0,240,255,0.2)]";
      case "School":
        return "border-[#FF6B35]/20 hover:border-[#FF6B35] hover:shadow-[0_0_15px_rgba(255,107,53,0.2)]";
      case "Globe2":
        return "border-[#8B5CF6]/20 hover:border-[#8B5CF6] hover:shadow-[0_0_15px_rgba(139,92,246,0.2)]";
      default:
        return "border-gray-800";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={trigger ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className={`relative bg-[#0A0A0F]/90 backdrop-blur-md rounded-xl p-6 border flex flex-col justify-between overflow-hidden group transition-all duration-300 ${getBorderColor()}`}
    >
      {/* Light Scan overlay inside card */}
      <div className="absolute inset-0 cyber-grid-dense opacity-20 group-hover:opacity-30 transition-opacity"></div>

      <div className="relative z-10 flex flex-col items-center text-center space-y-4 py-4">
        {/* Glowing Icon Frame */}
        <div className="p-4 rounded-xl bg-slate-950 border border-gray-800 shadow-[inset_0_0_10px_rgba(255,255,255,0.02)] group-hover:scale-110 transition-transform duration-300">
          {getIcon()}
        </div>

        {/* Counter Number */}
        <div className="space-y-1">
          <h3 className="font-orbitron text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {count.toLocaleString()}{suffix}
          </h3>
          <p className="font-sans text-sm text-gray-400 font-medium group-hover:text-white transition-colors">
            {label}
          </p>
        </div>
      </div>

      {/* Symmetrical Tech Accents */}
      <div className="absolute top-0 left-0 w-2 h-2 bg-gray-800 group-hover:bg-[#00F0FF] transition-colors"></div>
      <div className="absolute top-0 right-0 w-2 h-2 bg-gray-800 group-hover:bg-[#FF6B35] transition-colors"></div>
      <div className="absolute bottom-0 left-0 w-2 h-2 bg-gray-800 group-hover:bg-[#FF6B35] transition-colors"></div>
      <div className="absolute bottom-0 right-0 w-2 h-2 bg-gray-800 group-hover:bg-[#00F0FF] transition-colors"></div>
    </motion.div>
  );
}
