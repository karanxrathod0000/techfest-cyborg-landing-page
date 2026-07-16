import { motion } from "motion/react";
import { Quote, Star, MessageSquare } from "lucide-react";
import { TestimonialItem } from "../types";

export default function Testimonials() {
  const testimonials: TestimonialItem[] = [
    {
      name: "Aarav Sharma",
      role: "Lead Node Administrator",
      college: "IIT Delhi",
      quote: "Becoming a Cyborg Ambassador for Techfest transformed my college lifecycle. I learned to sync regional student hubs and scale events with clockwork precision. The network integration alone is worth it.",
      avatarSeed: "aarav",
      rating: 5,
    },
    {
      name: "Sneha Patel",
      role: "Visual Cortex Engineer",
      college: "BITS Pilani",
      quote: "The interface of the Ambassador portal is gorgeous, and organizing the Techfest workshops allowed me to level up my leadership and operations management skills. I am fully upgraded!",
      avatarSeed: "sneha",
      rating: 5,
    },
    {
      name: "Rohan Das",
      role: "Neural Network Manager",
      college: "VJTI Mumbai",
      quote: "Techfest 30th edition is going to be monumental. Having worked as an Ambassador last year, I can confirm that the exclusive event passes and national certifications gave my resume a massive boost.",
      avatarSeed: "rohan",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-[#07070B] scanline">
      {/* Background decorations */}
      <div className="absolute inset-0 cyber-grid-dense opacity-10 pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full bg-[#00F0FF] opacity-[0.03] blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="font-mono text-xs text-[#00F0FF] tracking-[0.4em] uppercase">SUBJECT FEEDBACK // ARCHIVES</p>
          <h2 className="font-orbitron text-3xl md:text-5xl font-black text-white uppercase tracking-tight">
            Cyborg Testimonials
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-[#00F0FF] via-[#8B5CF6] to-[#FF6B35] mx-auto mt-2"></div>
          <p className="text-gray-400 font-sans text-sm sm:text-base mt-4">
            Do not just take our word for it. Hear from verified past subjects who successfully upgraded their nodes and served as Techfest leaders.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div
              key={test.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative rounded-2xl bg-[#0D0D17]/80 backdrop-blur-md p-8 border border-gray-800/60 hover:border-[#00F0FF]/40 shadow-2xl hover:shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Quote Mark Watermark */}
              <Quote className="absolute top-6 right-6 w-12 h-12 text-gray-800/20 group-hover:text-[#00F0FF]/10 transition-colors pointer-events-none" />

              <div className="space-y-6">
                {/* Rating Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FF6B35] text-[#FF6B35] drop-shadow-[0_0_4px_rgba(255,107,53,0.4)]" />
                  ))}
                </div>

                {/* Testimonial Quote */}
                <p className="text-gray-300 text-sm italic leading-relaxed relative z-10">
                  "{test.quote}"
                </p>
              </div>

              {/* User Bio Footer */}
              <div className="mt-8 pt-6 border-t border-gray-900 flex items-center gap-4">
                {/* Avatar Frame */}
                <div className="relative">
                  <div className="w-12 h-12 rounded-full border-2 border-[#8B5CF6]/40 overflow-hidden group-hover:border-[#00F0FF]/60 transition-colors">
                    <img
                      src={`https://picsum.photos/seed/${test.avatarSeed}/120/120`}
                      alt={test.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Cyber Node Ring around avatar */}
                  <div className="absolute inset-[-4px] rounded-full border border-dashed border-[#00F0FF]/20 group-hover:animate-spin pointer-events-none"></div>
                </div>

                {/* Identity */}
                <div className="text-left">
                  <h4 className="font-orbitron text-sm font-bold text-white tracking-wide">{test.name}</h4>
                  <p className="font-mono text-[10px] text-[#00F0FF]">{test.role}</p>
                  <p className="font-mono text-[9px] text-gray-500 uppercase">{test.college}</p>
                </div>
              </div>

              {/* Status Dot */}
              <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-slate-950 px-2 py-0.5 rounded border border-gray-900 text-[8px] font-mono text-gray-500">
                <MessageSquare className="w-2.5 h-2.5 text-[#FF6B35]" />
                <span>SYNC_OK</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
