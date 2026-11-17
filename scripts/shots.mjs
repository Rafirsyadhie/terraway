// Section-by-section screenshots for visual review (each direct child of <main>, plus the footer).
//   node scripts/shots.mjs <label> <route> [desktop|tablet|mobile] [baseUrl]
import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright-core'

const [label = 'shots', route = '/', vp = 'desktop', base = 'http://localhost:4321'] = process.argv.slice(2)
const sizes = {
  desktop: { viewport: { width: 1440, height: 900 } },
  tablet: { viewport: { width: 834, height: 1112 }, hasTouch: true },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
}
const out = path.resolve(import.meta.dirname, '..', '.evidence', label)
mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' })
const page = await (await browser.newContext(sizes[vp])).newPage()
await page.goto(base + route, { waitUntil: 'domcontentloaded' })
await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {})
await page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight * 0.6) {
    window.scrollTo({ top: y, behavior: 'instant' })
    await new Promise((r) => setTimeout(r, 200))
  }
})
await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {})
await page.waitForTimeout(800)
const els = await page.$$('main > *, body > footer')
const name = route === '/' ? 'home' : route.slice(1).replace(/[/?=&#]/g, '_')
let i = 0
for (const el of els) {
  const box = await el.boundingBox()
  if (!box || box.height < 20) continue
  await el.scrollIntoViewIfNeeded()
  await page.waitForTimeout(250)
  await el.screenshot({ path: path.join(out, `${name}--${vp}--${String(i++).padStart(2, '0')}.png`) })
}
console.log(`${i} sections -> .evidence/${label}/${name}--${vp}--NN.png`)
await browser.close()
