# Design: Word-like Review Comments & Portfolio Content

## Overview
This design implements a portfolio page that mimics Microsoft Word's "Review" mode. It features a main document area with the portfolio content and a side panel for comments. The content will be updated to match the provided image exactly.

## 1. Layout Structure (`WordLayout.jsx`)
- **Main Document:** The central A4 paper container.
- **Comments Track (Right Sidebar):** A dedicated area to the right of the document for displaying comments.
  - This mimics Word's "Markup Area".
  - It will be responsive: on smaller screens, it might toggle or stack; on larger screens, it sits side-by-side.

## 2. Interactive Comments System
- **Data Structure:**
  ```javascript
  const comments = [
    {
      id: 'comment-1',
      targetId: 'cluttr-section', // ID of the element this comment refers to
      author: 'Reviewer',
      content: "Look at this interactions! We reduced the steps from 5 to 2. The 'scan' feature is the hero here.",
      highlight: true // Whether to highlight the text/element
    }
  ];
  ```
- **Interaction:**
  - **Hover/Click:** Hovering or clicking the "commented" text/element in the document will highlight the corresponding comment in the sidebar.
  - **Visuals:** The commented text will have a background highlight (like Word's comment highlight). The comment box will look like a Word comment bubble.

## 3. Content Updates (`Home.jsx`)
- **Header:** "Sammi Li", "Founder & Product Designer • Toronto, CA"
- **01. SUMMARY:**
  - Text: "Founder of Cluttr (Featured on App Store)..."
  - **Comment Target:** The text "Cluttr (Featured on App Store)" or the image will be the target for the comment.
- **02. SELECTED WORKS:**
  - **Cluttr App:** "An iOS utility to reduce household waste." (Founder) + Placeholder Image.
  - **Savi Finance:** "Crypto dashboard for non-tech savvy users." (UX Designer)
  - **Wishing Pool App:** "An iOS wishing app." (UX Designer)

## 4. Implementation Steps
1.  **Update `WordLayout`:** Add the right-side comments panel and logic to position/highlight comments.
2.  **Create `CommentBubble` Component:** The visual representation of the comment.
3.  **Update `Home.jsx`:** Rewrite the content to match the specs and wire up the comment data.
4.  **Styling:** Use Tailwind CSS to match the clean, minimal aesthetic of the image and Word's UI.

Does this design look correct to you?
