# Smart Downloader — Official Link Finder (Chrome Extension)

Find verified official download links for **Windows** and **macOS** desktop software without clicking fake download ads, bundleware wrappers, or lookalike mirror sites.

- **Website:** https://smart-downloader.com/
- **Chrome Web Store:** https://chromewebstore.google.com/detail/lbcfdkicmgkgibiejblojmgfphhaejah
- **70-App Official Domains Cheat Sheet:** https://smart-downloader.com/guides/official-download-domains-cheat-sheet/
- **How to Verify SHA-256 & Code Signatures:** https://smart-downloader.com/guides/verify-software-checksum-signature/
- **How to Spot Fake Download Ads:** https://smart-downloader.com/guides/how-to-avoid-fake-download-ads/
- **Privacy Policy:** https://smart-downloader.com/privacy/

## Why Smart Downloader Exists

Searching for popular free desktop software (such as OBS Studio, 7-Zip, VLC, PuTTY, Rufus, KeePassXC, MSI Afterburner, or Notepad++) frequently surfaces sponsored malvertising ads or third-party download portals that wrap installers in adware.

Smart Downloader checks live official publisher pages and returns the **Top 2 verified official links** — pointing directly to the real vendor website or official GitHub Releases.

## Key Features

- **Toolbar Popup Finder:** Type any Windows or macOS desktop app name and get the Top 2 verified official links in seconds.
- **Google, Bing & DuckDuckGo Search Guard:** Detects desktop software download searches locally in your browser and offers a non-intrusive 1-click **Verify Official Link** bar.
- **5 Native Languages (`v0.1.1`):** English (`en`), Simplified Chinese (`zh_CN`), Japanese (`ja`), German (`de`), and Spanish (`es`).
- **Zero Hosted Files:** Smart Downloader never hosts, mirrors, repacks, or modifies installers.
- **Privacy-First by Design:**
  - No accounts, logins, or tracking cookies.
  - No search history stored in your browser.
  - Search queries on Google, Bing, and DuckDuckGo are checked **100% locally** and are never sent to `smart-downloader.com` unless you explicitly click **Verify Official Link**.

## Install

### Option 1: Chrome Web Store (Recommended for Chrome, Edge, Brave & Arc)
Install directly from the official [Chrome Web Store listing](https://chromewebstore.google.com/detail/lbcfdkicmgkgibiejblojmgfphhaejah). Works natively in Google Chrome, Microsoft Edge, Brave, Arc, and other Chromium desktop browsers.

### Option 2: Prebuilt Releases (Chromium & Firefox)
Download `smart-downloader-extension-v0.1.1.zip` (Chrome/Edge/Brave) or `smart-downloader-extension-v0.1.1-firefox.zip` (Firefox MV3) from [GitHub Releases](https://github.com/guanjianlujing20/smart-downloader-extension/releases).

### Option 2: Load Unpacked from Source
1. Clone this repository:
   ```bash
   git clone https://github.com/guanjianlujing20/smart-downloader-extension.git
   ```
2. Open `chrome://extensions/` in Chrome or Edge.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select this repository folder.

## Running Tests

```bash
node --test tests/*.test.mjs
```

## License

MIT License — see [LICENSE](./LICENSE).
