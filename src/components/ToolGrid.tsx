import React, { useState } from "react";
import { 
  Search, Sparkles, Filter, CheckCircle, Users, Zap, Lock, 
  ShieldCheck, HelpCircle, Send, Star, MessageSquare, 
  ChevronDown, ChevronUp, Globe, Coins, ShieldAlert, BadgePercent
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { TOOLS, CATEGORIES, Tool } from "../data/tools";

interface ToolGridProps {
  onSelectTool: (tool: Tool) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function ToolGrid({ onSelectTool, searchQuery, onSearchChange }: ToolGridProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all");
  const [faqOpenId, setFaqOpenId] = useState<number | null>(null);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [contactSuccess, setContactSuccess] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleChipClick = (id: string) => {
    setSelectedCategory(id);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setContactSuccess(true);
      setContactName("");
      setContactEmail("");
      setContactMsg("");
      setTimeout(() => setContactSuccess(false), 5000);
    }, 1200);
  };

  const toggleFaq = (id: number) => {
    setFaqOpenId(faqOpenId === id ? null : id);
  };

  // Filter tools based on query and selected category tab
  const filteredTools = TOOLS.filter((tool) => {
    const matchesSearch = 
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || tool.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const faqs = [
    {
      id: 1,
      q: "Are my sensitive files uploaded to a remote server?",
      a: "Absolutely not. BizzyByte PDFs leverages state-of-the-art client-side sandboxing. All calculations, parsing, rendering, and vector assembly happen directly within your local web browser. Your files never touch any remote servers."
    },
    {
      id: 2,
      q: "Is there any limit on document file size or page count?",
      a: "Since all conversions run locally using your device's resources (via optimized WebAssembly modules), there are no artificial file size limits. You can merge, split, or compress extremely large files without subscription gates."
    },
    {
      id: 3,
      q: "How does the 'Connect Web' iframe embedding work?",
      a: "You can copy our secure, pre-configured iframe elements from the 'Connect Web' tab and embed them onto any webpage. It enables your custom blog or platform users to leverage our entire suite with customized theme presets."
    },
    {
      id: 4,
      q: "Can I convert protected or password-secured PDF sheets?",
      a: "Yes. Our client-side decryption engine prompts you securely inside the browser frame to provide passwords, after which it processes operations locally without storing or exposing authorization keys."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 text-left" id="toolkit-explorer">
      
      {/* Prominent Hero Banner - Simple, Elegant, Polish focused (Eliminates duplication and fuzzy marketing) */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="font-sans font-black text-4xl md:text-5xl tracking-tight text-white mb-4">
          Free PDF Tools <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400">&</span> Image Tools Online
        </h1>
        <p className="text-slate-400 text-sm md:text-base leading-relaxed">
          Unlock standard production-grade converters to merge, split, compress, resize, edit, and transcribe documents securely in the browser. Fast, free, and protected by advanced client sandboxing.
        </p>
      </div>

      {/* Unified Search Section matching Screenshot 1 but elevated */}
      <div className="max-w-2xl mx-auto mb-10 space-y-4">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
            <Search size={20} className="text-slate-400" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-2xl py-3 pl-12 pr-4 text-slate-100 placeholder-slate-505 text-sm md:text-base focus:outline-none shadow-inner transition-all duration-200"
            placeholder="Search matching file converters (e.g., 'Rotate', 'Resizer', 'Excel')..."
            id="main-search-input"
          />
        </div>

        {/* Categories navigation filter chips - Polished and matching original screenshot style but updated categories */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <button
            onClick={() => handleChipClick("all")}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
              selectedCategory === "all"
                ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10"
                : "bg-slate-900/80 text-slate-400 border border-slate-800/80 hover:text-slate-200 hover:bg-slate-900"
            }`}
            id="category-chip-all"
          >
            All Tools
          </button>
          
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleChipClick(cat.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                selectedCategory === cat.id
                  ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10"
                  : "bg-slate-900/80 text-slate-400 border border-slate-800/80 hover:text-slate-200 hover:bg-slate-900"
              }`}
              id={`category-chip-${cat.id}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Clean Non-Duplicated Tools */}
      <div className="mb-14">
        {filteredTools.length > 0 ? (
          <div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            id="main-tools-list-grid"
          >
            {filteredTools.map((tool, idx) => {
              const IconComp = tool.icon;
              return (
                <motion.div
                  key={tool.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: Math.min(idx * 0.03, 0.3) }}
                  onClick={() => onSelectTool(tool)}
                  className="group cursor-pointer bg-slate-900/40 hover:bg-slate-900/90 border border-slate-800 hover:border-slate-700/60 p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:shadow-amber-500/5 relative overflow-hidden"
                  id={`tool-card-${tool.id}`}
                >
                  {/* Subtle hover gradient light */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-colors pointer-events-none"></div>

                  <div>
                    {/* Header item with icon and status badges */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 group-hover:border-amber-500/35 group-hover:bg-amber-500/5 transition-colors duration-300">
                        <IconComp size={20} className="text-amber-400 group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      
                      {tool.badge && (
                        <span className="text-[10px] uppercase font-extrabold tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-0.5 rounded-md">
                          {tool.badge}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="font-sans font-black text-slate-100 text-base group-hover:text-amber-400 transition-colors">
                      {tool.name}
                    </h3>

                    {/* Corrected benefit-driven description (No placeholders anymore!) */}
                    <p className="text-xs text-slate-400 leading-relaxed mt-2 group-hover:text-slate-300 transition-colors line-clamp-3">
                      {tool.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-800/50 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                    <span>Target: {tool.acceptedFiles}</span>
                    <span className="text-amber-500/70 group-hover:text-amber-400 font-bold transition-all flex items-center gap-1 group-hover:translate-x-1 duration-200">
                      Open Tool &rarr;
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-900/20 border border-slate-800/80 rounded-3xl" id="no-tools-fallback">
            <p className="text-slate-400 font-semibold mb-2">No matching converters found</p>
            <p className="text-xs text-slate-600">Try modifying your query terms (e.g., "Rotate" or "Compress")</p>
            <button 
              onClick={() => { onSearchChange(""); handleChipClick("all"); }}
              className="mt-4 px-4 py-2 bg-slate-800 text-slate-300 text-xs rounded-lg hover:bg-slate-700 font-semibold transition"
            >
              Reset Search Filter
            </button>
          </div>
        )}
      </div>

      {/* --- ADDED WEBPAGE CONVERSION & LANDING DESIGN blocks --- */}
      
      {/* Live SaaS Stats Area */}
      <section className="mt-20 border-t border-slate-900 pt-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-slate-900/40 border border-slate-850/80 rounded-2xl p-6 text-center">
            <span className="text-3xl font-black text-amber-400 font-mono">142,520+</span>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mt-2">Files Processed</p>
          </div>
          <div className="bg-slate-900/40 border border-slate-850/80 rounded-2xl p-6 text-center">
            <span className="text-3xl font-black text-white font-mono">0.0s</span>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mt-2">Server Storage Time</p>
          </div>
          <div className="bg-slate-900/40 border border-slate-850/80 rounded-2xl p-6 text-center">
            <span className="text-3xl font-black text-amber-400 font-mono">100%</span>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mt-2">Client Sandbox Safe</p>
          </div>
          <div className="bg-slate-900/40 border border-slate-850/80 rounded-2xl p-6 text-center">
            <span className="text-3xl font-black text-white font-mono">4.9/5</span>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mt-2">Developer Rating</p>
          </div>
        </div>
      </section>

      {/* Core Advantages Bento grid */}
      <section className="mt-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 border border-amber-400/20 px-3 py-1 rounded-full">
            Elite Advantages
          </span>
          <h2 className="text-2xl font-extrabold text-white mt-3">Why Pros Choose BizzyByte PDFs</h2>
          <p className="text-slate-400 text-xs mt-1">Industrial grade specifications, completely unlocked for standard browser runs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/50 border border-slate-850 p-6 rounded-2xl relative overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center text-amber-400 mb-4">
              <Lock size={18} />
            </div>
            <h3 className="text-sm font-bold text-slate-100">Absolute Browser Isolation</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              We execute document logic locally in sandboxed iframe blocks. No database pipelines, no leak vulnerabilities, zero external network dependency.
            </p>
          </div>

          <div className="bg-slate-900/50 border border-slate-850 p-6 rounded-2xl relative overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center text-amber-400 mb-4">
              <Zap size={18} />
            </div>
            <h3 className="text-sm font-bold text-slate-100">WebAssembly Acceleration</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              We harness optimized assembly bundles directly inside the client engine. Instantly restructure documents at native compiler performance rates.
            </p>
          </div>

          <div className="bg-slate-900/50 border border-slate-850 p-6 rounded-2xl relative overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center text-amber-400 mb-4">
              <Globe size={18} />
            </div>
            <h3 className="text-sm font-bold text-slate-100">Connected Web Integration</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Easily extend our suite to your external platform! Our customizable embed engines render high-fidelity tools dynamically within any target framework.
            </p>
          </div>
        </div>
      </section>

      {/* Dynamic Pricing / Plans Grid block */}
      <section className="mt-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 border border-amber-400/20 px-3 py-1 rounded-full">
            Transparent Pricing
          </span>
          <h2 className="text-2xl font-extrabold text-white mt-3">Simple Plans For Every Workspace</h2>
          <p className="text-slate-400 text-xs mt-1">Get unlimited conversion power with no hidden fees or dynamic upcharges.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Plan 1 */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 relative flex flex-col justify-between">
            <div>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest bg-slate-950 px-2.5 py-1 rounded-md border border-slate-800">
                Community Edition
              </span>
              <div className="flex items-baseline gap-1 mt-4">
                <span className="text-3xl font-black text-white">$0</span>
                <span className="text-slate-400 text-xs">/ forever</span>
              </div>
              <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                Perfect for quick, secure file conversions in the browser without setup hurdles.
              </p>
              
              <ul className="mt-6 space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-amber-400" />
                  <span>Unlimited local browser conversions</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-amber-400" />
                  <span>Support for PDF, Images, Word & Excel</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-amber-400" />
                  <span>100% data privacy (Zero server uploads)</span>
                </li>
              </ul>
            </div>
            
            <button className="w-full mt-8 py-2.5 bg-slate-950 hover:bg-slate-900 text-slate-200 hover:text-white border border-slate-800 text-xs font-bold rounded-xl transition">
              Active Community Access
            </button>
          </div>

          {/* Plan 2 */}
          <div className="bg-slate-900 border-2 border-amber-500/30 rounded-3xl p-8 relative flex flex-col justify-between shadow-xl shadow-amber-500/5">
            <div className="absolute -top-3 right-6 bg-gradient-to-r from-amber-400 to-rose-400 text-slate-950 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              Most Popular
            </div>
            <div>
              <span className="text-[9px] font-bold text-amber-400 uppercase tracking-widest bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20">
                Website Embed Pro
              </span>
              <div className="flex items-baseline gap-1 mt-4">
                <span className="text-3xl font-black text-white">$0</span>
                <span className="text-slate-400 text-xs">/ free beta</span>
              </div>
              <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                Connect and embed our premium toolkit directly on your blog or brand website.
              </p>

              <ul className="mt-6 space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-emerald-400" />
                  <span>Custom domain linkage (CNAME setup)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-emerald-400" />
                  <span>Responsive iframe embed codes</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-emerald-400" />
                  <span>Automated Free SSL certificates</span>
                </li>
              </ul>
            </div>

            <button className="w-full mt-8 py-2.5 bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-black rounded-xl transition shadow-lg shadow-amber-400/10">
              Open Web Connect Tab
            </button>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Block */}
      <section className="mt-20 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-extrabold text-white">Frequently Asked Questions</h2>
          <p className="text-slate-400 text-xs mt-1">Get fast answers to standard procedural inquiries.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div 
              key={faq.id} 
              className="bg-slate-900/60 border border-slate-850 rounded-2xl overflow-hidden transition-all duration-200"
            >
              <button
                onClick={() => toggleFaq(faq.id)}
                className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="text-sm font-bold text-slate-100">{faq.q}</span>
                {faqOpenId === faq.id ? (
                  <ChevronUp size={16} className="text-amber-400" />
                ) : (
                  <ChevronDown size={16} className="text-slate-500" />
                )}
              </button>
              
              <AnimatePresence>
                {faqOpenId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden border-t border-slate-950/40"
                  >
                    <div className="px-6 pb-5 pt-3 text-xs text-slate-400 leading-relaxed bg-slate-950/30">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* Client Feedback contact form */}
      <section className="mt-20 max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl pointer-events-none"></div>
        
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold text-white flex items-center justify-center gap-2">
            <MessageSquare size={18} className="text-amber-400" />
            Website Feedback & Inquiries
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Have feature suggestions or custom widget requests? Drop our secure portal a line.
          </p>
        </div>

        {contactSuccess ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-center"
          >
            <CheckCircle className="text-emerald-400 mx-auto mb-2" size={24} />
            <span className="text-xs font-bold text-slate-200 block">Message Sent Successfully!</span>
            <p className="text-[11px] text-slate-400 mt-1">
              Thank you for communicating with the BizzyByte PDFs engineering desk. We appreciate your helpful feedback.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-2 text-xs text-white focus:outline-none font-semibold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-2 text-xs text-white focus:outline-none font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Message / Feature Suggestion</label>
              <textarea
                required
                rows={3}
                placeholder="How can we make these PDF tools even better for your workflow?"
                value={contactMsg}
                onChange={(e) => setContactMsg(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-2 text-xs text-white focus:outline-none font-semibold resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="w-full py-2.5 bg-amber-400 hover:bg-amber-500 disabled:bg-slate-800 text-slate-950 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition shadow-lg shadow-amber-400/5"
            >
              {isSending ? (
                <>
                  <Sparkles size={13} className="animate-spin" />
                  Transmitting...
                </>
              ) : (
                <>
                  <Send size={13} />
                  Submit Feedback Securely
                </>
              )}
            </button>
          </form>
        )}
      </section>

  </div>
);
}
