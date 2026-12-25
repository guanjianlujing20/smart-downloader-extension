const API_ENDPOINT = 'https://smart-downloader.com/api/search/'
const REQUEST_TIMEOUT_MS = 20000

function isSafeHttpUrl(raw) {
  try {
    const url = new URL(String(raw || '').trim())
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null
  } catch {
    return null
  }
}

function sanitizeItems(items) {
  if (!Array.isArray(items)) return []
  const cleaned = []
  for (const item of items) {
    if (!item || typeof item !== 'object') continue
    const safeUrl = isSafeHttpUrl(item.url)
    if (!safeUrl) continue
    cleaned.push({
      rank: Number(item.rank) || cleaned.length + 1,
      title: String(item.title || item.host || safeUrl).slice(0, 120),
      url: safeUrl,
      host: String(item.host || new URL(safeUrl).hostname.replace(/^www\./, '')),
      urlType: String(item.urlType || 'official'),
      version: item.version ? String(item.version).slice(0, 32) : null,
      reason: String(item.reason || '').slice(0, 200),
    })
  }
  return cleaned
}

async function handleSearchRequest(query, platform) {
  const cleanQuery = String(query || '').replace(/\s+/g, ' ').trim().slice(0, 140)
  if (!cleanQuery) {
    throw new Error('Enter a software name to search.')
  }

  const normalizedPlatform =
    platform === 'windows' || platform === 'macos' ? platform : ''

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify({
        query: cleanQuery,
        platform: normalizedPlatform,
      }),
      signal: controller.signal,
    })

    let payload = null
    try {
      payload = await response.json()
    } catch {
      payload = null
    }

    if (response.status === 429) {
      throw new Error('Too many searches. Please wait a few seconds and try again.')
    }
    if (!response.ok) {
      throw new Error(
        (payload && typeof payload.error === 'string' && payload.error) ||
          `Search request failed (HTTP ${response.status}).`,
      )
    }

    return {
      query: cleanQuery,
      platform: normalizedPlatform,
      topDownloads: sanitizeItems(payload?.topDownloads).slice(0, 2),
      alternatives: sanitizeItems(payload?.alternatives).slice(0, 4),
      pagesFetched: Number(payload?.pipeline?.pagesFetched ?? 0),
      totalMs: Number(payload?.pipeline?.timingsMs?.total ?? 0),
      cacheHit: payload?.pipeline?.cacheHit || null,
    }
  } catch (error) {
    if (error && error.name === 'AbortError') {
      throw new Error('Request timed out. Please try again.')
    }
    throw error
  } finally {
    clearTimeout(timeoutId)
  }
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!message || message.type !== 'SEARCH_OFFICIAL') {
    return false
  }

  handleSearchRequest(message.query, message.platform)
    .then((data) => sendResponse({ ok: true, data }))
    .catch((error) =>
      sendResponse({
        ok: false,
        error: error instanceof Error ? error.message : 'Search failed.',
      }),
    )

  return true
})
