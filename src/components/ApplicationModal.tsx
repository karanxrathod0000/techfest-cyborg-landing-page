import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, Cpu, CheckCircle2, ShieldCheck, Terminal, AlertTriangle } from "lucide-react";

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ApplicationModal({ isOpen, onClose }: ApplicationModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    college: "",
    implant: "creatives",
    year: "1",
    profile: "",
    motivation: "",
  });

  const [status, setStatus] = useState<"idle" | "syncing" | "success">("idle");
  const [progress, setProgress] = useState(0);
  const [passId, setPassId] = useState("");

  useEffect(() => {
    if (status === "syncing") {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              // Generate custom Pass ID
              const randomId = "TF30-" + Math.floor(Math.random() * 90000 + 10000);
              setPassId(randomId);
              setStatus("success");
            }, 600);
            return 100;
          }
          return prev + Math.floor(Math.random() * 15 + 5);
        });
      }, 150);
      return () => clearInterval(interval);
    }
  }, [status]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.college) {
      alert("Please fill in all core fields!");
      return;
    }
    setStatus("syncing");
    setProgress(0);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      college: "",
      implant: "creatives",
      year: "1",
      profile: "",
      motivation: "",
    });
    setStatus("idle");
    setProgress(0);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay background */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              if (status !== "syncing") onClose();
            }}
            className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 30 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative w-full max-w-2xl bg-[#09090E] border border-[#00F0FF]/30 rounded-2xl shadow-[0_0_50px_rgba(0,240,255,0.2)] overflow-hidden z-10 p-6 md:p-8 text-left scanline"
          >
            {/* Tech Corner Brackets */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#00F0FF]"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#FF6B35]"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#FF6B35]"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#00F0FF]"></div>

            {/* Close Button */}
            {status !== "syncing" && (
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors focus:outline-none"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            )}

            {status === "idle" && (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Header */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-[#00F0FF] animate-spin" />
                    <span className="font-mono text-xs text-[#00F0FF] tracking-widest uppercase">NODE REGISTRATION // LIVE</span>
                  </div>
                  <h3 className="font-orbitron text-2xl md:text-3xl font-extrabold text-white tracking-wide">
                    AMBASSADOR PORTAL
                  </h3>
                  <p className="text-xs text-gray-400">
                    Provide your system parameters to initiate synchronization. All fields are cryptographically secured.
                  </p>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-gray-400 uppercase tracking-wider block text-left">
                      Subject Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full bg-slate-950 border border-gray-800 focus:border-[#00F0FF] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-gray-400 uppercase tracking-wider block text-left">
                      Cognitive Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. john@university.edu"
                      className="w-full bg-slate-950 border border-gray-800 focus:border-[#00F0FF] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-all"
                    />
                  </div>

                  {/* College Name */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-gray-400 uppercase tracking-wider block text-left">
                      College Node / University *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.college}
                      onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                      placeholder="e.g. IIT Bombay"
                      className="w-full bg-slate-950 border border-gray-800 focus:border-[#00F0FF] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-all"
                    />
                  </div>

                  {/* Year of Study */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-gray-400 uppercase tracking-wider block text-left">
                      Evolution Phase (Year)
                    </label>
                    <select
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                      className="w-full bg-slate-950 border border-gray-800 focus:border-[#00F0FF] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-all"
                    >
                      <option value="1">Phase 1 (1st Year)</option>
                      <option value="2">Phase 2 (2nd Year)</option>
                      <option value="3">Phase 3 (3rd Year)</option>
                      <option value="4">Phase 4 (4th Year)</option>
                      <option value="5">Phase 5 (5th+ Year)</option>
                    </select>
                  </div>

                  {/* Chosen Cybernetic Implant (Domain) */}
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="font-mono text-xs text-gray-400 uppercase tracking-wider block text-left">
                      Select Specialization Implant
                    </label>
                    <select
                      value={formData.implant}
                      onChange={(e) => setFormData({ ...formData, implant: e.target.value })}
                      className="w-full bg-slate-950 border border-gray-800 focus:border-[#00F0FF] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-all"
                    >
                      <option value="creatives">Creatives (Visual Cortex)</option>
                      <option value="web-dev">Web Development (Neural Interface)</option>
                      <option value="marketing">Marketing (Data Stream)</option>
                      <option value="events">Event Management (Control Panel)</option>
                      <option value="outreach">Social Outreach (Network Core)</option>
                      <option value="media">Media & Publicity (Signal Array)</option>
                    </select>
                  </div>

                  {/* LinkedIn Link / Neural Profile URL */}
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="font-mono text-xs text-gray-400 uppercase tracking-wider block text-left">
                      LinkedIn / Social Link
                    </label>
                    <input
                      type="url"
                      value={formData.profile}
                      onChange={(e) => setFormData({ ...formData, profile: e.target.value })}
                      placeholder="https://linkedin.com/in/username"
                      className="w-full bg-slate-950 border border-gray-800 focus:border-[#00F0FF] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-all"
                    />
                  </div>

                  {/* Motivation */}
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="font-mono text-xs text-gray-400 uppercase tracking-wider block text-left">
                      Brief Statement: Why do you want to join the Cyborg Army?
                    </label>
                    <textarea
                      rows={3}
                      value={formData.motivation}
                      onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                      placeholder="Describe your willingness to lead and represent Techfest..."
                      className="w-full bg-slate-950 border border-gray-800 focus:border-[#00F0FF] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-all resize-none"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <div className="pt-4 border-t border-gray-900 flex justify-end">
                  <button
                    type="submit"
                    className="relative group overflow-hidden px-6 py-3 rounded-md font-orbitron font-bold text-white tracking-widest bg-gradient-to-r from-[#00F0FF] to-[#8B5CF6] hover:scale-105 transition-all duration-300 shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)]"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      SUBMIT CREDENTIALS
                    </span>
                    <span className="absolute inset-0 bg-gradient-to-r from-[#FF6B35] to-[#8B5CF6] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></span>
                  </button>
                </div>
              </form>
            )}

            {status === "syncing" && (
              <div className="py-12 flex flex-col items-center justify-center space-y-6 text-center">
                <Cpu className="w-16 h-16 text-[#00F0FF] animate-spin drop-shadow-[0_0_15px_rgba(0,240,255,0.5)]" />
                <div className="space-y-2">
                  <h4 className="font-orbitron text-lg font-bold text-white uppercase tracking-wider">
                    Syncing Neural Node...
                  </h4>
                  <p className="font-mono text-xs text-gray-500">
                    ESTABLISHING CRYPTOGRAPHIC SHIELD ON PORT: 3000
                  </p>
                </div>

                {/* Progress bar */}
                <div className="w-full max-w-md bg-slate-950 border border-gray-800 rounded-full h-4 overflow-hidden relative p-0.5">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#00F0FF] via-[#8B5CF6] to-[#FF6B35] rounded-full"
                    style={{ width: `${progress}%` }}
                    transition={{ ease: "easeInOut" }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-mono text-[10px] font-bold text-white">
                      {progress}%
                    </span>
                  </div>
                </div>

                {/* Logs terminal feed */}
                <div className="bg-slate-950/80 border border-gray-900 rounded p-4 w-full max-w-md font-mono text-[10px] text-left text-gray-400 space-y-1 h-24 overflow-hidden">
                  <p className="text-[#00F0FF]">&gt; Initializing handshake loop...</p>
                  {progress > 20 && <p className="text-gray-400">&gt; Securing SSL channel... ok</p>}
                  {progress > 50 && <p className="text-[#FF6B35]">&gt; Indexing system implants: {formData.implant.toUpperCase()}</p>}
                  {progress > 80 && <p className="text-gray-400">&gt; Writing block code TF-IITB-30...</p>}
                </div>
              </div>
            )}

            {status === "success" && (
              <div className="py-8 text-center space-y-6">
                <div className="flex justify-center">
                  <div className="p-4 bg-[#00F0FF]/10 rounded-full border border-[#00F0FF] animate-bounce">
                    <CheckCircle2 className="w-12 h-12 text-[#00F0FF] drop-shadow-[0_0_10px_#00F0FF]" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-orbitron text-2xl font-black text-white uppercase tracking-widest">
                    Node Synchronized!
                  </h4>
                  <p className="font-sans text-sm text-gray-400 max-w-md mx-auto">
                    Welcome to the Cyborg Army, <strong className="text-white">{formData.name}</strong>. Your representation request for <strong className="text-white">{formData.college}</strong> is officially registered.
                  </p>
                </div>

                {/* Custom Pass ID Badge */}
                <div className="relative max-w-sm mx-auto bg-slate-950/90 rounded-xl p-6 border-2 border-dashed border-[#00F0FF] space-y-4">
                  <div className="flex justify-between items-center border-b border-gray-900 pb-3">
                    <span className="font-orbitron text-xs font-bold text-white">AMBASSADOR TICKET</span>
                    <span className="font-mono text-[9px] text-gray-500 uppercase">SYS_30_VALIDATED</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="text-left space-y-1">
                      <p className="font-mono text-[8px] text-gray-500 uppercase">HOLDER</p>
                      <p className="font-orbitron text-sm font-bold text-white uppercase truncate max-w-[200px]">{formData.name}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="font-mono text-[8px] text-gray-500 uppercase">IMPLANT</p>
                      <p className="font-orbitron text-sm font-bold text-[#FF6B35] uppercase">{formData.implant}</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t border-gray-900">
                    <div className="text-left">
                      <p className="font-mono text-[8px] text-gray-500 uppercase">SECTOR COLLEGE</p>
                      <p className="font-sans text-xs text-gray-300 font-semibold max-w-[200px] truncate">{formData.college}</p>
                    </div>
                    <div className="text-right bg-[#00F0FF]/10 border border-[#00F0FF]/30 rounded px-2.5 py-1">
                      <p className="font-mono text-[9px] text-[#00F0FF] font-bold tracking-widest">{passId}</p>
                    </div>
                  </div>
                </div>

                <p className="text-[10px] font-mono text-gray-500">
                  Please take a screenshot of your ticket. Our team will ping your email loop within 48 hours.
                </p>

                <div className="flex justify-center gap-4">
                  <button
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-md font-orbitron text-sm font-bold border border-gray-800 text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300"
                  >
                    DISCONNECT PORT
                  </button>
                  <button
                    onClick={resetForm}
                    className="px-6 py-2.5 rounded-md font-orbitron text-sm font-bold bg-[#FF6B35]/15 hover:bg-[#FF6B35]/30 text-white border border-[#FF6B35]/50 transition-all duration-300"
                  >
                    REGISTER NEW NODE
                  </button>
                </div>
              </div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
