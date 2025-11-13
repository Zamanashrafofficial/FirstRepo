# ChatGPT & Claude Privacy Manager

A Chrome extension for managing ChatGPT and Claude authentication with cookie-based login and advanced chat privacy features.

## Features

- **🔐 Cookie Management**: Save, load, export, and import authentication cookies for ChatGPT and Claude
- **👁️ Privacy Mode**: Hide chat history and sidebar to prevent others from seeing your conversations
- **🔄 Session Persistence**: Maintain login sessions across browser sessions
- **📤 Export/Import**: Backup and transfer cookies between devices
- **⚡ Easy Toggle**: Quick on/off toggle for privacy mode
- **🎨 Beautiful UI**: Modern, intuitive interface

## Use Case

This extension is perfect for:
- **Shared Workstations**: Install on user laptops where employees can work with AI assistants without seeing chat history
- **Privacy-Conscious Users**: Keep your conversations private when presenting or screen sharing
- **Team Management**: Manage multiple AI accounts efficiently
- **Session Management**: Quickly switch between different accounts

## Installation

### Install from Source (Developer Mode)

1. **Download the Extension**
   ```bash
   git clone <repository-url>
   cd extension
   ```

2. **Open Chrome Extensions Page**
   - Open Google Chrome
   - Navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top-right corner)

3. **Load the Extension**
   - Click "Load unpacked"
   - Select the `extension` folder
   - The extension icon should appear in your Chrome toolbar

## How to Use

### Initial Setup

1. **Click the Extension Icon** in your Chrome toolbar
2. You'll see the Privacy Manager popup with controls for both ChatGPT and Claude

### For ChatGPT

1. **Navigate to ChatGPT** (https://chat.openai.com or https://chatgpt.com)
2. **Log in** to your account normally
3. **Click the extension icon** and click "Save Cookies" under ChatGPT section
4. Your session is now saved!

### For Claude

1. **Navigate to Claude** (https://claude.ai)
2. **Log in** to your account normally
3. **Click the extension icon** and click "Save Cookies" under Claude section
4. Your session is now saved!

### Hide Chat History (Privacy Mode)

1. **Toggle the "Hide Chat History" switch** for ChatGPT or Claude
2. The chat sidebar and history will be instantly hidden
3. A "🔒 Privacy Mode Active" indicator will appear on the page
4. Users can work with the AI but cannot see previous conversations

### Restore Login Session

1. **Click "Load Cookies"** for the desired service
2. **Refresh the page**
3. You'll be automatically logged in

### Export Cookies (Backup)

1. **Click "Export"** button
2. A JSON file will download with your cookies
3. Store this file securely (it contains your authentication data)

### Import Cookies (Restore)

1. **Click "Import"** button
2. **Select your previously exported JSON file**
3. **Refresh the page** to apply the cookies

## Security Considerations

⚠️ **Important Security Notes:**

- **Cookie files contain sensitive authentication data** - treat them like passwords
- **Store exported cookie files in a secure location**
- **Do not share cookie files** - they provide full access to your accounts
- **Use on trusted computers only**
- **Regularly refresh cookies** by re-saving them after re-authentication

## Privacy Features in Detail

When "Hide Chat History" is enabled:

### ChatGPT
- ✅ Hides left sidebar with chat history
- ✅ Hides all previous conversation titles
- ✅ Expands main chat area to full width
- ✅ Hides sidebar toggle buttons
- ✅ Shows privacy indicator

### Claude
- ✅ Hides conversation list sidebar
- ✅ Hides all previous chat titles
- ✅ Expands main workspace to full width
- ✅ Hides project/organization selectors
- ✅ Shows privacy indicator

## Troubleshooting

### Cookies Not Working
- Make sure you're logged in before saving cookies
- Try clearing browser cookies and loading saved cookies again
- Check that you're on the correct domain (chat.openai.com or claude.ai)

### Privacy Mode Not Working
- Refresh the page after toggling privacy mode
- Check that the extension has proper permissions
- Verify the toggle switch is in the "on" position

### Import Not Working
- Ensure the JSON file is valid (exported from this extension)
- Check that the file hasn't been corrupted
- Verify file permissions

## Permissions Explained

This extension requires the following permissions:

- **cookies**: To save, load, and manage authentication cookies
- **storage**: To store settings and saved cookies locally
- **activeTab**: To interact with the current tab
- **scripting**: To inject privacy mode CSS
- **host_permissions**: Access to ChatGPT and Claude domains only

## File Structure

```
extension/
├── manifest.json              # Extension configuration
├── popup.html                 # Extension popup UI
├── popup.js                   # Popup logic
├── README.md                  # This file
├── generate-icons.py          # Icon generation script
├── icons/                     # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── scripts/                   # JavaScript files
│   ├── background.js          # Service worker
│   ├── content-chatgpt.js     # ChatGPT content script
│   └── content-claude.js      # Claude content script
└── styles/                    # CSS files
    ├── hide-chatgpt.css       # ChatGPT privacy styles
    └── hide-claude.css        # Claude privacy styles
```

## Development

### Requirements
- Chrome Browser (v88+)
- Basic understanding of Chrome extensions

### Building Icons
```bash
# Install Pillow for better icon generation
pip install Pillow

# Generate icons
python3 generate-icons.py
```

### Testing
1. Make changes to the code
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card
4. Test your changes

## Roadmap

- [ ] Firefox support
- [ ] Keyboard shortcuts
- [ ] Multiple profile management
- [ ] Auto-save cookies on login
- [ ] Encrypted cookie storage
- [ ] Dark mode for popup

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## License

This project is open source and available under the MIT License.

## Support

If you encounter any issues or have questions:
1. Check the Troubleshooting section
2. Review existing issues
3. Create a new issue with detailed information

## Version History

### v1.0.0 (Current)
- Initial release
- Cookie management for ChatGPT and Claude
- Privacy mode with chat hiding
- Export/Import functionality
- Modern UI with visual indicators

---

Made with ❤️ for Privacy and Productivity
