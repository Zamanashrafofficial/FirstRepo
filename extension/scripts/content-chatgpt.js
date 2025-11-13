// Content script for ChatGPT
console.log('ChatGPT Privacy Manager loaded');

// Check initial hide state
chrome.storage.local.get(['chatgptHidden'], (result) => {
  if (result.chatgptHidden) {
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

  // Additional dynamic hiding for ChatGPT elements
  const style = document.createElement('style');
  style.id = 'chatgpt-privacy-style';
  style.textContent = `
    /* Hide chat history sidebar */
    nav[aria-label="Chat history"],
    nav.flex.flex-col,
    div[data-testid="conversation-history"],
    .flex-shrink-0.overflow-x-hidden.bg-token-sidebar-surface-primary,
    aside {
      display: none !important;
    }

    /* Hide individual chat items */
    ol li,
    .group\\/conversation-li {
      display: none !important;
    }

    /* Expand main content to full width */
    main {
      margin-left: 0 !important;
      width: 100% !important;
    }

    /* Hide history toggle button */
    button[aria-label*="history"],
    button[aria-label*="sidebar"] {
      display: none !important;
    }

    /* Hide new chat suggestions */
    .flex.flex-col.gap-3.pb-3.text-center {
      display: none !important;
    }

    /* Privacy indicator */
    body::before {
      content: '🔒 Privacy Mode Active';
      position: fixed;
      top: 10px;
      right: 10px;
      background: #10a37f;
      color: white;
      padding: 8px 12px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
      z-index: 10000;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }
  `;

  // Remove existing style if present
  const existingStyle = document.getElementById('chatgpt-privacy-style');
  if (existingStyle) {
    existingStyle.remove();
  }

  document.head.appendChild(style);
  console.log('ChatGPT privacy mode enabled');
}

function removeHideStyles() {
  document.documentElement.classList.remove('privacy-mode-enabled');

  const style = document.getElementById('chatgpt-privacy-style');
  if (style) {
    style.remove();
  }

  console.log('ChatGPT privacy mode disabled');
}

// Auto-hide on page load if enabled
window.addEventListener('load', () => {
  chrome.storage.local.get(['chatgptHidden'], (result) => {
    if (result.chatgptHidden) {
      applyHideStyles();
    }
  });
});

// Monitor for dynamic content changes
const observer = new MutationObserver((mutations) => {
  chrome.storage.local.get(['chatgptHidden'], (result) => {
    if (result.chatgptHidden) {
      applyHideStyles();
    }
  });
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});
