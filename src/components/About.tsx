import React from "react";
import { motion } from "motion/react";
import { Sparkles, Layers, Sliders, ShieldCheck, Heart, Cpu } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Layers,
      title: "Extensive File Format Compatibility",
      desc: "Perform quick conversions between modern formats including standard PDF, Word (.docx), Excel (.xlsx), HTML, XML, plaintext (.txt), and optimized web images (PNG, JPG, WEBP)."
    },
    {
      icon: Cpu,
      title: "Direct Client-Side Execution",
      desc: "Process digital properties right inside browser virtual memory when possible. This decreases backend round-trips, maximizes transfer throughput, and saves network bandwidth."
    },
    {
      icon: ShieldCheck,
      title: "Strict File-Handling Confidentiality",
      desc: "We stand firmly by our zero-permanent-storage promise. No copies are made, no automated trackers scan your content, and assets are completely destroyed when the window closes."
    },
    {
      icon: Sliders,
      title: "Perfect Visual Precision",
      desc: "Adjust image constraints, adjust rotation layouts, overlay security watermarks, and insert sequential page numbers with simple pixel adjustments."
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-6xl mx-auto px-4 py-12"
      id="about-us-container"
    >
      {/* Platform Manifesto */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold text-amber-500 uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20">
          About BizzyByte PDFs
        </span>
        <h1 className="font-sans font-extrabold text-3xl md:text-5xl text-white tracking-tight mt-4 leading-tight">
          Uncompromising Document Security & Conversion Utilities
        </h1>
        <p className="mt-4 text-slate-400 text-sm md:text-base leading-relaxed">
          BizzyByte PDFs was built to remove the bloat, the repetitive ads, and the broken legal policies from online PDF software. We provide tools with clear, human, benefit-driven descriptions and completely secure, browser-isolated operations.
        </p>
      </div>

      {/* Grid of Consolidated Features (Resolving Screenshots 3 & 4 duplications) */}
      <div className="mb-20">
        <div className="text-center mb-10">
          <h2 className="text-xl md:text-2xl font-bold text-slate-100 flex items-center justify-center gap-2">
            <Sparkles className="text-amber-500" size={20} /> Grounded Features, Not Generic Copy
          </h2>
          <p className="text-xs text-slate-500 mt-1">Everything you need to accomplish tasks, streamlined into a unified layout.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="features-grid-about">
          {features.map((feat, index) => {
            const IconComp = feat.icon;
            return (
              <div 
                key={index}
                className="bg-slate-900/40 hover:bg-slate-900/80 border border-slate-800/80 hover:border-slate-700/60 p-6 rounded-2xl transition-all duration-300 flex gap-4 text-left"
              >
                <div className="p-3 rounded-lg bg-amber-500/10 h-11 w-11 flex items-center justify-center shrink-0 border border-amber-500/15">
                  <IconComp className="text-amber-400" size={20} />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-slate-200 text-sm md:text-base">{feat.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-2">{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trust & Transparency Manifesto */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-8 rounded-3xl border border-slate-800 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <h3 className="text-lg md:text-xl font-bold text-slate-100 mb-3">Our Structural Guarantee</h3>
        <p className="text-xs md:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed mb-6">
          "We founded BizzyByte PDFs on a single foundational tenant: **document conversion is a personal utility, not an excuse to harvest corporate user metadata.** That is why your layouts are processed in isolated sandboxes, your speech transcriptions are processed local to your system mic, and your watermarks remain entirely under your local creative control."
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <div className="text-xs text-slate-400">
            Platform Operations: <strong className="text-emerald-400">100% Online & Fully Secure</strong>
          </div>
          <span className="hidden sm:inline text-slate-700">|</span>
          <div className="text-xs text-slate-400">
            File Storage Guarantee: <strong className="text-amber-400">Isolated Browser Sandbox (Zero Permanent Logs)</strong>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
