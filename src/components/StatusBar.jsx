import React from 'react';
import { BookOpen, Layout, Grid, Minus, Plus } from 'lucide-react';

const StatusBar = ({ pageCount = 1, wordCount = 1205, zoom = 100, onZoomIn, onZoomOut }) => {
  return (
    <div className="h-6 bg-[#007AFF] text-white flex items-center justify-between px-2 text-[11px] font-medium select-none">
      {/* Left Info */}
      <div className="flex items-center gap-4">
        <div className="hover:bg-white/20 px-1 rounded cursor-pointer transition-colors">Page 1 of {pageCount}</div>
        <div className="hover:bg-white/20 px-1 rounded cursor-pointer transition-colors">{wordCount} words</div>
        <div className="hover:bg-white/20 px-1 rounded cursor-pointer transition-colors hidden sm:block">English (United States)</div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 border-r border-white/20 pr-2 hidden sm:flex">
          <button className="hover:bg-white/20 p-0.5 rounded transition-colors" title="Read Mode">
            <BookOpen className="w-3.5 h-3.5" />
          </button>
          <button className="bg-white/20 p-0.5 rounded transition-colors" title="Print Layout">
            <Layout className="w-3.5 h-3.5" />
          </button>
          <button className="hover:bg-white/20 p-0.5 rounded transition-colors" title="Web Layout">
            <Grid className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2 w-32">
          <button
            type="button"
            className="hover:bg-white/20 p-0.5 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={onZoomOut}
            disabled={zoom <= 50}
            title="Zoom out"
          >
            <Minus className="w-3 h-3" />
          </button>
          
          <div className="flex-1 h-1 bg-white/30 rounded-full relative group cursor-pointer">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-sm group-hover:scale-125 transition-transform"></div>
          </div>
          
          <button
            type="button"
            className="hover:bg-white/20 p-0.5 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={onZoomIn}
            disabled={zoom >= 200}
            title="Zoom in"
          >
            <Plus className="w-3 h-3" />
          </button>
          <span className="w-8 text-right">{zoom}%</span>
        </div>
      </div>
    </div>
  );
};

export default StatusBar;
