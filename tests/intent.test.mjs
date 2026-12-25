import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const extRoot = dirname(__dirname)
const require = createRequire(import.meta.url)
const intent = require('../intent.js')

test('detects genuine desktop software download queries', () => {
  assert.equal(intent.hasSoftwareDownloadIntent('obs studio download'), true)
  assert.equal(intent.hasSoftwareDownloadIntent('download 7-zip for windows'), true)
  assert.equal(intent.hasSoftwareDownloadIntent('vlc mac dmg'), true)
  assert.equal(intent.hasSoftwareDownloadIntent('visual studio code installer'), true)
  assert.equal(intent.hasSoftwareDownloadIntent('mysql official site'), true)
  assert.equal(intent.hasSoftwareDownloadIntent('notepad++ 下载'), true)
})

test('ignores general, media, mobile, and piracy queries', () => {
  assert.equal(intent.hasSoftwareDownloadIntent('weather in tokyo'), false)
  assert.equal(intent.hasSoftwareDownloadIntent('youtube video download'), false)
  assert.equal(intent.hasSoftwareDownloadIntent('free mp3 download'), false)
  assert.equal(intent.hasSoftwareDownloadIntent('minecraft apk download'), false)
  assert.equal(intent.hasSoftwareDownloadIntent('spotify iphone app download'), false)
  assert.equal(intent.hasSoftwareDownloadIntent('photoshop crack download'), false)
  assert.equal(intent.hasSoftwareDownloadIntent('4k wallpaper download'), false)
})

test('detects OS override from query text or falls back to desktop OS', () => {
  assert.equal(intent.detectPlatformFromQuery('obs studio download for mac', 'windows'), 'macos')
  assert.equal(intent.detectPlatformFromQuery('7-zip download windows x64', 'macos'), 'windows')
  assert.equal(intent.detectPlatformFromQuery('vlc download', 'macos'), 'macos')
  assert.equal(intent.detectPlatformFromQuery('vlc download', ''), '')
})

test('validates only http/https URLs as safe links', () => {
  assert.equal(intent.isSafeHttpUrl('https://obsproject.com/download'), 'https://obsproject.com/download')
  assert.equal(intent.isSafeHttpUrl('javascript:alert(1)'), null)
  assert.equal(intent.isSafeHttpUrl('data:text/html,hi'), null)
  assert.equal(intent.isSafeHttpUrl('file:///etc/passwd'), null)
})

test('i18n locales are valid JSON and satisfy Chrome/Edge Web Store length limits', () => {
  const locales = ['en', 'zh_CN', 'ja', 'de', 'es']
  const requiredKeys = ['extName', 'extShortName', 'extDescription', 'visitOfficial', 'verifyOfficialLink']
  for (const loc of locales) {
    const data = JSON.parse(readFileSync(join(extRoot, '_locales', loc, 'messages.json'), 'utf8'))
    for (const key of requiredKeys) {
      assert.ok(typeof data[key]?.message === 'string' && data[key].message.length > 0, `${loc}.${key} missing`)
    }
    assert.ok(data.extName.message.length <= 75, `${loc}.extName exceeds 75 chars`)
    assert.ok(data.extDescription.message.length <= 132, `${loc}.extDescription exceeds 132 chars`)
  }
})
