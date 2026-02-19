import React, { useState, useEffect, useRef } from 'react';

/**
 * Wraps text with a squiggle red underline to indicate an intentional "misspell" or word play.
 * Click to show the tip (Word-style). Reusable for playful brand names (e.g. Cluttr → Clutter).
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Text to display with the squiggle underline
 * @param {string} [props.suggestion] - Tooltip main line, e.g. "Do you mean Clutter?"
 * @param {string} [props.explanation] - Tooltip subtext, e.g. "This is intentional"
 * @param {string} [props.className] - Additional CSS classes
 * @param {string} [props.as] - HTML element to render as (default: 'span')
 */
export default function IntentionalMisspell({
  children,
  suggestion,
  explanation,
  className = '',
  as: Component = 'span',
  ...rest
}) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  const hasTooltip = suggestion || explanation;

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleClick = (e) => {
    if (hasTooltip) {
      e.preventDefault();
      e.stopPropagation();
      setIsOpen((prev) => !prev);
    }
  };

  return (
    <Component
      ref={ref}
      className={`relative inline underline decoration-wavy decoration-red-500 decoration-2 underline-offset-2 cursor-pointer ${className}`.trim()}
      onClick={handleClick}
      {...rest}
    >
      {children}
      {hasTooltip && (
        <span
          role="tooltip"
          className={`absolute left-0 bottom-full mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg shadow-lg transition-opacity duration-150 z-50 max-w-[240px] text-left ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
        >
          <span className="block font-medium">{suggestion}</span>
          {explanation && (
            <span className="block text-xs text-gray-300 mt-0.5">{explanation}</span>
          )}
        </span>
      )}
    </Component>
  );
}
