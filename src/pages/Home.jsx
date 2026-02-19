import React, { useState } from 'react';
import WordLayout from '../components/WordLayout';
import { ArrowRight, ExternalLink } from 'lucide-react';

export default function Home() {
  const [activeSection, setActiveSection] = useState('summary');

  const sections = [
    { id: 'header', title: 'Sammi Li' },
    { id: 'summary', title: '01. SUMMARY' },
    { id: 'works', title: '02. SELECTED WORKS' },
    { id: 'cluttr', title: '   • Cluttr App' },
    { id: 'manifesto', title: 'Manifesto' },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <WordLayout 
      fileName="Sammi_Portfolio_2026.docx" 
      sections={sections} 
      activeSection={activeSection}
      onSectionClick={scrollToSection}
    >
      <div className="font-serif text-gray-900 max-w-2xl mx-auto">
        {/* Header */}
        <div id="header" className="mb-12">
          <h1 className="text-5xl font-bold mb-4 font-serif">Sammi Li</h1>
          <p className="text-xl italic text-gray-600 border-b border-gray-300 pb-6 mb-8">
            Founder & Product Designer • Toronto, CA
          </p>
        </div>

        {/* 01. SUMMARY */}
        <section id="summary" className="mb-16">
          <h2 className="text-sm font-bold text-blue-800 uppercase tracking-widest mb-6">01. SUMMARY</h2>
          <p className="text-lg leading-relaxed text-gray-800 mb-6">
            Founder of <span className="font-bold">Cluttr (Featured on App Store)</span>. I combine Statistics with Media Theory to build sustainable interfaces. My work focuses on removing friction, not intuition.
          </p>
          <a href="#" className="inline-flex items-center text-gray-600 italic hover:text-blue-600 transition-colors group">
            <ArrowRight className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
            Read full Manifesto & Trajectory
          </a>
        </section>

        {/* 02. SELECTED WORKS */}
        <section id="works" className="mb-12">
          <h2 className="text-sm font-bold text-blue-800 uppercase tracking-widest mb-8">02. SELECTED WORKS</h2>
          
          {/* Cluttr App Card */}
          <div id="cluttr" className="border border-blue-100 bg-blue-50/30 rounded-lg p-6 mb-8 hover:shadow-md transition-shadow cursor-pointer group">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors">Cluttr App</h3>
                <p className="text-gray-600 mt-1 font-serif">An iOS utility to reduce household waste.</p>
              </div>
              <span className="bg-white border border-gray-200 text-gray-500 text-xs px-2 py-1 rounded uppercase tracking-wide font-sans">Founder</span>
            </div>
            
            <div className="flex gap-4 mt-6 overflow-x-auto pb-2 scrollbar-hide">
               {/* Placeholders for app screenshots */}
               <div className="w-32 h-64 bg-gray-200 rounded-lg flex-shrink-0 border border-gray-300 flex items-center justify-center text-gray-400 text-xs">Screen 1</div>
               <div className="w-32 h-64 bg-gray-200 rounded-lg flex-shrink-0 border border-gray-300 flex items-center justify-center text-gray-400 text-xs">Screen 2</div>
               <div className="w-32 h-64 bg-gray-200 rounded-lg flex-shrink-0 border border-gray-300 flex items-center justify-center text-gray-400 text-xs">Screen 3</div>
            </div>

            <div className="mt-4 flex justify-end">
               <button className="text-xs flex items-center gap-1 text-blue-600 hover:underline font-sans">
                 Preview <ExternalLink className="w-3 h-3" />
               </button>
            </div>
          </div>

          {/* Another Project Placeholder */}
          <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer group opacity-60 hover:opacity-100">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold text-gray-900">System Design</h3>
                <p className="text-gray-600 mt-1 font-serif">Design system for enterprise SaaS.</p>
              </div>
              <span className="bg-white border border-gray-200 text-gray-500 text-xs px-2 py-1 rounded uppercase tracking-wide font-sans">Lead</span>
            </div>
          </div>
        </section>
        
        {/* Footer / Manifesto Tease */}
        <section id="manifesto" className="pt-12 border-t border-gray-200">
            <p className="text-center text-gray-400 italic text-sm">
                "We shape our tools and thereafter our tools shape us."
            </p>
        </section>
      </div>
    </WordLayout>
  );
}
