import React from "react";
import { motion, AnimatePresence } from "motion/react";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import ToolGrid from "./components/ToolGrid";
import ToolProcessor from "./components/ToolProcessor";
import PrivacyPolicy from "./components/PrivacyPolicy";
import About from "./components/About";
import Blogs from "./components/Blogs";
import Donate from "./components/Donate";
import ConnectWeb from "./components/ConnectWeb";
import AdBanner from "./components/AdBanner";
import SquareAd from "./components/SquareAd";
import { Tool } from "./data/tools";
import { HelpCircle, ChevronRight, Layers, Home } from "lucide-react";

export default function App() {
  const [currentTab, setCurrentTab] = React.useState<string>("home");
  const [selectedTool, setSelectedTool] = React.useState<Tool | null>(null);
  const [searchQuery, setSearchQuery] = React.useState<string>("");

  const handleSelectTool = (tool: Tool) => {
    setSelectedTool(tool);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleClearTool = () => {
    setSelectedTool(null);
  };

  const handleChangeTab = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-950 font-sans text-slate-100 overflow-x-hidden antialiased selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Visual background lights for Cosmic Tech Slate atmosphere */}
      <div className="absolute top-0 left-0 right-0 h-[400px] bg-gradient-to-b from-rose-500/5 via-amber-500/5 to-transparent pointer-events-none"></div>
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Sticky Header Navigation */}
      <Navigation 
        currentTab={currentTab} 
        onChangeTab={handleChangeTab} 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onClearTool={handleClearTool}
      />

      {/* Breadcrumb row showing active path directory for perfect architectural precision */}
      <div className="bg-slate-900/40 border-b border-slate-900 text-xs py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 text-slate-500 font-medium">
          <span className="hover:text-slate-300 cursor-pointer flex items-center gap-1" onClick={() => { handleClearTool(); handleChangeTab("home"); }}>
            <Home size={12} /> Home
          </span>
          <ChevronRight size={12} className="text-slate-700" />
          <span className="uppercase tracking-wide text-slate-400 capitalize">{currentTab.replace("-", " ")}</span>
          {selectedTool && currentTab === "home" && (
            <>
              <ChevronRight size={12} className="text-slate-700" />
              <span className="text-amber-500 font-semibold">{selectedTool.name}</span>
            </>
          )}
        </div>
      </div>

      {/* Global Sponsor Ad Banner */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <AdBanner />
      </div>

      {/* Main content body container */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {currentTab === "home" ? (
            selectedTool ? (
              <motion.div 
                key="workspace"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                id="workspace-view"
              >
                <ToolProcessor tool={selectedTool} onBack={handleClearTool} />
              </motion.div>
            ) : (
              <motion.div 
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                id="explorer-view"
              >
                <ToolGrid 
                  onSelectTool={handleSelectTool} 
                  searchQuery={searchQuery} 
                  onSearchChange={setSearchQuery} 
                />
              </motion.div>
            )
          ) : currentTab === "connect" ? (
            <ConnectWeb key="connect" />
          ) : currentTab === "about" ? (
            <About key="about" />
          ) : currentTab === "privacy" ? (
            <PrivacyPolicy key="privacy" />
          ) : currentTab === "blogs" ? (
            <Blogs key="blogs" />
          ) : currentTab === "donate" ? (
            <Donate key="donate" />
          ) : null}
        </AnimatePresence>
      </main>

      {/* Global Bottom Sponsor Ad */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-slate-900/60 pt-4 pb-6 mt-4">
        <SquareAd />
      </div>

      {/* Shared Visual Footer */}
      <Footer onChangeTab={handleChangeTab} onClearTool={handleClearTool} />

    </div>
  );
}
