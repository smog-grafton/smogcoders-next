import { chromium } from 'playwright'
const browser = await chromium.launch({ args: ['--disable-gpu'] })
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  })
  const client = await page.context().newCDPSession(page)
  await client.send('Network.enable')
  await client.send('Network.setCacheDisabled', { cacheDisabled: true })
  await client.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: 100,
    downloadThroughput: (4 * 1000000) / 8,
    uploadThroughput: (1.5 * 1000000) / 8,
  })
  await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  await page.addInitScript(() => {
    window.scores = { lcp: 0, cls: 0, paints: [], shifts: [] }
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        window.scores.lcp = Math.round(entry.startTime)
        window.scores.paints.push([Math.round(entry.startTime), entry.element?.outerHTML.slice(0, 110)])
      }
    }).observe({ type: 'largest-contentful-paint', buffered: true })
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        if (!entry.hadRecentInput) {
          window.scores.cls += entry.value
          window.scores.shifts.push([
            Math.round(entry.startTime),
            entry.value,
            entry.sources.map((s) => [
              s.node?.nodeName,
              s.node?.className,
              s.previousRect.y,
              s.currentRect.y,
              s.previousRect.width,
              s.currentRect.width,
            ]),
          ])
        }
    }).observe({ type: 'layout-shift', buffered: true })
  })
  await page.goto(process.env.BASE_URL || 'http://127.0.0.1:3211')
  await page.waitForTimeout(4000)
  console.log(
    'Chromium',
    browser.version(),
    await page.evaluate(() =>
      JSON.stringify({
        scores: window.scores,
        resources: performance
          .getEntriesByType('resource')
          .filter((e) => e.name.match(/woff2|side-b|css/))
          .map((e) => [
            e.name.split('/').pop(),
            Math.round(e.startTime),
            Math.round(e.responseEnd),
            e.transferSize,
          ]),
      }),
    ),
  )
} finally {
  await browser.close()
}
