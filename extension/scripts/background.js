// Background Service Worker for Cookie Management

// Initialize storage with default settings
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    chatgptHidden: false,
    claudeHidden: false,
    chatgptCookies: [],
    claudeCookies: []
  });
  console.log('ChatGPT & Claude Privacy Manager initialized');
});

// Listen for messages from popup and content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'saveCookies') {
    saveCookiesForSite(request.site, request.cookies)
      .then(() => sendResponse({ success: true }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true;
  }

  if (request.action === 'loadCookies') {
    loadCookiesForSite(request.site)
      .then(cookies => sendResponse({ success: true, cookies }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true;
  }

  if (request.action === 'toggleHideChats') {
    toggleHideChats(request.site, request.hidden)
      .then(() => sendResponse({ success: true }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true;
  }

  if (request.action === 'getSettings') {
    chrome.storage.local.get(['chatgptHidden', 'claudeHidden'], (result) => {
      sendResponse({ success: true, settings: result });
    });
    return true;
  }

  if (request.action === 'exportCookies') {
    exportCookies(request.site)
      .then(cookies => sendResponse({ success: true, cookies }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true;
  }

  if (request.action === 'importCookies') {
    importCookies(request.site, request.cookies)
      .then(() => sendResponse({ success: true }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true;
  }
});

// Save cookies for a specific site
async function saveCookiesForSite(site, cookiesData) {
  const domain = site === 'chatgpt' ? '.openai.com' : '.anthropic.com';
  const url = site === 'chatgpt' ? 'https://chat.openai.com' : 'https://claude.ai';

  // Get current cookies from the site
  const cookies = await chrome.cookies.getAll({ domain: domain });

  // Store cookies in local storage
  const storageKey = site === 'chatgpt' ? 'chatgptCookies' : 'claudeCookies';
  await chrome.storage.local.set({ [storageKey]: cookies });

  console.log(`Saved ${cookies.length} cookies for ${site}`);
  return cookies;
}

// Load cookies for a specific site
async function loadCookiesForSite(site) {
  const storageKey = site === 'chatgpt' ? 'chatgptCookies' : 'claudeCookies';

  return new Promise((resolve, reject) => {
    chrome.storage.local.get([storageKey], async (result) => {
      const cookies = result[storageKey] || [];

      if (cookies.length > 0) {
        // Set cookies in the browser
        for (const cookie of cookies) {
          try {
            await chrome.cookies.set({
              url: cookie.secure ? `https://${cookie.domain}` : `http://${cookie.domain}`,
              name: cookie.name,
              value: cookie.value,
              domain: cookie.domain,
              path: cookie.path,
              secure: cookie.secure,
              httpOnly: cookie.httpOnly,
              sameSite: cookie.sameSite,
              expirationDate: cookie.expirationDate
            });
          } catch (error) {
            console.error(`Failed to set cookie ${cookie.name}:`, error);
          }
        }
        console.log(`Loaded ${cookies.length} cookies for ${site}`);
      }

      resolve(cookies);
    });
  });
}

// Toggle hide chats functionality
async function toggleHideChats(site, hidden) {
  const storageKey = site === 'chatgpt' ? 'chatgptHidden' : 'claudeHidden';
  await chrome.storage.local.set({ [storageKey]: hidden });

  // Notify all tabs with the site
  const url = site === 'chatgpt' ? '*://chat.openai.com/*' : '*://claude.ai/*';
  const tabs = await chrome.tabs.query({ url: url });

  for (const tab of tabs) {
    chrome.tabs.sendMessage(tab.id, {
      action: 'updateHideChats',
      hidden: hidden
    });
  }

  console.log(`Set hide chats for ${site} to ${hidden}`);
}

// Export cookies as JSON
async function exportCookies(site) {
  const domain = site === 'chatgpt' ? '.openai.com' : '.anthropic.com';
  const cookies = await chrome.cookies.getAll({ domain: domain });
  return cookies;
}

// Import cookies from JSON
async function importCookies(site, cookies) {
  if (!Array.isArray(cookies)) {
    throw new Error('Invalid cookies format');
  }

  // Save to storage
  const storageKey = site === 'chatgpt' ? 'chatgptCookies' : 'claudeCookies';
  await chrome.storage.local.set({ [storageKey]: cookies });

  // Set cookies in browser
  for (const cookie of cookies) {
    try {
      await chrome.cookies.set({
        url: cookie.secure ? `https://${cookie.domain}` : `http://${cookie.domain}`,
        name: cookie.name,
        value: cookie.value,
        domain: cookie.domain,
        path: cookie.path,
        secure: cookie.secure,
        httpOnly: cookie.httpOnly,
        sameSite: cookie.sameSite,
        expirationDate: cookie.expirationDate
      });
    } catch (error) {
      console.error(`Failed to set cookie ${cookie.name}:`, error);
    }
  }

  console.log(`Imported ${cookies.length} cookies for ${site}`);
}

// Listen for tab updates to apply hide settings
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete') {
    const url = tab.url;

    if (url && (url.includes('chat.openai.com') || url.includes('chatgpt.com'))) {
      const result = await chrome.storage.local.get(['chatgptHidden']);
      if (result.chatgptHidden) {
        chrome.tabs.sendMessage(tabId, {
          action: 'updateHideChats',
          hidden: true
        });
      }
    }

    if (url && url.includes('claude.ai')) {
      const result = await chrome.storage.local.get(['claudeHidden']);
      if (result.claudeHidden) {
        chrome.tabs.sendMessage(tabId, {
          action: 'updateHideChats',
          hidden: true
        });
      }
    }
  }
});
