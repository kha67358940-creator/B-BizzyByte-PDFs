import React from "react";
import { ShieldCheck, Calendar, Lock, RefreshCw, AlertTriangle, FileCheck } from "lucide-react";
import { motion } from "motion/react";

export default function PrivacyPolicy() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-4xl mx-auto px-4 py-12 text-slate-300"
    >
      {/* Page Header */}
      <div className="text-center mb-12 border-b border-slate-800 pb-8">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto mb-4">
          <ShieldCheck className="text-amber-400" size={32} />
        </div>
        <h1 className="font-sans font-extrabold text-3xl md:text-4xl text-white tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-400 mt-2 flex items-center justify-center gap-2">
          <Calendar size={14} /> Last Updated: June 18, 2026 • Version 2.1 (Polished Audit Release)
        </p>
      </div>

      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 md:p-8 space-y-8 backdrop-blur-sm">
        
        {/* Core Guarantee Warning Banner */}
        <div className="flex flex-col sm:flex-row gap-4 p-5 rounded-xl bg-amber-500/10 border border-amber-500/30">
          <Lock className="text-amber-400 shrink-0" size={24} />
          <div>
            <h3 className="font-semibold text-slate-100 text-sm">Our Absolute Zero-Risk Guarantee</h3>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              BizzyByte PDFs forces **client-side sandboxing** by default for all standard transformations. Your private corporate sheets, confidential PDF scans, and personal JPEG files are processed **directly within your browser's virtual memory context**. We do not harvest, read, inspect, or sell any document data under any circumstances.
            </p>
          </div>
        </div>

        {/* Section 1: Overview and Data Storage */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-amber-500/10 text-amber-400 flex items-center justify-center text-xs font-bold border border-amber-500/20">1</span>
            <h2 className="text-lg font-bold text-slate-100">Data Minimization & Storage</h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            When you invoke our PDF and Image tools, you may upload files depending on the complexity of the processing engine. 
          </p>
          <ul className="list-disc pl-5 space-y-2 text-xs text-slate-400">
            <li>
              <strong className="text-slate-300">In-Browser Functions:</strong> Converters like *Image Resizer*, *Image Compressor*, *Text to PDF*, *Rotate PDF*, *PDF to PNG*, and *Speech to Text* occur entirely client-side. The files never reach any server.
            </li>
            <li>
              <strong className="text-slate-300">Remote API Proxy Functions:</strong> For complex structural conversions (such as OCR extracting or massive Word/Excel formats) where client-side memory is insufficient, transactions pass transiently through state-isolated temporary workers. These workers run strictly on our secure, encrypted temporary storage clusters.
            </li>
            <li>
              <strong className="text-slate-300">File Lifespan:</strong> Any files transiently cached in memory are hard-deleted fully within **60 minutes** of transaction completion. No backup copies or persistent databases are maintained.
            </li>
          </ul>
        </section>

        {/* Section 2: Cookies & Tracking */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-amber-500/10 text-amber-400 flex items-center justify-center text-xs font-bold border border-amber-500/20">2</span>
            <h2 className="text-lg font-bold text-slate-100">Strict Anti-Tracking Cookie Protocol</h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            Unlike other marketing-heavy template tools, BizzyByte PDFs does not integrate aggressive telemetry software or invasive marketing retargeting trackers. We use zero permanent commercial cookies.
          </p>
          <p className="text-xs text-slate-400 leading-relaxed">
            A temporary session state token is populated in your browser's <code className="bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded text-[11px]">localStorage</code> simply to maintain UI settings (such as active search queries or chosen tool settings). This data remains strictly nested on your machine and cannot be read by external script actors.
          </p>
        </section>

        {/* Section 3: Compliance Frameworks (GDPR & CCPA) */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-amber-500/10 text-amber-400 flex items-center justify-center text-xs font-bold border border-amber-500/20">3</span>
            <h2 className="text-lg font-bold text-slate-100">GDPR & CCPA Legal Alignment</h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            Our tool architecture complies with both EU General Data Protection Regulation (GDPR) and California Consumer Privacy Act (CCPA) standards.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs mt-3">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
              <span className="text-amber-400 font-bold block mb-1">Your EU Rights (GDPR)</span>
              <p className="text-slate-400 leading-relaxed">
                As no file payloads or personal logs are stored permanently, there is no personal footprint. You have the right to inspect, and since we retain immediately zero files on our platform, your right to be forgotten is guaranteed by default instantly.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
              <span className="text-amber-400 font-bold block mb-1">Your California Rights (CCPA)</span>
              <p className="text-slate-400 leading-relaxed">
                BizzyByte PDFs does **not Sell** or **Share** your personal information or document layers. There are no advertising profile queries linked to browser logs.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Security Protections */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-amber-500/10 text-amber-400 flex items-center justify-center text-xs font-bold border border-amber-500/20">4</span>
            <h2 className="text-lg font-bold text-slate-100">Technical Protection Measures</h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            We preserve infrastructure configuration values dynamically through locked environments:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-400">
            <li>HTTP Strict Transport Security (HSTS) guarantees forced HTTPS channels to prevent packet interception.</li>
            <li>Dynamic browser-Sandbox restrictions inhibit any attempts to cross-origin link uploaded states.</li>
            <li>No databases holding files exist, eliminating any risk of server-wide security leaks.</li>
          </ul>
        </section>

        {/* Contact and Queries */}
        <section className="pt-4 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs gap-4">
          <div className="flex items-center gap-2 text-slate-400">
            <FileCheck size={16} className="text-emerald-400 animate-pulse" />
            <span>Authorized by BizzyByte PDFs Security Compliance Hub</span>
          </div>
          <span className="text-slate-500 text-[11px]">Questions? Contact security@bizzybyte.com</span>
        </section>

      </div>
    </motion.div>
  );
}
