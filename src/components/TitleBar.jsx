import React from 'react';
import { Search, Bell, User } from 'lucide-react';

const TitleBar = ({ fileName = "Sammi_Portfolio_2026.docx" }) => {
  return (
    <div className="h-10 bg-[#2B579A] border-b border-[#1E3A5F] flex items-center justify-between px-4 select-none">
      {/* Window Controls */}
      <div className="flex items-center gap-2 w-1/4">
        <div className="w-3 h-3 rounded-full bg-[#FF5F57] border border-[#E0443E] hover:bg-[#FF5F57]/80 transition-colors"></div>
        <div className="w-3 h-3 rounded-full bg-[#FEBC2E] border border-[#D89E24] hover:bg-[#FEBC2E]/80 transition-colors"></div>
        <div className="w-3 h-3 rounded-full bg-[#28C840] border border-[#1AAB29] hover:bg-[#28C840]/80 transition-colors"></div>
      </div>

      {/* File Name */}
      <div className="flex items-center justify-center w-2/4">
        <div className="flex items-center gap-2 px-3 py-1 rounded hover:bg-white/10 cursor-default transition-colors">
          <span className="text-sm font-medium text-white">{fileName}</span>
          <span className="text-xs text-white/80 bg-white/20 px-1.5 py-0.5 rounded">Saved</span>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center justify-end gap-4 w-1/4">
        <div className="relative w-48 hidden md:block">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-white/70" />
          <input 
            type="text" 
            placeholder="Search" 
            className="w-full bg-white/15 border border-white/20 rounded pl-8 pr-3 py-1 text-xs text-white placeholder:text-white/60 focus:outline-none focus:bg-white/25 focus:border-white/40 transition-all"
          />
        </div>
        <button className="p-1 hover:bg-white/10 rounded-full transition-colors">
          <Bell className="w-4 h-4 text-white/90" />
        </button>
        <button className="w-6 h-6 rounded-full bg-white/25 text-white flex items-center justify-center text-xs font-medium hover:bg-white/35 transition-colors border border-white/30">
          SL
        </button>
      </div>
    </div>
  );
};

export default TitleBar;
