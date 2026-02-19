import React, { useState } from 'react';
import TitleBar from './TitleBar';
import Ribbon from './Ribbon';
import Sidebar from './Sidebar';
import StatusBar from './StatusBar';
import CommentBubble from './CommentBubble';

const ZOOM_MIN = 50;
const ZOOM_MAX = 200;
const ZOOM_STEP = 10;

const WordLayout = ({
  children,
  fileName,
  sections = [],
  activeSection,
  onSectionClick,
  comments = [],
  activeCommentId,
  onCommentClick,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [zoom, setZoom] = useState(100);

  const handleZoomIn = () => setZoom((z) => Math.min(z + ZOOM_STEP, ZOOM_MAX));
  const handleZoomOut = () => setZoom((z) => Math.max(z - ZOOM_STEP, ZOOM_MIN));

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

        {/* Main Content Area */}
        <div className="flex-1 bg-[#F3F3F3] overflow-y-auto overflow-x-auto flex justify-center items-start relative min-h-0">
          <div
            className="flex justify-center w-full p-4 md:p-8"
            style={{ zoom: zoom / 100 }}
          >
            {/* A4 Paper Container */}
            <div className="bg-white shadow-lg w-full max-w-[816px] p-8 md:p-[96px] relative mx-4 transition-all duration-300 ease-in-out" style={{ fontFamily: "'Times New Roman', serif" }}>
              {children}
            </div>

            {/* Comments Track (Right Sidebar) - Only mount when a comment is open (desktop xl+) */}
            {comments.length > 0 && activeCommentId && (
              <div className="hidden xl:block w-80 flex-shrink-0 ml-4 pt-8 transition-all duration-300 ease-in-out">
                <div className="sticky top-8">
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 px-2">Comments</h3>
                  {comments
                    .filter((comment) => comment.id === activeCommentId)
                    .map((comment) => (
                      <CommentBubble
                        key={comment.id}
                        comment={comment}
                        isActive={true}
                        onClick={() => onCommentClick(comment.id)}
                      />
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile comment overlay - only when a comment is open, below xl */}
      {activeCommentId && comments.length > 0 && (
        <div
          className="xl:hidden fixed inset-0 z-40"
          aria-modal="true"
          role="dialog"
          aria-label="Comment"
        >
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => onCommentClick(activeCommentId)}
          />
          <div
            className="absolute bottom-0 left-0 right-0 z-50 max-h-[70vh] overflow-y-auto rounded-t-2xl bg-white shadow-2xl p-4 pb-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Comments</h3>
              <button
                type="button"
                onClick={() => onCommentClick(activeCommentId)}
                className="text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-1.5 rounded hover:bg-gray-100 transition-colors"
              >
                Close
              </button>
            </div>
            {comments
              .filter((comment) => comment.id === activeCommentId)
              .map((comment) => (
                <CommentBubble
                  key={comment.id}
                  comment={comment}
                  isActive={true}
                  onClick={() => onCommentClick(comment.id)}
                />
              ))}
          </div>
        </div>
      )}

      <StatusBar zoom={zoom} onZoomIn={handleZoomIn} onZoomOut={handleZoomOut} />
    </div>
  );
};

export default WordLayout;
