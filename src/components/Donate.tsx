import React from "react";
import { motion } from "motion/react";
import { Heart, Coffee, Shield, Trophy, Check } from "lucide-react";

export default function Donate() {
  const [selectedTier, setSelectedTier] = React.useState<number | null>(1);
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);

  const tiers = [
    {
      id: 0,
      price: "$3",
      title: "Byte Supporter",
      icon: Coffee,
      features: ["Help feed our Cloud Run containers", "Priority bug reporting channels", "Zero storage guarantee of files"]
    },
    {
      id: 1,
      price: "$10",
      title: "Security Advocate",
      icon: Shield,
      features: ["Supports zero-ad, browser sandbox development", "Beta tester for local OCR extensions", "Direct access to lead software developer"]
    },
    {
      id: 2,
      price: "$25",
      title: "Enterprise Gold",
      icon: Trophy,
      features: ["Supplies infrastructure bandwidth for everyone", "Special mention in git commit history", "Corporate usage recommendation license"]
    }
  ];

  const handleDonate = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-4xl mx-auto px-4 py-12"
      id="donate-layout"
    >
      <div className="text-center max-w-2xl mx-auto mb-12">
        <Heart size={44} className="text-rose-500 fill-rose-500 mx-auto mb-3 animate-pulse" />
        <h1 className="font-sans font-extrabold text-3xl md:text-4xl text-white tracking-tight">
          Support Secure Document Utilities
        </h1>
        <p className="text-sm text-slate-400 mt-2 leading-relaxed">
          Because BizzyByte PDFs operates entirely without invasive advertisement scripts or selling your private records, we rely on individual supporters to fund our container rendering nodes. Optional, secure, and deeply appreciated.
        </p>
      </div>

      {success ? (
        <div className="bg-slate-900 border border-emerald-500/30 p-8 rounded-2xl text-center max-w-md mx-auto">
          <div className="w-12 h-12 rounded-full bg-emerald-500/15 flex items-center justify-center mx-auto mb-4 border border-emerald-500/35">
            <Check className="text-emerald-400" size={24} />
          </div>
          <h2 className="text-lg font-bold text-slate-100">Thank You Immensely!</h2>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            Your generous micro-donation contributes directly to maintaining our zero-ad, client-first, isolated security structures. We've recorded this session state as sponsored.
          </p>
          <button 
            onClick={() => setSuccess(false)}
            className="mt-6 px-4 py-2 bg-slate-800 text-slate-200 text-xs rounded-lg hover:bg-slate-700 font-semibold"
          >
            Sponsor again
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Tiers choosing layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tiers.map((tier) => {
              const IconComp = tier.icon;
              const isSelected = selectedTier === tier.id;
              return (
                <div 
                  key={tier.id}
                  onClick={() => setSelectedTier(tier.id)}
                  className={`cursor-pointer rounded-2xl p-5 border text-left transition-all flex flex-col justify-between ${
                    isSelected 
                      ? "bg-slate-900 border-amber-500 shadow-xl ring-2 ring-amber-500/20" 
                      : "bg-slate-900/40 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-2 rounded-lg ${isSelected ? "bg-amber-500/10 border border-amber-500/25" : "bg-slate-800"}`}>
                        <IconComp size={18} className={isSelected ? "text-amber-400 animate-bounce" : "text-slate-400"} />
                      </div>
                      <span className="text-lg font-extrabold text-white font-mono">{tier.price}</span>
                    </div>

                    <h3 className="font-bold text-slate-200 text-sm">{tier.title}</h3>
                    
                    <ul className="mt-4 space-y-2">
                      {tier.features.map((feature, idx) => (
                        <li key={idx} className="flex gap-2 items-start text-[11px] text-slate-400 leading-tight">
                          <Check size={12} className="text-amber-500 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <div className={`w-full py-2 rounded-lg text-center text-xs font-semibold ${
                      isSelected 
                        ? "bg-amber-500 text-slate-950" 
                        : "bg-slate-800/80 text-slate-300 hover:bg-slate-800"
                    }`}>
                      {isSelected ? "Selected Tier" : "Select Tier"}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action form */}
          <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 max-w-2xl mx-auto">
            <div className="text-left">
              <span className="text-[10px] text-amber-500 font-bold uppercase tracking-widest block">Simulated Payment Gateway</span>
              <h4 className="font-sans font-bold text-slate-200 text-sm mt-1">
                Amount Selected: <span className="text-amber-400 text-base">{selectedTier !== null ? tiers[selectedTier].price : "$0"}</span>
              </h4>
              <p className="text-[11px] text-slate-500 leading-normal mt-1">
                Complies securely with payment simulation rules. Real credit cards are not processed.
              </p>
            </div>
            <button
              onClick={handleDonate}
              disabled={loading}
              className="w-full md:w-auto px-6 py-3 bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white font-bold text-xs rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50"
              id="donate-submit-btn"
            >
              {loading ? "Authorizing Security Link..." : "Make Donation Support"}
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}
