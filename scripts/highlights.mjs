import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
const folder = 'docs/screenshots'
mkdirSync(folder, { recursive: true })
const base = process.env.BASE_URL || 'http://127.0.0.1:3211'
const browser = await chromium.launch({ args: ['--disable-gpu'] })
const page = await browser.newPage({ reducedMotion: 'reduce' })
const screenshot = async (name) => {
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
    return document.fonts.ready
  })
  await page.waitForTimeout(150)
  await page.screenshot({ path: folder + '/' + name + '.jpg', quality: 92 })
}
const size = (width, height) => page.setViewportSize({ width, height })
const click = (name) => page.getByRole('button', { name, exact: true }).click()
try {
  await page.goto(base)
  for (const [width, height] of [
    [320, 568],
    [360, 640],
    [375, 667],
    [375, 720],
    [390, 780],
    [390, 844],
    [430, 844],
    [430, 932],
    [768, 1024],
    [844, 390],
    [1024, 768],
    [1440, 900],
    [1920, 1080],
  ]) {
    await size(width, height)
    await page.waitForTimeout(120)
    const layout = await page.evaluate(() => {
      const rect = (s) => document.querySelector(s).getBoundingClientRect()
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        barEnd: Math.round(rect('.deck-bar').bottom),
        dockStart: Math.round(rect('.views').top),
      }
    })
    console.log(width, height, layout)
    if (width === 320) await screenshot('small-phone')
    if (width === 375 && height === 720) await screenshot('compact')
    if (width === 390 && height === 844) await screenshot('phone')
    if (width === 1440) await screenshot('home')
    if (width <= 844) {
      await click('Open menu')
      if (width === 390 && height === 844) await screenshot('menu')
      if (!(await page.locator('dialog').isVisible())) throw Error('Menu failed to open')
      await page.keyboard.press('Escape')
      await page.waitForTimeout(90)
    }
  }
  await size(390, 844)
  await click('Go on air')
  await screenshot('listening')
  await size(1440, 900)
  await click('How it works')
  await screenshot('signal')
  await click('What you see')
  for (const [path, name] of [
    ['/services/event-livestreaming', 'broadcast'],
    ['/services/brand-identity', 'identity'],
    ['/work/narabox-tv', 'pass'],
    ['/work/studiopass', 'queue'],
    ['/work/eava-visual-arts', 'prints'],
    ['/work/zuri-ride', 'fleet'],
  ]) {
    await page.goto(base + path)
    if (name === 'queue') await click('Send request')
    if (name === 'pass') {
      await click('Try day pass')
      await page.getByRole('button', { name: 'Pause' }).waitFor()
    }
    if (name === 'identity') await click('How it works')
    const height = await page
      .locator('.stage')
      .evaluate((el) => Math.ceil(el.getBoundingClientRect().bottom + window.scrollY + 48))
    await size(1440, height)
    await page.evaluate(() => window.scrollTo(0, 0))
    await screenshot(name)
    if (name === 'identity') await click('What you see')
  }
  await size(1440, 1030)
  await page.goto(base + '/contact')
  await screenshot('enquiry')
} finally {
  await browser.close()
}
