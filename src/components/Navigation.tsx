import React from "react";
import { 
  Layers, ShieldCheck, HelpCircle, Heart, NotebookText, 
  Search, Sun, Moon, Laptop, ChevronDown, Check, Globe
} from "lucide-react";

interface NavigationProps {
  currentTab: string;
  onChangeTab: (tab: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onClearTool: () => void;
}

export default function Navigation({
  currentTab,
  onChangeTab,
  searchQuery,
  onSearchChange,
  onClearTool
}: NavigationProps) {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);

  const navItems = [
    { id: "home", label: "Home", icon: Layers },
    { id: "connect", label: "Connect Web", icon: Globe },
    { id: "about", label: "About", icon: HelpCircle },
    { id: "privacy", label: "Privacy Policy", icon: ShieldCheck },
    { id: "blogs", label: "Blogs", icon: NotebookText },
    { id: "donate", label: "Donate", icon: Heart }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Section */}
          <div 
            onClick={() => {
              onClearTool();
              onChangeTab("home");
            }}
            className="flex items-center gap-2 cursor-pointer group"
            id="nav-logo"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-500 to-amber-500 flex items-center justify-center shadow-lg group-hover:scale-105 transition-all duration-300">
              <span className="font-sans font-bold text-lg text-white">B</span>
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-extrabold tracking-tight text-lg bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                Bizzy<span className="text-amber-400">Byte</span> PDFs
              </span>
              <span className="font-mono text-[9px] tracking-widest text-slate-400 uppercase -mt-1">
                Secure Online Toolkit
              </span>
            </div>
          </div>

          {/* Desktop Search Filter (Integrates search inside Header too for speedy use) */}
          <div className="hidden md:flex flex-1 max-w-sm mx-8">
            <div className="relative w-full">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <Search size={16} />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  if (currentTab !== "home") onChangeTab("home");
                }}
                className="w-full bg-slate-800/80 hover:bg-slate-800 focus:bg-slate-950 text-slate-100 placeholder-slate-400 text-sm rounded-lg pl-10 pr-4 py-1.5 border border-slate-700/60 focus:border-amber-500 focus:outline-none transition-all"
                placeholder="Search PDF & Image tools..."
                id="header-search-bar"
              />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const IconComp = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onChangeTab(item.id);
                    if (item.id === "home") onClearTool();
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? "bg-amber-500/20 text-amber-400 border border-amber-500/30 font-semibold"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/65"
                  }`}
                  id={`nav-tab-${item.id}`}
                >
                  <IconComp size={15} className={isActive ? "text-amber-400 animate-pulse" : "text-slate-400"} />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Mobile Menu Action */}
          <div className="lg:hidden relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-1 bg-slate-800/80 hover:bg-slate-800 text-slate-200 px-3 py-2 rounded-lg text-sm border border-slate-700"
              id="mobile-menu-btn"
            >
              <span>Menu</span>
              <ChevronDown size={14} className={`transform transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {dropdownOpen && (
              <div 
                className="absolute right-0 mt-2 w-52 rounded-xl bg-slate-800/95 border border-slate-700 shadow-2xl p-2 z-50 backdrop-blur-lg"
                id="mobile-dropdown-menu"
              >
                {navItems.map((item) => {
                  const IconComp = item.icon;
                  const isActive = currentTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onChangeTab(item.id);
                        if (item.id === "home") onClearTool();
                        setDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all ${
                        isActive 
                          ? "bg-amber-500/15 text-amber-400 font-semibold"
                          : "text-slate-300 hover:bg-slate-700/60 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <IconComp size={15} className="text-slate-400" />
                        {item.label}
                      </span>
                      {isActive && <Check size={14} className="text-amber-400" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}
