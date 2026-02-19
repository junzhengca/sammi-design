# Portfolio Comments Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Implement a Word-like review comments system for the portfolio page with exact content matching the design.

**Architecture:** 
- Modify `WordLayout` to include a right-side comments panel.
- Create `CommentBubble` and `CommentTarget` components for the interactive system.
- Update `Home.jsx` with the specific content and comment data.

**Tech Stack:** React, Tailwind CSS, Lucide React icons.

---

### Task 1: Create Comment Components

**Files:**
- Create: `src/components/CommentBubble.jsx`
- Create: `src/components/CommentTarget.jsx`

**Step 1: Create CommentBubble component**

```jsx
import React from 'react';

const CommentBubble = ({ comment, isActive, onClick }) => {
  return (
    <div 
      className={`
        p-3 mb-4 rounded-lg border text-sm transition-all cursor-pointer shadow-sm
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
      <p className="text-gray-800 leading-snug">{comment.content}</p>
    </div>
  );
};

export default CommentBubble;
```

**Step 2: Create CommentTarget component**

```jsx
import React from 'react';

const CommentTarget = ({ children, isActive, onClick }) => {
  return (
    <span 
      className={`
        transition-colors duration-200 cursor-pointer rounded
        ${isActive ? 'bg-red-100/50' : 'hover:bg-gray-100'}
      `}
      onClick={onClick}
    >
      {children}
    </span>
  );
};

export default CommentTarget;
```

**Step 3: Commit**

```bash
git add src/components/CommentBubble.jsx src/components/CommentTarget.jsx
git commit -m "feat: add CommentBubble and CommentTarget components"
```

---

### Task 2: Update WordLayout to Support Comments

**Files:**
- Modify: `src/components/WordLayout.jsx`

**Step 1: Update WordLayout to accept comments prop and render sidebar**

Modify `src/components/WordLayout.jsx` to:
1. Accept `comments` (array), `activeCommentId` (string), and `onCommentClick` (function) props.
2. Add a right sidebar container.
3. Adjust main content width/layout to accommodate the sidebar.

```jsx
// ... imports
import CommentBubble from './CommentBubble';

const WordLayout = ({ 
  children, 
  fileName, 
  sections = [], 
  activeSection, 
  onSectionClick,
  comments = [],
  activeCommentId,
  onCommentClick
}) => {
  // ... existing state

  return (
    <div className="flex flex-col h-screen bg-[#F3F3F3] overflow-hidden font-sans text-gray-900">
      <TitleBar fileName={fileName} />
      <Ribbon />
      
      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar (Navigation Pane) - Existing */}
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
        <div className="flex-1 bg-[#F3F3F3] overflow-y-auto flex justify-center relative">
          <div className="flex justify-center w-full p-4 md:p-8">
            {/* A4 Paper Container */}
            <div className="bg-white shadow-lg w-full max-w-[816px] min-h-[1056px] p-8 md:p-[96px] relative mx-4 transition-all duration-300 ease-in-out">
              {children}
            </div>

            {/* Comments Track (Right Sidebar) */}
            {comments.length > 0 && (
              <div className="hidden xl:block w-80 flex-shrink-0 ml-4 pt-8">
                <div className="sticky top-8">
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 px-2">Comments</h3>
                  {comments.map(comment => (
                    <CommentBubble 
                      key={comment.id}
                      comment={comment}
                      isActive={activeCommentId === comment.id}
                      onClick={() => onCommentClick(comment.id)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <StatusBar />
    </div>
  );
};

export default WordLayout;
```

**Step 2: Commit**

```bash
git add src/components/WordLayout.jsx
git commit -m "feat: add comments sidebar to WordLayout"
```

---

### Task 3: Update Home Page Content and Wire Up Comments

**Files:**
- Modify: `src/pages/Home.jsx`

**Step 1: Define comments data**

```javascript
const comments = [
  {
    id: 'c1',
    targetId: 'cluttr-app',
    author: 'Sammi Li',
    content: "Look at this interactions! We reduced the steps from 5 to 2. The 'scan' feature is the hero here.",
    date: 'Now'
  }
];
```

**Step 2: Update Home component state**

```javascript
const [activeCommentId, setActiveCommentId] = useState(null);

const handleCommentClick = (id) => {
  setActiveCommentId(id === activeCommentId ? null : id);
};
```

**Step 3: Update Content to match image exactly**

- Header: "Sammi Li", "Founder & Product Designer • Toronto, CA"
- Summary: "Founder of Cluttr..."
- Selected Works:
  - Cluttr App (Founder)
  - Savi Finance (UX Designer)
  - Wishing Pool App (UX Designer)

**Step 4: Implement CommentTarget wrapper**

Wrap the Cluttr App section with `CommentTarget`.

```jsx
<CommentTarget 
  isActive={activeCommentId === 'c1'} 
  onClick={() => handleCommentClick('c1')}
>
  {/* Cluttr App Content */}
</CommentTarget>
```

**Step 5: Add Placeholder Image**

Use `https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop` or similar as placeholder.

**Step 6: Commit**

```bash
git add src/pages/Home.jsx
git commit -m "feat: update Home content and integrate comments"
```
