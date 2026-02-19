import React from 'react';

const CommentBubble = ({ comment, isActive, onClick }) => {
  return (
    <div
      className={`
        p-3 mb-4 rounded-lg border text-sm transition-all duration-300 ease-in-out cursor-pointer shadow-sm
        ${isActive
          ? 'bg-red-50 border-red-200 ring-1 ring-red-200'
          : 'bg-white border-gray-200 hover:border-red-100'
        }
      `}
      onClick={onClick}
    >
      <div className="flex justify-between items-center mb-1">
        <span className="font-bold text-xs text-gray-700">{comment.author}</span>
        {comment.date && <span className="text-xs text-gray-400">{comment.date}</span>}
      </div>
      {comment.image && (
        <div className="mb-2 rounded overflow-hidden border border-gray-200">
          <img
            src={comment.image}
            alt="Comment preview"
            className="w-full h-auto object-cover"
          />
        </div>
      )}
      <p className="text-gray-800 leading-snug">{comment.content}</p>
    </div>
  );
};

export default CommentBubble;
