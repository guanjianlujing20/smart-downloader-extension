;(function (root) {
  const POSITIVE_INTENT_REGEX =
    /\b(download|downloads|installer|install|setup|dmg|pkg|msi|exe|official\s+site|official\s+page|free\s+download|latest\s+version)\b|下载|官网|安装包/i

  const NON_DESKTOP_MEDIA_REGEX =
    /\b(mp3|mp4|wav|flac|video\s+download|youtube\s+download|tiktok\s+download|instagram\s+download|reel|shorts|song|music|ringtone|wallpaper|wallpapers|photo|image|png|svg|font|fonts|pdf\s+book|ebook|epub|movie|movies|subtitle|subtitles|torrent\s+movie|apk|ipa|android|iphone|ipad|ios|play\s+store|app\s+store|crack|keygen|serial\s+key|pirate)\b/i

  const MAX_QUERY_LEN = 140

  function cleanQuery(raw) {
    return String(raw || '')
      .replace(/[\u0000-\u001f]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, MAX_QUERY_LEN)
  }

  function hasSoftwareDownloadIntent(raw) {
    const q = cleanQuery(raw)
    if (q.length < 3 || q.length > 100) return false
    if (NON_DESKTOP_MEDIA_REGEX.test(q)) return false
    return POSITIVE_INTENT_REGEX.test(q)
  }

  function detectPlatformFromQuery(raw, fallbackPlatform) {
    const q = cleanQuery(raw).toLowerCase()
    if (/\b(macos|mac\s+os|macbook|for\s+mac|on\s+mac|mac\s+download|apple\s+silicon|dmg|pkg)\b/.test(q)) {
      return 'macos'
    }
    if (/\b(windows|win11|win10|win64|win32|for\s+win|pc\s+download|exe|msi)\b/.test(q)) {
      return 'windows'
    }
    return fallbackPlatform || ''
  }

  function isSafeHttpUrl(raw) {
    try {
      const url = new URL(String(raw || '').trim())
      return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null
    } catch {
      return null
    }
  }

  function urlTypeLabel(urlType) {
    if (urlType === 'installer') return 'Direct file'
    if (urlType === 'release') return 'Release'
    if (urlType === 'download') return 'Official page'
    return 'Official'
  }

  const api = {
    cleanQuery,
    hasSoftwareDownloadIntent,
    detectPlatformFromQuery,
    isSafeHttpUrl,
    urlTypeLabel,
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api
  }
  root.SmartDownloaderIntent = api
})(typeof globalThis !== 'undefined' ? globalThis : window)
