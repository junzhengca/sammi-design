import React, { useRef, useEffect } from 'react';
import { MessageSquare } from 'lucide-react';

const CommentTarget = ({ children, isActive, onClick, commentNumber, commentsPanelOpen, triggerOnTextClick }) => {
  const contentRef = useRef(null);
  const buttonRef = useRef(null);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    const updateButtonPosition = () => {
      if (contentRef.current && buttonRef.current) {
        const wordPage = contentRef.current.closest('.bg-white.shadow-lg');
        if (wordPage) {
          const contentRect = contentRef.current.getBoundingClientRect();
          const pageRect = wordPage.getBoundingClientRect();
          // Fixed position: viewport-relative. Center of content vertically, right edge of Word page.
          const topPx = contentRect.top + contentRect.height / 2;
          const rightPx = window.innerWidth - pageRect.right + 4;
          buttonRef.current.style.top = `${topPx}px`;
          buttonRef.current.style.right = `${rightPx}px`;
        }
      }
    };

    let rafId;
    const scheduleUpdate = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateButtonPosition);
    };

    // Resolve scroll container when content is mounted (may be after first paint)
    const attachScrollListener = () => {
      const scrollContainer = contentRef.current?.closest('.overflow-y-auto');
      if (scrollContainer && scrollContainer !== scrollContainerRef.current) {
        scrollContainerRef.current?.removeEventListener('scroll', scheduleUpdate);
        scrollContainerRef.current = scrollContainer;
        scrollContainer.addEventListener('scroll', scheduleUpdate, { passive: true });
      }
    };

    updateButtonPosition();
    attachScrollListener();
    const t = setTimeout(attachScrollListener, 0);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      clearTimeout(t);
      scrollContainerRef.current?.removeEventListener('scroll', scheduleUpdate);
      scrollContainerRef.current = null;
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [commentsPanelOpen]);

  const handleTrigger = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onClick();
  };

  return (
    <>
      <span
        ref={contentRef}
        className={`relative inline-block ${triggerOnTextClick ? 'cursor-pointer select-none' : ''} ${triggerOnTextClick && isActive ? 'ring-2 ring-blue-200 ring-offset-1 rounded-sm' : ''}`}
        onClick={triggerOnTextClick ? handleTrigger : undefined}
        onKeyDown={triggerOnTextClick ? (e) => e.key === 'Enter' && handleTrigger(e) : undefined}
        role={triggerOnTextClick ? 'button' : undefined}
        tabIndex={triggerOnTextClick ? 0 : undefined}
        aria-label={triggerOnTextClick ? 'View comment' : undefined}
      >
        {children}
      </span>
      {!triggerOnTextClick && (
        <button
          ref={buttonRef}
          onClick={handleTrigger}
          className={`
            fixed inline-flex items-center gap-1 px-2 py-1 rounded-full
            bg-gray-200 border border-blue-500 text-blue-500 text-xs font-medium
            cursor-pointer shadow-sm hover:bg-gray-300 whitespace-nowrap z-10
            transition-[box-shadow,background-color,transform] duration-200 ease-in-out
            ${isActive ? 'ring-2 ring-blue-200 scale-105' : ''}
          `}
          style={{ transform: 'translateY(-50%)' }}
          aria-label="Preview comment"
        >
          <MessageSquare className="w-3 h-3" />
          <span>Preview</span>
        </button>
      )}
    </>
  );
};

export default CommentTarget;
