import { chromium } from 'playwright'
import { mkdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'
const base = process.env.BASE_URL || 'http://127.0.0.1:3210'
const folder = process.env.REVIEW_DIR || '/tmp/studio-review'
mkdirSync(folder, { recursive: true })
const xml = await (await fetch(base + '/sitemap.xml')).text()
const paths = [...xml.matchAll(/<loc>https:\/\/smogcoders.com(.*?)<\/loc>/g)].map((m) => m[1] || '/')
paths.push('/unknown-page')
const issues = []
const browser = await chromium.launch({ args: ['--disable-gpu'] })
const names = []
for (const path of paths) {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  page.on('console', (m) => {
    if (m.type() === 'error' && path !== '/unknown-page') issues.push([path, m.text().slice(0, 250)])
  })
  page.on('pageerror', (e) => issues.push([path, e.message.slice(0, 200)]))
  page.on('response', (r) => {
    if (r.status() >= 400 && r.url() !== base + '/unknown-page') issues.push([path, r.url(), r.status()])
  })
  try {
    const resp = await page.goto(base + path, { timeout: 60000 })
    if (resp.status() !== (path === '/unknown-page' ? 404 : 200)) issues.push([path, 'status', resp.status()])
    await page.evaluate(() => document.fonts.ready)
    const sizes =
      path === '/' ||
      path === '/contact' ||
      path === '/services/website-design' ||
      path === '/work/narabox-tv' ||
      path === '/services/online-radio'
        ? [360, 390, 430, 768, 1024, 1440, 1920, 844]
        : [390, 1440]
    const name = path === '/' ? 'home' : path.slice(1).replaceAll('/', '-')
    names.push(name)
    for (const width of sizes) {
      const height =
        width === 844 ? 390 : width <= 430 ? 844 : width === 768 ? 1024 : width > 1440 ? 1080 : 900
      await page.setViewportSize({ width, height })
      await page.waitForTimeout(140)
      const errors = await page.evaluate(() => {
        const els = [...document.querySelectorAll('button,input,select,textarea,h1,h2,h3,.stage,.wrap,nav,a')]
        return {
          overflow: document.documentElement.scrollWidth - innerWidth,
          clips: els
            .filter(
              (x) =>
                x.getBoundingClientRect().width &&
                x.scrollWidth > x.clientWidth + 4 &&
                x.clientWidth &&
                x.tagName !== 'SELECT' &&
                x.tagName !== 'A',
            )
            .map((x) => [x.className || x.tagName, x.innerText.slice(0, 30), x.scrollWidth - x.clientWidth]),
          h1: document.querySelectorAll('h1').length,
        }
      })
      if (errors.overflow || errors.clips.length || errors.h1 !== 1) issues.push([path, width, errors])
      const file = folder + '/' + name + '-' + width + '.jpg'
      await page.screenshot({ path: file, fullPage: true, quality: 82, timeout: 12000 })
      if (width === 390 || width === 1440)
        await sharp(file)
          .resize(width === 390 ? 190 : 430)
          .toFile(folder + '/' + name + '-' + width + '-sm.jpg')
    }
    console.log('Checked', name)
  } catch (error) {
    issues.push([path, error.message.slice(0, 250)])
  }
  await page.close()
}
await browser.close()
writeFileSync(folder + '/review.json', JSON.stringify({ paths, issues }, null, 2))
console.log(issues)
for (const width of [390, 1440]) {
  let count = 0
  const columns = width === 390 ? 5 : 3,
    w = width === 390 ? 190 : 430
  for (let i = 1; i < names.length; i += columns * 2) {
    const group = names.slice(i, i + columns * 2)
    const files = await Promise.all(
      group.map(async (n) => {
        const input = folder + '/' + n + '-' + width + '-sm.jpg'
        const { height } = await sharp(input).metadata()
        return { input, height }
      }),
    )
    const gap = 8,
      stage = Math.max(...files.map((f) => f.height)) + gap
    await sharp({
      create: { width: columns * (w + gap), height: stage * 2, channels: 3, background: '#bbb' },
    })
      .composite(
        files.map((f, j) => ({
          input: f.input,
          left: (j % columns) * (w + gap),
          top: Math.floor(j / columns) * stage,
        })),
      )
      .jpeg({ quality: 90 })
      .toFile(folder + '/sheet' + width + '-' + count++ + '.jpg')
  }
}
