import React from 'react';
import { Search, ChevronDown, ChevronRight, FileText } from 'lucide-react';

const Sidebar = ({ sections = [], activeSection, onSectionClick }) => {
  return (
    <div className="w-64 bg-white border-r border-[#E5E5E5] flex flex-col h-full">
      {/* Sidebar Header */}
      <div className="p-4 border-b border-[#E5E5E5]">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Navigation</h2>
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search document" 
            className="w-full bg-white border border-gray-300 rounded pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      {/* Tabs (Headings, Pages, Results) */}
      <div className="flex border-b border-[#E5E5E5] bg-white">
        <button className="flex-1 py-2 text-xs font-medium text-blue-600 border-b-2 border-blue-600">Headings</button>
        <button className="flex-1 py-2 text-xs font-medium text-gray-500 hover:bg-gray-50">Pages</button>
        <button className="flex-1 py-2 text-xs font-medium text-gray-500 hover:bg-gray-50">Results</button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto bg-white p-2">
        <div className="flex flex-col gap-1">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => onSectionClick(section.id)}
              className={`text-left px-3 py-1.5 rounded text-sm flex items-center gap-2 group transition-colors ${
                activeSection === section.id 
                  ? 'bg-[#CCE8FF] text-black' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {/* Indentation based on level if needed, for now flat */}
              <span className="w-4 h-4 flex items-center justify-center">
                 {/* Placeholder for expand/collapse if hierarchical */}
                 <span className="w-1 h-1 rounded-full bg-gray-400 group-hover:bg-gray-600"></span>
              </span>
              <span className="truncate">{section.title}</span>
            </button>
          ))}
          
          {sections.length === 0 && (
            <div className="text-center text-gray-400 text-xs py-8 italic">
              No headings found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
