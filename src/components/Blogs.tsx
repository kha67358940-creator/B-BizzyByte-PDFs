import React from "react";
import { motion } from "motion/react";
import { BookOpen, Calendar, Clock, ArrowUpRight } from "lucide-react";

export default function Blogs() {
  const posts = [
    {
      title: "How to Reduce PDF File Sizes Without Ruining Image Integrity",
      summary: "Understand the math behind down-sampling vector streams, rendering image resolutions, and picking ideal dpi levels for compression tools.",
      category: "PDF Optimization",
      date: "June 14, 2026",
      readTime: "4 min read",
      gradient: "from-amber-600 to-amber-900"
    },
    {
      title: "Pixel-Perfect Conversion: JPG vs PNG vs WEBP Explored",
      summary: "An in-depth look at transparency compression, alpha flags, and when you should wrap lightweight static image feeds into standardized document containers.",
      category: "Image Compression",
      date: "May 28, 2026",
      readTime: "5 min read",
      gradient: "from-rose-600 to-rose-900"
    },
    {
      title: "Why In-Browser Sandboxing is the Future of Enterprise Document Privacy",
      summary: "How modern web containers and local Web Assembly modules let you merge, split, and rotate confidential assets without transmitting delicate files to remote databases.",
      category: "Security & Cloud",
      date: "May 10, 2026",
      readTime: "7 min read",
      gradient: "from-emerald-600 to-emerald-950"
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-6xl mx-auto px-4 py-12"
      id="blogs-hub"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-slate-800">
        <div>
          <h1 className="font-sans font-extrabold text-3xl md:text-4xl text-white tracking-tight">
            Document Optimization Guides
          </h1>
          <p className="text-slate-400 text-sm mt-2">
            Tips, industry analyses, and deep-dives about modern file management.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center gap-2 text-xs text-amber-500 font-semibold px-3.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20">
          <BookOpen size={14} /> Total Articles: {posts.length}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="blogs-grid">
        {posts.map((post, idx) => (
          <div 
            key={idx}
            className="flex flex-col bg-slate-900/40 border border-slate-800/80 hover:border-slate-700/60 rounded-2xl overflow-hidden group transition-all duration-300"
          >
            {/* Aspect card image cover */}
            <div className={`h-40 bg-gradient-to-tr ${post.gradient} relative p-6 flex flex-col justify-end`}>
              <span className="absolute top-4 left-4 bg-slate-950/70 border border-slate-700/50 text-[10px] text-amber-400 font-bold uppercase tracking-widest px-2.5 py-1 rounded-md">
                {post.category}
              </span>
              <h3 className="font-sans font-bold text-white text-base leading-snug drop-shadow-md">
                {post.title.split(":")[0]}
              </h3>
            </div>

            {/* Post details */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {post.summary}
                </p>
              </div>

              <div className="border-t border-slate-800/60 pt-4 flex items-center justify-between text-[11px] text-slate-500">
                <span className="flex items-center gap-1">
                  <Calendar size={12} /> {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={12} /> {post.readTime}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
