import React, { useState } from 'react';
import WordLayout from '../components/WordLayout';
import CommentTarget from '../components/CommentTarget';
import IntentionalMisspell from '../components/IntentionalMisspell';
import { FileSpreadsheet } from 'lucide-react';

const comments = [
  {
    id: 'c1',
    targetId: 'solution-card-layout',
    author: 'Sammi Li',
    content: "I specifically chose to show the 'Pantry' view here because it demonstrates the card system most effectively.",
    date: 'Now',
  },
];

export default function Cluttr() {
  const [activeSection, setActiveSection] = useState('problem');
  const [activeTab, setActiveTab] = useState('high-fidelity');
  const [activeCommentId, setActiveCommentId] = useState(null);

  const handleCommentClick = (id) => {
    setActiveCommentId(id === activeCommentId ? null : id);
  };

  const sections = [
    { id: 'header', title: 'Cluttr App' },
    { id: 'problem', title: '01. PROBLEM STATEMENT' },
    { id: 'design', title: '2.0 DESIGN PROCESS' },
    { id: 'solution', title: '3.0 PROPOSED SOLUTION' },
    { id: 'metrics', title: '4.0 BUSINESS IMPACT & METRICS' },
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
      fileName="Cluttr_App_PRD.docx"
      sections={sections}
      activeSection={activeSection}
      onSectionClick={scrollToSection}
      comments={comments}
      activeCommentId={activeCommentId}
      onCommentClick={handleCommentClick}
    >
      <div className="font-serif text-gray-900 max-w-2xl mx-auto">
        {/* Document Header */}
        <div id="header" className="mb-8">
          <div className="flex justify-between items-start">
            <span className="text-xs text-gray-400 uppercase tracking-widest">CLUTTR APP</span>
            <span className="text-xs text-gray-400 uppercase tracking-widest">CONFIDENTIAL</span>
          </div>
          <h1 className="text-4xl font-bold mt-4 mb-6">
            <IntentionalMisspell suggestion="Do you mean Clutter?">Cluttr</IntentionalMisspell> App
          </h1>
          <div className="border border-gray-200 rounded p-4 text-sm">
            <div className="flex justify-between mb-2">
              <span>
                <span className="text-gray-500">Document Type:</span>{' '}
                <span className="text-gray-900">PRD</span>
              </span>
              <span>
                <span className="text-gray-500">Date:</span>{' '}
                <span className="text-gray-900">Feb 4, 2026</span>
              </span>
            </div>
            <div className="flex justify-between">
              <span>
                <span className="text-gray-500">Author:</span>{' '}
                <span className="text-gray-900">Sammi</span>
              </span>
              <span>
                <span className="text-gray-500">Version:</span>{' '}
                <span className="text-gray-900">2.0.2</span>
              </span>
            </div>
          </div>
        </div>

        {/* 01. PROBLEM STATEMENT */}
        <section id="problem" className="mb-12">
          <h2 className="text-sm font-bold text-blue-800 uppercase tracking-widest mb-4">
            01. PROBLEM STATEMENT
          </h2>
          <p className="text-lg leading-relaxed text-gray-800 mb-4">
            Users forget expiration dates, leading to 30% food waste. Market analysis revealed a gap in
            user retention due to interface complexity.
          </p>
          <blockquote className="border-l-4 border-blue-200 pl-4 pr-6 py-2 my-4 bg-gray-50/80 italic text-gray-700">
            <p className="mb-1">
              &quot;Users are abandoning the cart because they don&apos;t trust the transaction speed. We
              need to make it feel instant.&quot;
            </p>
            <cite className="text-sm font-normal not-italic text-gray-500 block text-right">
              - CTO Interview, Q3 2024
            </cite>
          </blockquote>
        </section>

        {/* 2.0 DESIGN PROCESS */}
        <section id="design" className="mb-12">
          <h2 className="text-sm font-bold text-blue-800 uppercase tracking-widest mb-4">
            2.0 DESIGN PROCESS
          </h2>
          <p className="text-lg leading-relaxed text-gray-800 mb-4">
            The project followed a standard Double Diamond approach:
          </p>
          <ul className="list-none space-y-2 text-gray-800">
            <li>
              <strong>Discover:</strong> Competitor audit of 5 major apps.
            </li>
            <li>
              <strong>Define:</strong> Created 3 personas focused on &quot;Speed&quot; and &quot;Trust&quot;.
            </li>
            <li>
              <strong>Develop:</strong> Wireframed 20+ screens in Figma.
            </li>
            <li>
              <strong>Deliver:</strong> High-fidelity prototype with React Native handoff.
            </li>
          </ul>
        </section>

        {/* 3.0 PROPOSED SOLUTION */}
        <section id="solution" className="mb-12">
          <h2 className="text-sm font-bold text-blue-800 uppercase tracking-widest mb-4">
            3.0 PROPOSED SOLUTION
          </h2>
          <p className="text-lg leading-relaxed text-gray-800 mb-2">
            <CommentTarget
              isActive={activeCommentId === 'c1'}
              onClick={() => handleCommentClick('c1')}
              commentNumber={1}
              commentsPanelOpen={!!activeCommentId}
              triggerOnTextClick
            >
              <span className="bg-yellow-200/80 px-0.5 rounded-sm hover:bg-yellow-300/80 transition-colors">
                The final design utilizes a card-based layout to segment information
              </span>
            </CommentTarget>
            . Below is the comparison between the initial wireframe and the shipped UI.
          </p>

          {/* Interface Evolution */}
          <div className="mt-8">
            <p className="text-xs text-gray-400 text-right mb-2">Figure 3.1: Interface Evolution</p>
            <div className="flex gap-2 mb-4">
              <button
                type="button"
                onClick={() => setActiveTab('wireframe')}
                className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
                  activeTab === 'wireframe'
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Wireframe
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('high-fidelity')}
                className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
                  activeTab === 'high-fidelity'
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                High-Fidelity
              </button>
            </div>

            {/* App Store Preview Banner */}
            <div className="flex gap-4 justify-center items-end py-8 overflow-x-auto">
              <img 
                src="/Rectangle 4259.png" 
                alt="App Store Preview - Cluttr App Screenshots" 
                className="max-w-full h-auto"
              />
            </div>

            <p className="text-sm text-gray-600 italic mt-4">
              Key UX Decision: The &quot;Scan&quot; button is placed in the bottom right (thumb zone) to
              encourage quick capturing of items, directly addressing the &quot;Time-to-task&quot; KPI.
            </p>
          </div>
        </section>

        {/* 4.0 BUSINESS IMPACT & METRICS */}
        <section id="metrics" className="mb-12">
          <h2 className="text-sm font-bold text-blue-800 uppercase tracking-widest mb-4">
            4.0 BUSINESS IMPACT & METRICS
          </h2>
          <p className="text-lg leading-relaxed text-gray-800 mb-4">
            Data collected 30 days post-launch via Mixpanel.
          </p>
          <div className="flex items-center gap-2 mb-3 text-sm text-gray-600">
            <FileSpreadsheet className="w-4 h-4 text-green-600" />
            <span>Sheet1-Q4_Results.xlsx</span>
          </div>
          <div className="border border-gray-200 rounded overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Metric</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Value</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Change</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-200">
                  <td className="py-3 px-4">Retention Rate</td>
                  <td className="py-3 px-4">48%</td>
                  <td className="py-3 px-4">
                    <span className="text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded">
                      ▲ 15%
                    </span>
                  </td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="py-3 px-4">Time to Task</td>
                  <td className="py-3 px-4">1m 20s</td>
                  <td className="py-3 px-4">
                    <span className="text-green-600 font-medium bg-green-50/50 px-2 py-0.5 rounded">
                      ▼ 40%
                    </span>
                  </td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="py-3 px-4">App Rating</td>
                  <td className="py-3 px-4">4.8 star</td>
                  <td className="py-3 px-4">
                    <span className="text-gray-500 bg-gray-50 px-2 py-0.5 rounded">-Stable</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </WordLayout>
  );
}
