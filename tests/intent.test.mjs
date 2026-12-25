import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'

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
