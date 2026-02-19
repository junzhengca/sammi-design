import React from 'react';
import WordLayout from '../components/WordLayout';

export default function About() {
  const sections = [
    { id: 'bio', title: 'Biography' },
    { id: 'experience', title: 'Experience' },
    { id: 'education', title: 'Education' },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <WordLayout 
      fileName="About_Sammi.docx" 
      sections={sections} 
      onSectionClick={scrollToSection}
    >
      <div className="font-serif text-gray-900 max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 font-serif" id="bio">About Me</h1>
        
        <p className="text-lg leading-relaxed mb-6">
          I am a product designer based in Toronto, focusing on digital tools that enhance human capability rather than replace it.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4 border-b border-gray-200 pb-2" id="experience">Experience</h2>
        <div className="mb-6">
          <h3 className="font-bold text-lg">Senior Product Designer</h3>
          <p className="text-gray-600 italic">Tech Corp • 2023 - Present</p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-800">
            <li>Led design system migration for 50+ products.</li>
            <li>Mentored junior designers and established critique culture.</li>
          </ul>
        </div>

        <h2 className="text-2xl font-bold mt-12 mb-4 border-b border-gray-200 pb-2" id="education">Education</h2>
        <div>
          <h3 className="font-bold text-lg">University of Toronto</h3>
          <p className="text-gray-600 italic">B.A. in Media Studies & Computer Science</p>
        </div>
      </div>
    </WordLayout>
  );
}
