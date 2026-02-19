import React, { useState } from 'react';
import { 
  Clipboard, Copy, Scissors, PaintBucket, 
  Bold, Italic, Underline, Strikethrough, Subscript, Superscript, 
  AlignLeft, AlignCenter, AlignRight, AlignJustify, 
  List, ListOrdered, Indent, Outdent, 
  Type, Highlighter, Link, Image, Table, 
  Layout, Grid, FileText, CheckSquare, Eye,
  Pen, Pencil, Eraser, Circle, Square,
  Palette, Layers, Paintbrush, Sparkles,
  Columns, Ruler, FlipHorizontal, BookOpen,
  BookMarked, Captions, Quote, Hash,
  Mail, Send, Tag, Merge, Users,
  MessageSquare, SpellCheck, Shield, GitMerge
} from 'lucide-react';

const RibbonTab = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-1.5 text-sm font-medium transition-colors border-b-2 ${
      active 
        ? 'text-blue-600 border-blue-600 bg-white' 
        : 'text-gray-600 border-transparent hover:bg-gray-100'
    }`}
  >
    {label}
  </button>
);

const RibbonGroup = ({ label, children }) => (
  <div className="flex flex-col items-center px-4 border-r border-gray-200 last:border-r-0 h-full justify-between py-1">
    <div className="flex gap-2 items-center justify-center h-full">
      {children}
    </div>
    <span className="text-[10px] text-gray-400 uppercase tracking-wider font-medium mt-1">{label}</span>
  </div>
);

const IconButton = ({ icon: Icon, label, active, size = "sm" }) => (
  <button className={`flex flex-col items-center justify-center gap-1 rounded hover:bg-gray-100 p-1 transition-colors ${active ? 'bg-gray-200' : ''}`}>
    <Icon className={`${size === "lg" ? "w-6 h-6" : "w-4 h-4"} text-gray-700`} />
    {label && <span className="text-[10px] text-gray-600">{label}</span>}
  </button>
);

const RIBBON_TABS = ['Home', 'Insert', 'Draw', 'Design', 'Layout', 'References', 'Mailings', 'Review', 'View'];
const TABS_WITH_CONTENT = ['Home', 'Insert', 'Draw', 'Design', 'Layout', 'References', 'Mailings', 'Review', 'View'];

const Ribbon = () => {
  const [activeTab, setActiveTab] = useState('Home');

  return (
    <div className="bg-[#F3F3F3] border-b border-[#E5E5E5] flex flex-col shadow-sm sticky top-0 z-50">
      {/* Tabs */}
      <div className="flex px-2 border-b border-gray-200 bg-[#F3F3F3]">
        {RIBBON_TABS.map(tab => (
          <RibbonTab 
            key={tab} 
            label={tab} 
            active={activeTab === tab} 
            onClick={() => setActiveTab(tab)} 
          />
        ))}
      </div>

      {/* Toolbar - height fits group labels (e.g. CLIPBOARD) and icons without clipping */}
      <div className="h-28 bg-[#F9F9F9] flex items-center px-2 overflow-x-auto overflow-y-hidden scrollbar-hide">
        {activeTab === 'Home' && (
          <React.Fragment>
            <RibbonGroup label="Clipboard">
              <div className="flex flex-col gap-1">
                <IconButton icon={Clipboard} label="Paste" size="lg" />
              </div>
              <div className="flex flex-col gap-1">
                <IconButton icon={Scissors} />
                <IconButton icon={Copy} />
                <IconButton icon={PaintBucket} />
              </div>
            </RibbonGroup>

            <RibbonGroup label="Font">
              <div className="flex flex-col gap-2">
                <div className="flex gap-1 items-center bg-white border border-gray-300 rounded px-1">
                  <span className="text-xs w-24 px-1 py-0.5 border-r border-gray-200">Calibri</span>
                  <span className="text-xs w-8 px-1 py-0.5 text-center">11</span>
                </div>
                <div className="flex gap-0.5">
                  <IconButton icon={Bold} active />
                  <IconButton icon={Italic} />
                  <IconButton icon={Underline} />
                  <IconButton icon={Strikethrough} />
                  <IconButton icon={Subscript} />
                  <IconButton icon={Superscript} />
                  <IconButton icon={Type} />
                  <IconButton icon={Highlighter} />
                </div>
              </div>
            </RibbonGroup>

            <RibbonGroup label="Paragraph">
              <div className="flex flex-col gap-2">
                <div className="flex gap-1">
                  <IconButton icon={List} />
                  <IconButton icon={ListOrdered} />
                  <IconButton icon={Indent} />
                  <IconButton icon={Outdent} />
                </div>
                <div className="flex gap-1">
                  <IconButton icon={AlignLeft} active />
                  <IconButton icon={AlignCenter} />
                  <IconButton icon={AlignRight} />
                  <IconButton icon={AlignJustify} />
                </div>
              </div>
            </RibbonGroup>

            <RibbonGroup label="Styles">
              <div className="flex gap-2 h-16 overflow-hidden pr-2">
                <div className="flex flex-col items-center justify-center p-2 bg-white border border-blue-200 bg-blue-50 rounded w-20 cursor-pointer hover:bg-blue-100 transition-colors">
                  <span className="text-xl font-serif">AaBbCc</span>
                  <span className="text-[10px] text-blue-600 font-medium">Normal</span>
                </div>
                <div className="flex flex-col items-center justify-center p-2 hover:bg-gray-100 rounded w-20 cursor-pointer transition-colors border border-transparent hover:border-gray-200">
                  <span className="text-xl font-serif font-bold">AaBbCc</span>
                  <span className="text-[10px] text-gray-600">No Spac...</span>
                </div>
                <div className="flex flex-col items-center justify-center p-2 hover:bg-gray-100 rounded w-20 cursor-pointer transition-colors border border-transparent hover:border-gray-200">
                  <span className="text-xl font-serif text-blue-600">AaBbCc</span>
                  <span className="text-[10px] text-gray-600">Heading 1</span>
                </div>
              </div>
            </RibbonGroup>
          </React.Fragment>
        )}

        {activeTab === 'Insert' && (
          <React.Fragment>
            <RibbonGroup label="Pages">
              <IconButton icon={FileText} label="Cover Page" size="lg" />
              <IconButton icon={FileText} label="Blank Page" size="lg" />
            </RibbonGroup>
            <RibbonGroup label="Tables">
              <IconButton icon={Table} label="Table" size="lg" />
            </RibbonGroup>
            <RibbonGroup label="Illustrations">
              <IconButton icon={Image} label="Pictures" size="lg" />
              <IconButton icon={Layout} label="Shapes" size="lg" />
            </RibbonGroup>
            <RibbonGroup label="Links">
              <IconButton icon={Link} label="Link" size="lg" />
            </RibbonGroup>
          </React.Fragment>
        )}

        {activeTab === 'Draw' && (
          <React.Fragment>
            <RibbonGroup label="Pens">
              <IconButton icon={Pen} label="Pen" size="lg" />
              <IconButton icon={Pencil} label="Pencil" size="lg" />
              <IconButton icon={Highlighter} label="Highlighter" size="lg" />
            </RibbonGroup>
            <RibbonGroup label="Tools">
              <IconButton icon={Eraser} label="Eraser" size="lg" />
              <IconButton icon={PaintBucket} label="Fill" size="lg" />
            </RibbonGroup>
            <RibbonGroup label="Shapes">
              <IconButton icon={Circle} label="Circle" size="lg" />
              <IconButton icon={Square} label="Rectangle" size="lg" />
              <IconButton icon={Layout} label="More Shapes" size="lg" />
            </RibbonGroup>
          </React.Fragment>
        )}

        {activeTab === 'Design' && (
          <React.Fragment>
            <RibbonGroup label="Themes">
              <IconButton icon={Palette} label="Themes" size="lg" />
              <IconButton icon={Paintbrush} label="Colors" size="lg" />
            </RibbonGroup>
            <RibbonGroup label="Document">
              <IconButton icon={Layers} label="Page Color" size="lg" />
              <IconButton icon={Sparkles} label="Effects" size="lg" />
            </RibbonGroup>
            <RibbonGroup label="Layout">
              <IconButton icon={Columns} label="Columns" size="lg" />
              <IconButton icon={BookOpen} label="Watermark" size="lg" />
            </RibbonGroup>
          </React.Fragment>
        )}

        {activeTab === 'Layout' && (
          <React.Fragment>
            <RibbonGroup label="Page Setup">
              <IconButton icon={Columns} label="Columns" size="lg" />
              <IconButton icon={Ruler} label="Margins" size="lg" />
              <IconButton icon={FlipHorizontal} label="Orientation" size="lg" />
            </RibbonGroup>
            <RibbonGroup label="Paragraph">
              <div className="flex gap-1">
                <IconButton icon={Indent} />
                <IconButton icon={Outdent} />
              </div>
            </RibbonGroup>
            <RibbonGroup label="Arrange">
              <IconButton icon={Layers} label="Bring Forward" size="lg" />
              <IconButton icon={Layers} label="Send Back" size="lg" />
            </RibbonGroup>
          </React.Fragment>
        )}

        {activeTab === 'References' && (
          <React.Fragment>
            <RibbonGroup label="Table of Contents">
              <IconButton icon={List} label="Table of Contents" size="lg" />
              <IconButton icon={ListOrdered} label="Add Text" size="lg" />
            </RibbonGroup>
            <RibbonGroup label="Citations">
              <IconButton icon={Quote} label="Insert Citation" size="lg" />
              <IconButton icon={BookMarked} label="Bibliography" size="lg" />
            </RibbonGroup>
            <RibbonGroup label="Captions">
              <IconButton icon={Captions} label="Insert Caption" size="lg" />
              <IconButton icon={Hash} label="Insert Table of Figures" size="lg" />
            </RibbonGroup>
          </React.Fragment>
        )}

        {activeTab === 'Mailings' && (
          <React.Fragment>
            <RibbonGroup label="Create">
              <IconButton icon={Mail} label="Envelopes" size="lg" />
              <IconButton icon={Tag} label="Labels" size="lg" />
            </RibbonGroup>
            <RibbonGroup label="Start Mail Merge">
              <IconButton icon={Send} label="Start Mail Merge" size="lg" />
              <IconButton icon={Merge} label="Select Recipients" size="lg" />
              <IconButton icon={Users} label="Edit Recipients" size="lg" />
            </RibbonGroup>
            <RibbonGroup label="Write & Insert">
              <IconButton icon={FileText} label="Insert Merge Field" size="lg" />
              <IconButton icon={Eye} label="Preview Results" size="lg" />
            </RibbonGroup>
          </React.Fragment>
        )}

        {activeTab === 'Review' && (
          <React.Fragment>
            <RibbonGroup label="Proofing">
              <IconButton icon={SpellCheck} label="Spelling" size="lg" />
              <IconButton icon={BookOpen} label="Thesaurus" size="lg" />
              <IconButton icon={FileText} label="Word Count" size="lg" />
            </RibbonGroup>
            <RibbonGroup label="Comments">
              <IconButton icon={MessageSquare} label="New Comment" size="lg" />
              <IconButton icon={MessageSquare} label="Delete" size="lg" />
            </RibbonGroup>
            <RibbonGroup label="Changes">
              <IconButton icon={GitMerge} label="Track Changes" size="lg" />
              <IconButton icon={GitMerge} label="Compare" size="lg" />
              <IconButton icon={Shield} label="Protect" size="lg" />
            </RibbonGroup>
          </React.Fragment>
        )}

        {activeTab === 'View' && (
          <React.Fragment>
            <RibbonGroup label="Views">
              <IconButton icon={FileText} label="Print Layout" size="lg" active />
              <IconButton icon={Layout} label="Web Layout" size="lg" />
            </RibbonGroup>
            <RibbonGroup label="Show">
              <div className="flex flex-col gap-1 items-start">
                <div className="flex items-center gap-2 text-xs text-gray-700">
                    <CheckSquare className="w-3 h-3 text-blue-600" /> Ruler
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-700">
                    <CheckSquare className="w-3 h-3 text-blue-600" /> Gridlines
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-700">
                    <CheckSquare className="w-3 h-3 text-blue-600" /> Navigation Pane
                </div>
              </div>
            </RibbonGroup>
            <RibbonGroup label="Zoom">
              <IconButton icon={Eye} label="100%" size="lg" />
            </RibbonGroup>
          </React.Fragment>
        )}

        {!TABS_WITH_CONTENT.includes(activeTab) && (
          <div className="flex items-center justify-center w-full h-full text-gray-400 italic text-sm">
            {activeTab} tools coming soon...
          </div>
        )}
      </div>
    </div>
  );
};

export default Ribbon;
