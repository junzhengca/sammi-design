import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import WordLayout from '../components/WordLayout';
import CommentTarget from '../components/CommentTarget';
import IntentionalMisspell from '../components/IntentionalMisspell';
import { ArrowRight } from 'lucide-react';

const comments = [
  {
    id: 'c1',
    targetId: 'cluttr-app',
    author: 'Sammi Li',
    content: "Look at this interactions! We reduced the steps from 5 to 2. The 'scan' feature is the hero here.",
    date: 'Now',
    image: '/Rectangle 4256.png',
  },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState('summary');
  const [activeCommentId, setActiveCommentId] = useState(null);

  const handleCommentClick = (id) => {
    setActiveCommentId(id === activeCommentId ? null : id);
  };

  const sections = [
    { id: 'header', title: 'Sammi Li' },
    { id: 'summary', title: '01. SUMMARY' },
    { id: 'works', title: '02. SELECTED WORKS' },
    { id: 'cluttr', title: '   • Cluttr App' },
    { id: 'savi', title: '   • Savi Finance' },
    { id: 'wishing', title: '   • Wishing Pool App' },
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
      comments={comments}
      activeCommentId={activeCommentId}
      onCommentClick={handleCommentClick}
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
            Founder of <span className="font-bold"><IntentionalMisspell suggestion="Do you mean Clutter?">Cluttr</IntentionalMisspell> (Featured on App Store)</span>. I combine Statistics with Media Theory to build sustainable interfaces. My work focuses on removing friction, not intuition.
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
          <Link to="/cluttr">
          <div id="cluttr" className="border border-blue-100 bg-blue-50/30 rounded-lg p-6 mb-8 hover:shadow-md transition-shadow cursor-pointer group relative">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <CommentTarget
                  isActive={activeCommentId === 'c1'}
                  onClick={() => handleCommentClick('c1')}
                  commentNumber={1}
                  commentsPanelOpen={!!activeCommentId}
                >
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors inline-block pr-2"><IntentionalMisspell suggestion="Do you mean Clutter?">Cluttr</IntentionalMisspell> App</h3>
                </CommentTarget>
                <p className="text-gray-600 mt-1 font-serif">An iOS utility to reduce household waste.</p>
              </div>
              <span className="bg-white border border-gray-200 text-gray-500 text-xs px-2 py-1 rounded uppercase tracking-wide font-sans">Founder</span>
            </div>
          </div>
          </Link>

          {/* Savi Finance */}
          <div id="savi" className="border border-gray-200 rounded-lg p-6 mb-8 hover:shadow-md transition-shadow cursor-pointer group">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Savi Finance</h3>
                <p className="text-gray-600 mt-1 font-serif">Financial wellness and savings platform.</p>
              </div>
              <span className="bg-white border border-gray-200 text-gray-500 text-xs px-2 py-1 rounded uppercase tracking-wide font-sans">UX Designer</span>
            </div>
          </div>

          {/* Wishing Pool App */}
          <div id="wishing" className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer group">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Wishing Pool App</h3>
                <p className="text-gray-600 mt-1 font-serif">Collaborative wishlist and gifting app.</p>
              </div>
              <span className="bg-white border border-gray-200 text-gray-500 text-xs px-2 py-1 rounded uppercase tracking-wide font-sans">UX Designer</span>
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
