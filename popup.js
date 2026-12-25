;(function () {
  const { urlTypeLabel, isSafeHttpUrl } = globalThis.SmartDownloaderIntent

  function t(key, fallback) {
    try {
      const msg = typeof chrome !== 'undefined' && chrome.i18n && chrome.i18n.getMessage(key)
      return msg || fallback
    } catch {
      return fallback
    }
  }

  const form = document.getElementById('search-form')
  const input = document.getElementById('query-input')
  const submitBtn = document.getElementById('submit-btn')
  const osButtons = Array.from(document.querySelectorAll('.os-btn'))
  const exampleButtons = Array.from(document.querySelectorAll('.example-pill'))
  const statusBox = document.getElementById('status-box')
  const statusText = document.getElementById('status-text')
  const errorBox = document.getElementById('error-box')
  const resultsBox = document.getElementById('results-box')
  const resultsMeta = document.getElementById('results-meta')
  const primaryList = document.getElementById('primary-list')
  const altDetails = document.getElementById('alt-details')
  const altSummary = document.getElementById('alt-summary')
  const altList = document.getElementById('alt-list')

  const loadingStages = [
    'Searching official sources…',
    'Scanning download pages…',
    'Selecting Top 2 official links…',
  ]

  function detectDesktopPlatform() {
    const src = `${navigator.platform || ''} ${navigator.userAgent || ''}`.toLowerCase()
    if (src.includes('mac')) return 'macos'
    if (src.includes('win')) return 'windows'
    return ''
  }

  let selectedPlatform = detectDesktopPlatform()
  let loading = false
  let stageTimers = []

  function syncOsButtons() {
    for (const btn of osButtons) {
      btn.classList.toggle('active', btn.dataset.platform === selectedPlatform)
    }
  }

  function clearStageTimers() {
    for (const id of stageTimers) clearTimeout(id)
    stageTimers = []
  }

  function setLoading(isLoading) {
    loading = isLoading
    submitBtn.disabled = isLoading
    submitBtn.textContent = isLoading ? t('searchingBtn', 'Searching…') : t('searchBtn', 'Search')
    statusBox.classList.toggle('hidden', !isLoading)
    clearStageTimers()
    if (isLoading) {
      statusText.textContent = loadingStages[0]
      stageTimers.push(setTimeout(() => { statusText.textContent = loadingStages[1] }, 1100))
      stageTimers.push(setTimeout(() => { statusText.textContent = loadingStages[2] }, 2600))
    }
  }

  function showError(message) {
    errorBox.textContent = message
    errorBox.classList.remove('hidden')
  }

  function clearElement(node) {
    while (node.firstChild) node.removeChild(node.firstChild)
  }

  function createPrimaryCard(item) {
    const safeUrl = isSafeHttpUrl(item.url)
    if (!safeUrl) return null

    const card = document.createElement('article')
    card.className = 'result-card'

    const top = document.createElement('div')
    top.className = 'result-top'

    const titleGroup = document.createElement('div')
    titleGroup.className = 'result-title-group'

    const rank = document.createElement('span')
    rank.className = 'rank-badge'
    rank.textContent = `#${item.rank}`
    titleGroup.appendChild(rank)

    const title = document.createElement('h3')
    title.className = 'result-title'
    title.textContent = item.title
    title.title = item.title
    titleGroup.appendChild(title)

    const typeTag = document.createElement('span')
    typeTag.className = 'tag'
    typeTag.textContent = urlTypeLabel(item.urlType)
    titleGroup.appendChild(typeTag)

    if (item.version) {
      const verTag = document.createElement('span')
      verTag.className = 'tag muted'
      verTag.textContent = `v${item.version}`
      titleGroup.appendChild(verTag)
    }

    top.appendChild(titleGroup)
    card.appendChild(top)

    const urlLine = document.createElement('p')
    urlLine.className = 'result-url'
    urlLine.textContent = safeUrl
    urlLine.title = safeUrl
    card.appendChild(urlLine)

    const bottom = document.createElement('div')
    bottom.className = 'result-bottom'

    const reason = document.createElement('p')
    reason.className = 'result-reason'
    reason.textContent = item.reason || `Verified link on ${item.host}`
    bottom.appendChild(reason)

    const cta = document.createElement('a')
    cta.className = 'visit-btn'
    cta.href = safeUrl
    cta.target = '_blank'
    cta.rel = 'noopener noreferrer'
    cta.textContent = t('visitOfficial', 'Visit Official ↗')
    bottom.appendChild(cta)

    card.appendChild(bottom)
    return card
  }

  function createAltRow(item) {
    const safeUrl = isSafeHttpUrl(item.url)
    if (!safeUrl) return null

    const row = document.createElement('a')
    row.className = 'alt-row'
    row.href = safeUrl
    row.target = '_blank'
    row.rel = 'noopener noreferrer'

    const title = document.createElement('span')
    title.className = 'alt-title'
    title.textContent = item.title
    title.title = safeUrl
    row.appendChild(title)

    const host = document.createElement('span')
    host.className = 'alt-host'
    host.textContent = `${item.host} ↗`
    row.appendChild(host)

    return row
  }

  function renderResults(data) {
    clearElement(primaryList)
    clearElement(altList)
    altDetails.open = false

    const secs = (Number(data.totalMs || 0) / 1000).toFixed(1)
    const cacheSuffix = data.cacheHit ? ' · cached' : ''
    resultsMeta.textContent = `${data.pagesFetched} pages · ${secs}s${cacheSuffix}`

    if (data.topDownloads && data.topDownloads.length > 0) {
      for (const item of data.topDownloads) {
        const card = createPrimaryCard(item)
        if (card) primaryList.appendChild(card)
      }
    } else {
      const empty = document.createElement('div')
      empty.className = 'empty-state'
      empty.textContent = 'No reliable official link found. Try the exact software name or switch OS.'
      primaryList.appendChild(empty)
    }

    if (data.alternatives && data.alternatives.length > 0) {
      altSummary.textContent = `${t('moreVerifiedLinks', 'More verified links')} (${data.alternatives.length})`
      for (const item of data.alternatives) {
        const row = createAltRow(item)
        if (row) altList.appendChild(row)
      }
      altDetails.classList.remove('hidden')
    } else {
      altDetails.classList.add('hidden')
    }

    resultsBox.classList.remove('hidden')
  }

  function runSearch(rawQuery) {
    const query = String(rawQuery || '').trim()
    if (!query || loading) return

    errorBox.classList.add('hidden')
    resultsBox.classList.add('hidden')
    setLoading(true)

    chrome.runtime.sendMessage(
      { type: 'SEARCH_OFFICIAL', query, platform: selectedPlatform },
      (reply) => {
        setLoading(false)
        if (chrome.runtime.lastError) {
          showError(chrome.runtime.lastError.message || 'Extension communication failed.')
          return
        }
        if (!reply || !reply.ok) {
          showError((reply && reply.error) || 'Search failed.')
          return
        }
        renderResults(reply.data)
      },
    )
  }

  input.placeholder = t('popupPlaceholder', input.placeholder)
  submitBtn.textContent = t('searchBtn', 'Search')
  const anyBtn = osButtons.find((b) => b.dataset.platform === '')
  if (anyBtn) anyBtn.textContent = t('osAny', 'Any')
  const tryLabel = document.querySelector('.examples-label')
  if (tryLabel) tryLabel.textContent = t('tryLabel', 'Try:')
  const zeroHostedEl = document.querySelector('.popup-footer > span')
  if (zeroHostedEl) zeroHostedEl.textContent = t('zeroHosted', 'Zero hosted files')

  syncOsButtons()

  for (const btn of osButtons) {
    btn.addEventListener('click', () => {
      selectedPlatform = btn.dataset.platform || ''
      input.placeholder = t('popupPlaceholder', input.placeholder)
  submitBtn.textContent = t('searchBtn', 'Search')
  const anyBtn = osButtons.find((b) => b.dataset.platform === '')
  if (anyBtn) anyBtn.textContent = t('osAny', 'Any')
  const tryLabel = document.querySelector('.examples-label')
  if (tryLabel) tryLabel.textContent = t('tryLabel', 'Try:')
  const zeroHostedEl = document.querySelector('.popup-footer > span')
  if (zeroHostedEl) zeroHostedEl.textContent = t('zeroHosted', 'Zero hosted files')

  syncOsButtons()
    })
  }

  for (const pill of exampleButtons) {
    pill.addEventListener('click', () => {
      const example = pill.dataset.example || ''
      input.value = example
      runSearch(example)
    })
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    runSearch(input.value)
  })
})()
