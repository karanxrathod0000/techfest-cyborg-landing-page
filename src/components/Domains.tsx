import { motion } from "motion/react";
import { Eye, Code2, LineChart, Sliders, Share2, Radio, Check } from "lucide-react";
import { DomainItem } from "../types";

export default function Domains() {
  const domains: DomainItem[] = [
    {
      id: "creatives",
      name: "Creatives",
      cyberName: "Visual Cortex",
      description: "Craft state-of-the-art cyberpunk mockups, neon digital art pieces, and visually stunning brand designs for online and offline campaigns.",
      iconName: "Eye",
      perks: ["Digital Art Assets", "UX Design Audits", "Hologram Styling"],
    },
    {
      id: "web-dev",
      name: "Web Development",
      cyberName: "Neural Interface",
      description: "Build cutting-edge full-stack apps, interactive maps, digital nodes, and keep the user interface arrays fully loaded on the 30.0 cloud servers.",
      iconName: "Code2",
      perks: ["Next-Gen Codebases", "Interactive Dashboards", "Web Ingress Hubs"],
    },
    {
      id: "marketing",
      name: "Marketing",
      cyberName: "Data Stream",
      description: "Map target segments, build strategic partnerships, manage conversion channels, and drive student registration numbers to peak targets.",
      iconName: "LineChart",
      perks: ["ROI Optimization", "Brand Synergy Nodes", "Growth Algorithms"],
    },
    {
      id: "events",
      name: "Event Management",
      cyberName: "Control Panel",
      description: "Coordinate regional workshops, national hackathons, lectures, and oversee onsite control boards during Techfest.",
      iconName: "Sliders",
      perks: ["Operations Matrix", "VIP Node Scheduling", "Onsite Terminal Command"],
    },
    {
      id: "outreach",
      name: "Social Outreach",
      cyberName: "Network Core",
      description: "Amplify tech for good initiatives, green drives, and rural robotic education initiatives across national clusters.",
      iconName: "Share2",
      perks: ["Community Uplink", "Social CSR Campaigns", "National Connectivity"],
    },
    {
      id: "media",
      name: "Media & Publicity",
      cyberName: "Signal Array",
      description: "Broadcast announcements, craft viral marketing strategies, write tech blogs, and secure press coverages on leading news circuits.",
      iconName: "Radio",
      perks: ["Press Frequency Sync", "Copywriting Hacks", "Viral Broadcasting"],
    },
  ];

  const getIcon = (name: string) => {
    switch (name) {
      case "Eye":
        return <Eye className="w-6 h-6 text-[#00F0FF]" />;
      case "Code2":
        return <Code2 className="w-6 h-6 text-[#00F0FF]" />;
      case "LineChart":
        return <LineChart className="w-6 h-6 text-[#FF6B35]" />;
      case "Sliders":
        return <Sliders className="w-6 h-6 text-[#FF6B35]" />;
      case "Share2":
        return <Share2 className="w-6 h-6 text-[#8B5CF6]" />;
      case "Radio":
        return <Radio className="w-6 h-6 text-[#8B5CF6]" />;
      default:
        return <Code2 className="w-6 h-6 text-white" />;
    }
  };

  const getColorTheme = (iconName: string) => {
    if (iconName === "Eye" || iconName === "Code2") {
      return "rgba(0, 240, 255, 0.4)";
    } else if (iconName === "LineChart" || iconName === "Sliders") {
      return "rgba(255, 107, 53, 0.4)";
    } else {
      return "rgba(139, 92, 246, 0.4)";
    }
  };

  const getBorderHoverClass = (iconName: string) => {
    if (iconName === "Eye" || iconName === "Code2") {
      return "hover:border-[#00F0FF] hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]";
    } else if (iconName === "LineChart" || iconName === "Sliders") {
      return "hover:border-[#FF6B35] hover:shadow-[0_0_20px_rgba(255,107,53,0.2)]";
    } else {
      return "hover:border-[#8B5CF6] hover:shadow-[0_0_20px_rgba(139,92,246,0.2)]";
    }
  };

  return (
    <section id="domains" className="py-24 relative bg-[#09090E] scanline">
      {/* Light grid overlay */}
      <div className="absolute inset-0 cyber-grid-dense opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="font-mono text-xs text-[#FF6B35] tracking-[0.4em] uppercase">COGNITIVE MODULES // IMPLANTS</p>
          <h2 className="font-orbitron text-3xl md:text-5xl font-black text-white uppercase tracking-tight">
            Choose Your Cybernetic Implant
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-[#FF6B35] via-[#8B5CF6] to-[#00F0FF] mx-auto mt-2"></div>
          <p className="text-gray-400 font-sans text-sm sm:text-base mt-4">
            Which system node matches your cognitive blueprint? Install your chosen specialization implant and lead that domain on your campus.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {domains.map((dom, idx) => (
            <motion.div
              key={dom.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className={`rounded-xl bg-[#0D0D17]/85 border border-gray-800/60 p-6 flex flex-col justify-between transition-all duration-300 group relative overflow-hidden ${getBorderHoverClass(
                dom.iconName
              )}`}
            >
              {/* Backlight Glow Hover */}
              <div
                className="absolute -top-12 -right-12 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                style={{ backgroundColor: getColorTheme(dom.iconName) }}
              />

              {/* Top Bar with Icon and System Label */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-slate-900 border border-gray-800 rounded-lg flex items-center justify-center">
                    {getIcon(dom.iconName)}
                  </div>
                  <span className="font-mono text-[9px] text-gray-500 tracking-widest bg-slate-950 px-2 py-1 rounded border border-gray-900">
                    ID: {dom.id.toUpperCase()}_30
                  </span>
                </div>

                {/* Typography */}
                <div className="space-y-1">
                  <p className="font-mono text-xs text-gray-500 uppercase tracking-widest">{dom.name}</p>
                  <h3 className="font-orbitron text-xl font-bold text-white tracking-wide">
                    {dom.cyberName}
                  </h3>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed">{dom.description}</p>
              </div>

              {/* Perk Sub-List */}
              <div className="mt-6 pt-5 border-t border-gray-900 space-y-3">
                <span className="font-mono text-[10px] text-gray-500 tracking-wider">UPGRADED SYSTEM PERKS //</span>
                <div className="space-y-2">
                  {dom.perks.map((perk, pIdx) => (
                    <div key={pIdx} className="flex items-center gap-2 text-xs text-gray-300">
                      <Check className="w-3.5 h-3.5 text-[#00F0FF] flex-shrink-0" />
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Glowing Corner lines */}
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-gray-800"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-gray-800"></div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
