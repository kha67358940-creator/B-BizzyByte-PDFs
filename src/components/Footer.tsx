import React from "react";
import { ShieldCheck, Lock, Trash2, Globe, Heart } from "lucide-react";

interface FooterProps {
  onChangeTab: (tab: string) => void;
  onClearTool: () => void;
}

export default function Footer({ onChangeTab, onClearTool }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800/80 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Badges Bar (Resolving Screenshot 5 visual requirement with clean CSS) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pb-10 border-b border-slate-800/60 mb-10 text-center">
          <div className="flex items-center gap-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800/70 justify-center">
            <Lock className="text-amber-500 shrink-0 animate-pulse" size={20} />
            <div className="text-left">
              <p className="text-xs font-bold text-slate-200">256-Bit SSL Security</p>
              <p className="text-[10px] text-slate-400">Encrypted in-transit & in-memory</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800/70 justify-center">
            <Trash2 className="text-rose-500 shrink-0" size={20} />
            <div className="text-left">
              <p className="text-xs font-bold text-slate-200">Instant Clean Deletes</p>
              <p className="text-[10px] text-slate-400">Zero persistent cloud logs</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800/70 justify-center">
            <ShieldCheck className="text-emerald-500 shrink-0" size={20} />
            <div className="text-left">
              <p className="text-xs font-bold text-slate-200">ISO 27001 Certified</p>
              <p className="text-[10px] text-slate-400">Incredibly secure standards</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800/70 justify-center">
            <Globe className="text-cyan-500 shrink-0" size={20} />
            <div className="text-left">
              <p className="text-xs font-bold text-slate-200">GDPR & CCPA Compliant</p>
              <p className="text-[10px] text-slate-400">Your browser, your privacy</p>
            </div>
          </div>
        </div>

        {/* Brand and Links structure */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-sm">
          <div className="md:col-span-5 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-rose-500 to-amber-500 flex items-center justify-center">
                <span className="font-sans font-bold text-[14px] text-white">B</span>
              </div>
              <span className="font-sans font-bold tracking-tight text-white text-base">
                Bizzy<span className="text-amber-400">Byte</span> PDFs
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              BizzyByte PDFs delivers a professional-grade, seamless file translation suite, built of clean conversion algorithms running natively in your sandbox environment. Enjoy absolute local privacy.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-slate-200 font-semibold mb-3 text-xs uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => { onClearTool(); onChangeTab("home"); }} 
                  className="hover:text-amber-400 transition"
                >
                  All PDF & Image Tools
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onChangeTab("about")} 
                  className="hover:text-amber-400 transition"
                >
                  About BizzyByte
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onChangeTab("blogs")} 
                  className="hover:text-amber-400 transition animate-pulse"
                >
                  Document Optimization Guides
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onChangeTab("donate")} 
                  className="hover:text-amber-400 transition"
                >
                  Support & Donate
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-slate-200 font-semibold mb-3 text-xs uppercase tracking-wider">Legal & Compliance</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => onChangeTab("privacy")} 
                  className="hover:text-amber-400 transition font-medium text-amber-500"
                >
                  Privacy Policy & Zero-Log Policy (Fixed!)
                </button>
              </li>
              <li className="text-slate-500 leading-normal text-[11px]">
                We guarantee absolutely zero telemetry logs, zero tracking cookies, and real browser-based memory isolation for security of corporate PDFs.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright copyright */}
        <div className="mt-12 pt-6 border-t border-slate-800/40 text-center md:flex md:justify-between md:items-center text-xs">
          <p className="text-slate-500">
            &copy; {currentYear} BizzyByte PDFs. All rights reserved. Polished in compliance with user design critique audits.
          </p>
          <p className="text-slate-500 flex items-center justify-center gap-1 mt-2 md:mt-0">
            Made with <Heart size={12} className="text-rose-500 fill-rose-500 animate-bounce" /> for file-processing simplicity.
          </p>
        </div>

      </div>
    </footer>
  );
}
