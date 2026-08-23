import React, { useState } from 'react';
import { 
  Home, 
  Settings, 
  Calendar, 
  Newspaper, 
  Users, 
  UserCheck, 
  FileText, 
  ChevronDown,
  Menu,
  X
} from 'lucide-react';

export default function OvalHeaderBar({ activeSection = "cover", onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Team");

  const navItems = [
    { name: "Home", icon: Home, hasDropdown: false },
    { name: "About", icon: Settings, hasDropdown: false },
    { name: "Events", icon: Calendar, hasDropdown: true },
    { name: "Blog", icon: Newspaper, hasDropdown: false },
    { name: "Team", icon: Users, hasDropdown: false, isCurrentPage: true },
    { name: "Volunteer", icon: UserCheck, hasDropdown: true },
    { name: "More", icon: FileText, hasDropdown: true },
  ];

  const handleTabClick = (item) => {
    setActiveTab(item.name);
    if (item.name === "Team" || item.name === "Home") {
      if (onNavigate) onNavigate("cover");
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-5xl">
      {/* Desktop Floating Oval Bar */}
      <div className="bg-[#1C2536]/90 border border-slate-700/50 shadow-2xl backdrop-blur-md rounded-full px-3 md:px-5 py-2 flex items-center justify-between transition-all duration-300">
        
        {/* Mobile View: Logo / Brand + Menu Toggle */}
        <div className="flex md:hidden items-center justify-between w-full px-2">
          <div className="flex items-center gap-2 text-white font-script text-xl font-bold">
            <Users className="w-5 h-5 text-nss-sage" />
            <span>DJS NSS</span>
          </div>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-slate-300 hover:text-white rounded-lg focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Desktop Navigation Items */}
        <nav className="hidden md:flex items-center justify-center w-full gap-1 lg:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.name || item.isCurrentPage;

            return (
              <button
                key={item.name}
                onClick={() => handleTabClick(item)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-slate-700/80 text-white shadow-inner border border-slate-600/40' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <Icon className="w-4 h-4 opacity-90" />
                <span>{item.name}</span>
                {item.hasDropdown && (
                  <ChevronDown className="w-3.5 h-3.5 opacity-70 ml-0.5" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 bg-[#1C2536]/95 border border-slate-700/60 backdrop-blur-lg rounded-2xl p-4 shadow-2xl flex flex-col gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.name || item.isCurrentPage;

            return (
              <button
                key={item.name}
                onClick={() => handleTabClick(item)}
                className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-base font-medium transition-all ${
                  isActive 
                    ? 'bg-slate-700/80 text-white' 
                    : 'text-slate-300 hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-nss-sage" />
                  <span>{item.name}</span>
                </div>
                {item.hasDropdown && <ChevronDown className="w-4 h-4 opacity-70" />}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
