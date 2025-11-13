// Popup JavaScript for managing the extension

document.addEventListener('DOMContentLoaded', () => {
  // Initialize UI with current settings
  loadSettings();

  // ChatGPT event listeners
  document.getElementById('chatgpt-hide-toggle').addEventListener('change', (e) => {
    toggleHideChats('chatgpt', e.target.checked);
  });

  document.getElementById('chatgpt-save').addEventListener('click', () => {
    saveCookies('chatgpt');
  });

  document.getElementById('chatgpt-load').addEventListener('click', () => {
    loadCookies('chatgpt');
  });

  document.getElementById('chatgpt-export').addEventListener('click', () => {
    exportCookies('chatgpt');
  });

  document.getElementById('chatgpt-import').addEventListener('click', () => {
    importCookies('chatgpt');
  });

  // Claude event listeners
  document.getElementById('claude-hide-toggle').addEventListener('change', (e) => {
    toggleHideChats('claude', e.target.checked);
  });

  document.getElementById('claude-save').addEventListener('click', () => {
    saveCookies('claude');
  });

  document.getElementById('claude-load').addEventListener('click', () => {
    loadCookies('claude');
  });

  document.getElementById('claude-export').addEventListener('click', () => {
    exportCookies('claude');
  });

  document.getElementById('claude-import').addEventListener('click', () => {
    importCookies('claude');
  });
});

// Load current settings from storage
function loadSettings() {
  chrome.runtime.sendMessage({ action: 'getSettings' }, (response) => {
    if (response.success) {
      const { chatgptHidden, claudeHidden } = response.settings;

      document.getElementById('chatgpt-hide-toggle').checked = chatgptHidden || false;
      document.getElementById('claude-hide-toggle').checked = claudeHidden || false;

      updateIndicator('chatgpt', chatgptHidden);
      updateIndicator('claude', claudeHidden);
    }
  });
}

// Toggle hide chats
function toggleHideChats(site, hidden) {
  chrome.runtime.sendMessage({
    action: 'toggleHideChats',
    site: site,
    hidden: hidden
  }, (response) => {
    if (response.success) {
      showStatus(site, `Chat history ${hidden ? 'hidden' : 'visible'}`, 'success');
      updateIndicator(site, hidden);
    } else {
      showStatus(site, 'Failed to toggle hide chats', 'error');
    }
  });
}

// Save cookies
function saveCookies(site) {
  showStatus(site, 'Saving cookies...', 'success');

  chrome.runtime.sendMessage({
    action: 'saveCookies',
    site: site
  }, (response) => {
    if (response.success) {
      showStatus(site, `Cookies saved successfully!`, 'success');
    } else {
      showStatus(site, `Failed to save cookies: ${response.error}`, 'error');
    }
  });
}

// Load cookies
function loadCookies(site) {
  showStatus(site, 'Loading cookies...', 'success');

  chrome.runtime.sendMessage({
    action: 'loadCookies',
    site: site
  }, (response) => {
    if (response.success) {
      const count = response.cookies.length;
      if (count > 0) {
        showStatus(site, `Loaded ${count} cookies. Please refresh the page.`, 'success');
      } else {
        showStatus(site, 'No saved cookies found', 'error');
      }
    } else {
      showStatus(site, `Failed to load cookies: ${response.error}`, 'error');
    }
  });
}

// Export cookies to JSON file
function exportCookies(site) {
  chrome.runtime.sendMessage({
    action: 'exportCookies',
    site: site
  }, (response) => {
    if (response.success && response.cookies.length > 0) {
      const dataStr = JSON.stringify(response.cookies, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);

      const link = document.createElement('a');
      link.href = url;
      link.download = `${site}-cookies-${Date.now()}.json`;
      link.click();

      URL.revokeObjectURL(url);
      showStatus(site, 'Cookies exported successfully!', 'success');
    } else {
      showStatus(site, 'No cookies to export', 'error');
    }
  });
}

// Import cookies from JSON file
function importCookies(site) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'application/json';

  input.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const cookies = JSON.parse(event.target.result);

        if (!Array.isArray(cookies)) {
          showStatus(site, 'Invalid cookie format', 'error');
          return;
        }

        chrome.runtime.sendMessage({
          action: 'importCookies',
          site: site,
          cookies: cookies
        }, (response) => {
          if (response.success) {
            showStatus(site, `Imported ${cookies.length} cookies. Please refresh the page.`, 'success');
          } else {
            showStatus(site, `Failed to import: ${response.error}`, 'error');
          }
        });
      } catch (error) {
        showStatus(site, 'Failed to parse cookie file', 'error');
      }
    };

    reader.readAsText(file);
  };

  input.click();
}

// Show status message
function showStatus(site, message, type) {
  const statusElement = document.getElementById(`${site}-status`);
  statusElement.textContent = message;
  statusElement.className = `status-message status-${type}`;
  statusElement.style.display = 'block';

  setTimeout(() => {
    statusElement.style.display = 'none';
  }, 3000);
}

// Update privacy indicator
function updateIndicator(site, isHidden) {
  const indicator = document.getElementById(`${site}-indicator`);
  if (isHidden) {
    indicator.className = 'privacy-indicator privacy-on';
  } else {
    indicator.className = 'privacy-indicator privacy-off';
  }
}
