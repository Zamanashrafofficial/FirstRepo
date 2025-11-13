// Content script for Claude
console.log('Claude Privacy Manager loaded');

// Check initial hide state
chrome.storage.local.get(['claudeHidden'], (result) => {
  if (result.claudeHidden) {
    applyHideStyles();
  }
});

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'updateHideChats') {
    if (request.hidden) {
      applyHideStyles();
    } else {
      removeHideStyles();
    }
  }
});

function applyHideStyles() {
  document.documentElement.classList.add('privacy-mode-enabled');

  // Additional dynamic hiding for Claude elements
  const style = document.createElement('style');
  style.id = 'claude-privacy-style';
  style.textContent = `
    /* Hide chat history sidebar */
    div[data-testid="chat-sidebar"],
    nav.flex-shrink-0,
    .sidebar,
    aside.flex.flex-col {
      display: none !important;
    }

    /* Hide conversation list */
    div[role="list"],
    .conversation-list {
      display: none !important;
    }

    /* Hide individual chat items */
    a[href*="/chat/"],
    .chat-history-item {
      display: none !important;
    }

    /* Expand main content to full width */
    main,
    .main-content {
      margin-left: 0 !important;
      width: 100% !important;
      max-width: 100% !important;
    }

    /* Hide sidebar toggle buttons */
    button[aria-label*="sidebar"],
    button[aria-label*="menu"],
    .sidebar-toggle {
      display: none !important;
    }

    /* Hide project/organization selector if present */
    .project-selector,
    .organization-selector {
      display: none !important;
    }

    /* Privacy indicator */
    body::before {
      content: '🔒 Privacy Mode Active';
      position: fixed;
      top: 10px;
      right: 10px;
      background: #8b5cf6;
      color: white;
      padding: 8px 12px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
      z-index: 10000;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }

    /* Hide recent conversations */
    .recent-conversations,
    div[class*="recent"] {
      display: none !important;
    }
  `;

  // Remove existing style if present
  const existingStyle = document.getElementById('claude-privacy-style');
  if (existingStyle) {
    existingStyle.remove();
  }

  document.head.appendChild(style);
  console.log('Claude privacy mode enabled');
}

function removeHideStyles() {
  document.documentElement.classList.remove('privacy-mode-enabled');

  const style = document.getElementById('claude-privacy-style');
  if (style) {
    style.remove();
  }

  console.log('Claude privacy mode disabled');
}

// Auto-hide on page load if enabled
window.addEventListener('load', () => {
  chrome.storage.local.get(['claudeHidden'], (result) => {
    if (result.claudeHidden) {
      applyHideStyles();
    }
  });
});

// Monitor for dynamic content changes
const observer = new MutationObserver((mutations) => {
  chrome.storage.local.get(['claudeHidden'], (result) => {
    if (result.claudeHidden) {
      applyHideStyles();
    }
  });
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});
