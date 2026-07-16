/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import ParticleBackground from "./components/ParticleBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Domains from "./components/Domains";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import ApplicationModal from "./components/ApplicationModal";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleApplyClick = () => {
    setIsModalOpen(true);
  };

  const handleExploreClick = () => {
    const domainsElement = document.getElementById("domains");
    if (domainsElement) {
      window.scrollTo({
        top: domainsElement.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A0F] text-white selection:bg-[#00F0FF]/30 selection:text-white">
      {/* Dynamic Cybernet net nodes moving in background */}
      <ParticleBackground />

      {/* Main visual overlay */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation Glass Panel */}
        <Navbar onApplyClick={handleApplyClick} />

        {/* Hero Section */}
        <Hero onApplyClick={handleApplyClick} onExploreClick={handleExploreClick} />

        {/* The Cyborg Journey - About Section */}
        <About />

        {/* Domains Specialization implants Section */}
        <Domains />

        {/* Techfest Symmetrical metrics Section */}
        <Stats />

        {/* Testimonials Hub Section */}
        <Testimonials />

        {/* Immersive CTA "Ready to Upload?" Section */}
        <CTA onApplyClick={handleApplyClick} />

        {/* Footer Array */}
        <Footer />
      </div>

      {/* Full-fidelity Interactive Registration Terminal Modal */}
      <ApplicationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
