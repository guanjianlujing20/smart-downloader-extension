;(function () {
  const HOST_ID = 'smart-downloader-official-card-host'
  if (document.getElementById(HOST_ID)) return

  const intent = globalThis.SmartDownloaderIntent
  if (!intent) return

  function t(key, fallback) {
    try {
      const msg = typeof chrome !== 'undefined' && chrome.i18n && chrome.i18n.getMessage(key)
      return msg || fallback
    } catch {
      return fallback
    }
  }

  function getSearchQueryFromPage() {
    const params = new URLSearchParams(window.location.search)
    return intent.cleanQuery(params.get('q') || '')
  }

  function detectDesktopPlatform() {
    const src = `${navigator.platform || ''} ${navigator.userAgent || ''}`.toLowerCase()
    if (src.includes('mac')) return 'macos'
    if (src.includes('win')) return 'windows'
    return ''
  }

  const query = getSearchQueryFromPage()
  if (!intent.hasSoftwareDownloadIntent(query)) return

  const targetPlatform = intent.detectPlatformFromQuery(query, detectDesktopPlatform())

  function findMountTarget() {
    const host = window.location.hostname
    if (host.includes('google.')) {
      const rhs = document.getElementById('rhs')
      if (rhs) return { container: rhs, prepend: true, compact: false }
      const center = document.getElementById('center_col') || document.getElementById('search')
      if (center) return { container: center, prepend: true, compact: true }
    }
    if (host.includes('bing.')) {
      const aside = document.getElementById('b_context')
      if (aside) return { container: aside, prepend: true, compact: false }
      const results = document.getElementById('b_results')
      if (results) return { container: results, prepend: true, compact: true }
    }
    if (host.includes('duckduckgo.')) {
      const sidebar = document.querySelector('section[data-testid="sidebar"]') || document.querySelector('.results--sidebar')
      if (sidebar) return { container: sidebar, prepend: true, compact: false }
      const main = document.querySelector('section[data-testid="mainline"]') || document.getElementById('links_wrapper')
      if (main) return { container: main, prepend: true, compact: true }
    }
    return null
  }

  const mount = findMountTarget()
  if (!mount) return

  const hostEl = document.createElement('div')
  hostEl.id = HOST_ID
  hostEl.style.marginBottom = '16px'
  hostEl.style.maxWidth = mount.compact ? '652px' : '100%'

  const shadow = hostEl.attachShadow({ mode: 'open' })

  const style = document.createElement('style')
  style.textContent = `
    :host { all: initial; display: block; font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif; }
    * { box-sizing: border-box; }
    .sd-card {
      border: 1px solid #c9dbce;
      border-radius: 12px;
      background: #f6f8f6;
      color: #172019;
      padding: 13px 14px;
      box-shadow: 0 4px 16px rgba(23, 32, 25, 0.06);
    }
    .sd-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .sd-brand {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-size: 12px;
      font-weight: 700;
      color: #172019;
      text-decoration: none;
    }
    .sd-brand:hover { opacity: 0.85; }
    .sd-brand strong { color: #235f41; }
    .sd-brand img { width: 18px; height: 18px; display: block; border-radius: 4px; }
    .sd-close {
      border: 0;
      background: transparent;
      color: #7c8981;
      font-size: 16px;
      line-height: 1;
      padding: 2px 4px;
      cursor: pointer;
    }
    .sd-close:hover { color: #172019; }
    .sd-prompt {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-top: 10px;
    }
    .sd-prompt-text {
      margin: 0;
      font-size: 12px;
      color: #4c5a51;
      line-height: 1.4;
    }
    .sd-verify-btn {
      border: 0;
      border-radius: 8px;
      padding: 7px 12px;
      background: #235f41;
      color: #ffffff;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .sd-verify-btn:hover:not(:disabled) { background: #194730; }
    .sd-verify-btn:disabled { opacity: 0.55; cursor: wait; }
    .sd-status {
      margin-top: 10px;
      padding: 9px 11px;
      border-radius: 8px;
      background: #ebf3ec;
      color: #235f41;
      font-size: 12px;
      font-weight: 600;
    }
    .sd-error {
      margin-top: 10px;
      padding: 9px 11px;
      border-radius: 8px;
      background: #fff0ed;
      color: #a3443d;
      font-size: 12px;
    }
    .sd-results {
      display: grid;
      gap: 8px;
      margin-top: 10px;
    }
    .sd-item {
      padding: 10px 11px;
      border: 1px solid #d7e3da;
      border-radius: 9px;
      background: #ffffff;
    }
    .sd-item-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .sd-item-title {
      font-size: 13px;
      font-weight: 700;
      color: #172019;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .sd-tag {
      padding: 2px 6px;
      border-radius: 4px;
      background: #ebf3ec;
      color: #235f41;
      font-size: 10px;
      font-weight: 600;
      flex-shrink: 0;
    }
    .sd-url {
      margin: 4px 0 0;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10px;
      color: #3f5e9c;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .sd-item-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-top: 7px;
    }
    .sd-reason {
      margin: 0;
      font-size: 11px;
      color: #6b7870;
      line-height: 1.35;
    }
    .sd-visit {
      display: inline-flex;
      align-items: center;
      padding: 5px 10px;
      border-radius: 7px;
      background: #235f41;
      color: #ffffff;
      text-decoration: none;
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .sd-visit:hover { background: #194730; }
    .sd-foot {
      margin-top: 8px;
      font-size: 10px;
      color: #7c8981;
      display: flex;
      justify-content: space-between;
    }
    .sd-foot a { color: #235f41; text-decoration: none; font-weight: 600; }
  `
  shadow.appendChild(style)

  const card = document.createElement('section')
  card.className = 'sd-card'
  card.setAttribute('aria-label', 'Smart Downloader official link verifier')

  const head = document.createElement('div')
  head.className = 'sd-head'

  const brand = document.createElement('a')
  brand.className = 'sd-brand'
  brand.href = 'https://smart-downloader.com/'
  brand.target = '_blank'
  brand.rel = 'noopener noreferrer'
  brand.title = 'Open smart-downloader.com'
  const icon = document.createElement('img')
  icon.src = chrome.runtime.getURL('icons/icon-32.png')
  icon.alt = ''
  brand.appendChild(icon)
  const brandText = document.createElement('span')
  brandText.textContent = 'Smart'
  const brandStrong = document.createElement('strong')
  brandStrong.textContent = 'Downloader'
  brand.appendChild(brandText)
  brand.appendChild(brandStrong)
  head.appendChild(brand)

  const closeBtn = document.createElement('button')
  closeBtn.type = 'button'
  closeBtn.className = 'sd-close'
  closeBtn.textContent = '×'
  closeBtn.title = 'Dismiss'
  closeBtn.addEventListener('click', () => hostEl.remove())
  head.appendChild(closeBtn)

  card.appendChild(head)

  const bodyArea = document.createElement('div')
  card.appendChild(bodyArea)

  function renderPrompt() {
    while (bodyArea.firstChild) bodyArea.removeChild(bodyArea.firstChild)
    const prompt = document.createElement('div')
    prompt.className = 'sd-prompt'

    const text = document.createElement('p')
    text.className = 'sd-prompt-text'
    const osSuffix = targetPlatform === 'macos' ? ' (macOS)' : targetPlatform === 'windows' ? ' (Windows)' : ''
    text.textContent = `${t('avoidFakeAds', 'Avoid fake download ads — verify the official source')}${osSuffix}.`
    prompt.appendChild(text)

    const verifyBtn = document.createElement('button')
    verifyBtn.type = 'button'
    verifyBtn.className = 'sd-verify-btn'
    verifyBtn.textContent = t('verifyOfficialLink', 'Verify Official Link')
    verifyBtn.addEventListener('click', () => triggerVerify(verifyBtn))
    prompt.appendChild(verifyBtn)

    bodyArea.appendChild(prompt)
  }

  function renderResults(data) {
    while (bodyArea.firstChild) bodyArea.removeChild(bodyArea.firstChild)

    const list = document.createElement('div')
    list.className = 'sd-results'

    if (!data.topDownloads || data.topDownloads.length === 0) {
      const err = document.createElement('div')
      err.className = 'sd-error'
      err.textContent = 'No verified official link found for this query.'
      bodyArea.appendChild(err)
      return
    }

    for (const item of data.topDownloads) {
      const safeUrl = intent.isSafeHttpUrl(item.url)
      if (!safeUrl) continue

      const row = document.createElement('div')
      row.className = 'sd-item'

      const top = document.createElement('div')
      top.className = 'sd-item-top'

      const title = document.createElement('span')
      title.className = 'sd-item-title'
      title.textContent = `#${item.rank} ${item.title}`
      title.title = item.title
      top.appendChild(title)

      const tag = document.createElement('span')
      tag.className = 'sd-tag'
      tag.textContent = item.version ? `v${item.version}` : intent.urlTypeLabel(item.urlType)
      top.appendChild(tag)

      row.appendChild(top)

      const urlEl = document.createElement('p')
      urlEl.className = 'sd-url'
      urlEl.textContent = safeUrl
      urlEl.title = safeUrl
      row.appendChild(urlEl)

      const foot = document.createElement('div')
      foot.className = 'sd-item-foot'

      const reason = document.createElement('p')
      reason.className = 'sd-reason'
      reason.textContent = item.reason || `Verified on ${item.host}`
      foot.appendChild(reason)

      const link = document.createElement('a')
      link.className = 'sd-visit'
      link.href = safeUrl
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.textContent = t('visitOfficial', 'Visit Official ↗')
      foot.appendChild(link)

      row.appendChild(foot)
      list.appendChild(row)
    }

    bodyArea.appendChild(list)

    const footer = document.createElement('div')
    footer.className = 'sd-foot'
    const meta = document.createElement('span')
    const secs = (Number(data.totalMs || 0) / 1000).toFixed(1)
    meta.textContent = `${data.pagesFetched} pages checked · ${secs}s`
    footer.appendChild(meta)

    const homeLink = document.createElement('a')
    homeLink.href = 'https://smart-downloader.com/'
    homeLink.target = '_blank'
    homeLink.rel = 'noopener noreferrer'
    homeLink.textContent = 'smart-downloader.com'
    footer.appendChild(homeLink)

    bodyArea.appendChild(footer)
  }

  function triggerVerify(button) {
    button.disabled = true
    while (bodyArea.firstChild) bodyArea.removeChild(bodyArea.firstChild)
    const status = document.createElement('div')
    status.className = 'sd-status'
    status.textContent = t('scanningOfficial', 'Scanning official pages for verified download links…')
    bodyArea.appendChild(status)

    chrome.runtime.sendMessage(
      { type: 'SEARCH_OFFICIAL', query, platform: targetPlatform },
      (reply) => {
        if (chrome.runtime.lastError) {
          while (bodyArea.firstChild) bodyArea.removeChild(bodyArea.firstChild)
          const err = document.createElement('div')
          err.className = 'sd-error'
          err.textContent = chrome.runtime.lastError.message || 'Verification failed.'
          bodyArea.appendChild(err)
          return
        }
        if (!reply || !reply.ok) {
          while (bodyArea.firstChild) bodyArea.removeChild(bodyArea.firstChild)
          const err = document.createElement('div')
          err.className = 'sd-error'
          err.textContent = (reply && reply.error) || 'Verification failed.'
          bodyArea.appendChild(err)
          return
        }
        renderResults(reply.data)
      },
    )
  }

  renderPrompt()
  shadow.appendChild(card)

  if (mount.prepend && mount.container.firstChild) {
    mount.container.insertBefore(hostEl, mount.container.firstChild)
  } else {
    mount.container.appendChild(hostEl)
  }
})()
