# Smart Downloader — Official Link Finder (Chrome Extension)

Find verified official download links for **Windows** and **macOS** desktop software without clicking fake download ads, bundleware wrappers, or lookalike mirror sites.

- **Website:** https://smart-downloader.com/
- **Chrome Web Store:** https://chromewebstore.google.com/detail/lbcfdkicmgkgibiejblojmgfphhaejah
- **Official Download Verification Guides:** https://smart-downloader.com/apps/
- **70-App Official Domains Cheat Sheet:** https://smart-downloader.com/guides/official-download-domains-cheat-sheet/
- **Privacy Policy:** https://smart-downloader.com/privacy/

## Why Smart Downloader Exists

Searching for popular free desktop software (such as OBS Studio, 7-Zip, VLC, PuTTY, Rufus, KeePassXC, or Notepad++) frequently surfaces sponsored malvertising ads or third-party download portals that wrap installers in adware.

Smart Downloader checks live official publisher pages and returns the **Top 2 verified official links** — pointing directly to the real vendor website or official GitHub Releases.

## Key Features

- **Toolbar Popup Finder:** Type any Windows or macOS desktop app name and get the Top 2 verified official links in seconds.
- **Google & Bing Search Guard:** Detects desktop software download searches locally in your browser and offers a non-intrusive 1-click **Verify Official Link** bar.
- **Zero Hosted Files:** Smart Downloader never hosts, mirrors, repacks, or modifies installers.
- **Privacy-First by Design:**
  - No accounts, logins, or tracking cookies.
  - No search history stored in your browser.
  - Search queries on Google/Bing are checked **100% locally** and are never sent to `smart-downloader.com` unless you explicitly click **Verify Official Link**.

## Popular Official Download Guides

| Software | Official Publisher Domain | Verification Guide |
| --- | --- | --- |
| OBS Studio | `obsproject.com` | [OBS Studio Guide](https://smart-downloader.com/apps/obs-studio/) |
| 7-Zip | `7-zip.org` | [7-Zip Guide](https://smart-downloader.com/apps/7-zip/) |
| VLC media player | `videolan.org` | [VLC Guide](https://smart-downloader.com/apps/vlc/) |
| MSI Afterburner | `msi.com` | [MSI Afterburner Guide](https://smart-downloader.com/apps/msi-afterburner/) |
| Rufus | `rufus.ie` | [Rufus Guide](https://smart-downloader.com/apps/rufus/) |
| PuTTY | `chiark.greenend.org.uk` | [PuTTY Guide](https://smart-downloader.com/apps/putty/) |
| KeePassXC | `keepassxc.org` | [KeePassXC Guide](https://smart-downloader.com/apps/keepassxc/) |
| Notepad++ | `notepad-plus-plus.org` | [Notepad++ Guide](https://smart-downloader.com/apps/notepad-plus-plus/) |
| qBittorrent | `qbittorrent.org` | [qBittorrent Guide](https://smart-downloader.com/apps/qbittorrent/) |
| FileZilla Client | `filezilla-project.org` | [FileZilla Guide](https://smart-downloader.com/apps/filezilla/) |

Browse all 20 deep verification guides at [smart-downloader.com/apps/](https://smart-downloader.com/apps/) or the [70-app Official Domains Cheat Sheet](https://smart-downloader.com/guides/official-download-domains-cheat-sheet/).

## Install

### Option 1: Chrome Web Store (Recommended)
Install directly from the official [Chrome Web Store listing](https://chromewebstore.google.com/detail/lbcfdkicmgkgibiejblojmgfphhaejah). Works in Google Chrome, Brave, Arc, Edge, and other Chromium desktop browsers.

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
