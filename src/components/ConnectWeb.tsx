import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Globe, Link, Copy, Check, Server, ShieldCheck, 
  Code, RefreshCw, LayoutGrid, CheckCircle2, AlertTriangle 
} from "lucide-react";

export default function ConnectWeb() {
  const [customDomain, setCustomDomain] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationStep, setVerificationStep] = useState<"idle" | "dns-pending" | "connected">("idle");
  const [copiedText, setCopiedText] = useState<string | null>(null);
  
  // Widget customization settings
  const [widgetHeight, setWidgetHeight] = useState("650");
  const [widgetTheme, setWidgetTheme] = useState("dark");
  const [widgetPrimaryColor, setWidgetPrimaryColor] = useState("#f59e0b"); // Amber-500

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleStartConnection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customDomain) return;
    setIsVerifying(true);
    
    // Simulate domain verification DNS query
    setTimeout(() => {
      setIsVerifying(false);
      setVerificationStep("dns-pending");
    }, 1500);
  };

  const handleVerifyDNS = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setVerificationStep("connected");
    }, 2000);
  };

  const resetDomainSetup = () => {
    setVerificationStep("idle");
    setCustomDomain("");
  };

  const embedCode = `<iframe 
  src="${window.location.origin}?embed=true&theme=${widgetTheme}&color=${encodeURIComponent(widgetPrimaryColor)}" 
  width="100%" 
  height="${widgetHeight}px" 
  style="border: none; border-radius: 16px; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.3);" 
  title="BizzyByte PDFs Widget"
  allow="microphone"
></iframe>`;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 sm:px-6 lg:px-8 text-left" id="connect-web-tab">
      
      {/* Header Info */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-4">
          <Globe size={13} className="animate-spin" />
          <span>Connect App with Website</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Website & Domain Integration
        </h1>
        <p className="mt-3 text-sm text-slate-400 leading-relaxed">
          Connect the BizzyByte PDFs toolkit to your own live website, link custom domains, or embed the smart PDF tools directly on your pages with copyable secure iframe modules.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Hand: Connect Custom Domain */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none"></div>
            
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2 mb-3">
              <Server size={18} className="text-amber-400" />
              1. Connect Custom Domain (CNAME/A)
            </h2>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Run this secure suite under your own professional web domain (e.g., <code className="text-slate-300 font-mono bg-slate-950 px-1 py-0.5 rounded">tools.yourbrand.com</code>).
            </p>

            {verificationStep === "idle" && (
              <form onSubmit={handleStartConnection} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Enter Custom Domain or Subdomain
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500 text-xs">
                      https://
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="tools.yourbrand.com"
                      value={customDomain}
                      onChange={(e) => setCustomDomain(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl pl-16 pr-4 py-3 text-xs text-white focus:outline-none placeholder-slate-600 font-semibold"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isVerifying}
                  className="w-full py-3 bg-amber-400 hover:bg-amber-500 disabled:bg-slate-800 text-slate-950 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition shadow-lg"
                >
                  {isVerifying ? (
                    <>
                      <RefreshCw size={14} className="animate-spin" />
                      Initializing verification secure tunnels...
                    </>
                  ) : (
                    <>
                      <Link size={14} />
                      Verify and Link Website Domain
                    </>
                  )}
                </button>
              </form>
            )}

            {verificationStep === "dns-pending" && (
              <div className="space-y-6">
                <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex gap-3 items-start">
                  <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                  <div className="text-xs">
                    <span className="font-bold text-slate-200">DNS Verification Pending</span>
                    <p className="text-slate-400 mt-1 leading-relaxed">
                      To complete mapping <span className="text-white font-mono">{customDomain}</span>, please configure your registrar's DNS zones with the records described below.
                    </p>
                  </div>
                </div>

                {/* Record Table */}
                <div className="space-y-3 font-mono text-left">
                  <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3 text-xs relative">
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mb-1">CNAME Record</span>
                    <div className="flex items-center justify-between text-slate-300">
                      <div>
                        <span className="text-slate-500">Host:</span> <span className="text-white">@</span>
                      </div>
                      <div>
                        <span className="text-slate-500">Points to:</span> <span className="text-amber-400">cname.bizzybyte.com</span>
                      </div>
                      <button 
                        onClick={() => handleCopy("cname.bizzybyte.com", "cname")}
                        className="p-1.5 hover:bg-slate-900 rounded-lg text-slate-400 hover:text-white transition"
                      >
                        {copiedText === "cname" ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                      </button>
                    </div>
                  </div>

                  <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3 text-xs relative">
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mb-1">TXT Verification (Ownership)</span>
                    <div className="flex items-center justify-between text-slate-300">
                      <div>
                        <span className="text-slate-500">Host:</span> <span className="text-white">_bizzybyte-verify</span>
                      </div>
                      <div>
                        <span className="text-slate-500">Value:</span> <span className="text-amber-400">verification-hash-349fjeio</span>
                      </div>
                      <button 
                        onClick={() => handleCopy("verification-hash-349fjeio", "txt")}
                        className="p-1.5 hover:bg-slate-900 rounded-lg text-slate-400 hover:text-white transition"
                      >
                        {copiedText === "txt" ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2.5 pt-1">
                  <button
                    onClick={handleVerifyDNS}
                    disabled={isVerifying}
                    className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-800 text-slate-950 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition shadow-lg"
                  >
                    {isVerifying ? (
                      <>
                        <RefreshCw size={13} className="animate-spin" />
                        Querying zones...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={13} />
                        I've configured DNS. Verify Now
                      </>
                    )}
                  </button>
                  <button
                    onClick={resetDomainSetup}
                    className="py-3 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {verificationStep === "connected" && (
              <div className="space-y-6 text-center py-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle2 size={24} className="animate-bounce" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Linked successfully</span>
                  <h3 className="text-lg font-bold text-white mt-1">{customDomain}</h3>
                  <p className="text-xs text-slate-400 mt-2 max-w-sm mx-auto leading-relaxed">
                    Domain propagation complete! Your users can now access BizzyByte PDFs tools directly at your personalized, securely encrypted web address.
                  </p>
                </div>

                <button
                  onClick={resetDomainSetup}
                  className="py-2 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl transition"
                >
                  Configure Another Domain
                </button>
              </div>
            )}

          </div>

          {/* Secure SSL block */}
          <div className="flex items-start gap-3 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5">
            <ShieldCheck className="text-emerald-400 shrink-0 mt-0.5" size={16} />
            <div className="text-xs">
              <span className="font-bold text-slate-200">Automated Free SSL encryption</span>
              <p className="text-slate-400 mt-1 leading-relaxed">
                We automatically provision and renew zero-cost Let's Encrypt SSL credentials for connected custom domains. Your conversions remain browser-isolated and fully encrypted.
              </p>
            </div>
          </div>
        </div>

        {/* Right Hand: Embed tools on existing website */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-2xl pointer-events-none"></div>

            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2 mb-3">
              <Code size={18} className="text-rose-400" />
              2. Embed Conversion Widget on Your Site
            </h2>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Embed the complete, responsive PDF & image converter tool suite directly onto your blog post, WordPress site, or landing page via copyable elements.
            </p>

            <div className="space-y-4 mb-6">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase">WIDGET HEIGHT (PX)</label>
                  <input
                    type="number"
                    value={widgetHeight}
                    onChange={(e) => setWidgetHeight(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase">THEME SETTING</label>
                  <select
                    value={widgetTheme}
                    onChange={(e) => setWidgetTheme(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  >
                    <option value="dark">Tech Cosmic Dark</option>
                    <option value="light">Classic Light Frame</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase">WIDGET ACCENT COLOR</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={widgetPrimaryColor}
                    onChange={(e) => setWidgetPrimaryColor(e.target.value)}
                    className="w-8 h-8 rounded-lg bg-transparent border border-slate-800 cursor-pointer focus:outline-none"
                  />
                  <input
                    type="text"
                    value={widgetPrimaryColor}
                    onChange={(e) => setWidgetPrimaryColor(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-2 text-xs text-white focus:outline-none font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Generated Code Area */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <span>Copy Embed Script</span>
                <span className="text-rose-400">WordPress / HTML compatible</span>
              </div>
              <div className="relative bg-slate-950 border border-slate-800 rounded-2xl p-4 font-mono text-[11px] text-slate-300 select-all overflow-x-auto whitespace-pre leading-relaxed">
                {embedCode}
                <button
                  onClick={() => handleCopy(embedCode, "embed")}
                  className="absolute top-2 right-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 p-2 rounded-xl text-slate-300 hover:text-white transition"
                  title="Copy Embed Iframe"
                >
                  {copiedText === "embed" ? (
                    <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-sans font-bold">
                      <Check size={11} /> Copied!
                    </span>
                  ) : (
                    <Copy size={13} />
                  )}
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
