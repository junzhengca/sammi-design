import React, { useState } from 'react';
import TitleBar from './TitleBar';
import Ribbon from './Ribbon';
import Sidebar from './Sidebar';
import StatusBar from './StatusBar';

const WordLayout = ({ children, fileName, sections = [], activeSection, onSectionClick }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex flex-col h-screen bg-[#F3F3F3] overflow-hidden font-sans text-gray-900">
      <TitleBar fileName={fileName} />
      <Ribbon />
      
      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar (Navigation Pane) */}
        {sidebarOpen && (
          <div className="hidden md:block h-full flex-shrink-0">
            <Sidebar 
              sections={sections} 
              activeSection={activeSection} 
              onSectionClick={onSectionClick} 
            />
          </div>
        )}

        {/* Main Content Area (Gray Background) */}
        <div className="flex-1 bg-[#F3F3F3] overflow-y-auto p-4 md:p-8 flex justify-center relative">
          {/* A4 Paper Container */}
          <div className="bg-white shadow-lg w-full max-w-[816px] min-h-[1056px] p-8 md:p-[96px] relative mx-auto my-4 transition-all duration-300 ease-in-out">
            {children}
          </div>
        </div>
      </div>

      <StatusBar />
    </div>
  );
};

export default WordLayout;
