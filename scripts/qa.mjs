// Browser QA against a running preview server, driving the local Edge install through playwright-core.
//   npx astro preview --port 4321   (in another terminal)
//   node scripts/qa.mjs <label> [baseUrl]
// Every route found in dist/ is loaded at desktop, tablet and mobile sizes. The script records console errors,
// page errors, failed requests, broken images, horizontal overflow and missing heading/landmark basics, saves a
// screenshot per route and viewport to .evidence/<label>/, and exercises the mobile drawer.
// Environment: QA_ONLY=/a,/b limits routes; QA_VIEWPORTS=desktop,mobile limits viewports; QA_FULL=1 full-page shots.
import { mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright-core'

const label = process.argv[2] ?? 'adhoc'
const base = process.argv[3] ?? 'http://localhost:4321'
const root = path.resolve(import.meta.dirname, '..')
const out = path.join(root, '.evidence', label)
mkdirSync(out, { recursive: true })

function discover(dir, prefix = '') {
  const routes = []
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name)
    if (statSync(full).isDirectory()) {
      if (name === '_astro') continue
      routes.push(...discover(full, `${prefix}/${name}`))
    } else if (name === 'index.html') {
      routes.push(prefix || '/')
    }
  }
  return routes
}

const only = process.env.QA_ONLY?.split(',')
const routes = [...discover(path.join(root, 'dist')).sort(), '/does-not-exist'].filter((r) => !only || only.includes(r))
const viewports = {
  desktop: { width: 1440, height: 900 },
  tablet: { width: 834, height: 1112, hasTouch: true },
  mobile: { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
}
const vps = process.env.QA_VIEWPORTS?.split(',') ?? Object.keys(viewports)
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const browser = await chromium.launch({ executablePath: EDGE })
const report = { label, base, at: new Date().toISOString(), pages: [], checks: [] }
const slug = (r) => (r === '/' ? 'home' : r.slice(1).replace(/\//g, '_'))

async function open(vp, route) {
  const { width, height, ...rest } = viewports[vp]
  const ctx = await browser.newContext({ viewport: { width, height }, ...rest })
  const page = await ctx.newPage()
  const issues = []
  page.on('console', (m) => {
    // The 404 route is expected to report its own 404 status.
    if (route.includes('does-not-exist') && m.text().includes('404')) return
    if (['error', 'warning'].includes(m.type())) issues.push(`${m.type()}: ${m.text().slice(0, 240)}`)
  })
  page.on('pageerror', (e) => issues.push(`pageerror: ${e.message.slice(0, 240)}`))
  page.on('requestfailed', (r) => {
    const f = r.failure()?.errorText ?? ''
    if (!f.includes('ERR_ABORTED')) issues.push(`requestfailed: ${r.url().slice(0, 140)} ${f}`)
  })
  page.on('response', (r) => r.status() >= 400 && !r.url().includes('does-not-exist') && issues.push(`http ${r.status()}: ${r.url().slice(0, 140)}`))
  const res = await page.goto(base + route, { waitUntil: 'domcontentloaded' })
  // First requests for a new imgix crop can be slow while the CDN renders it; cap the wait instead of failing.
  await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {})
  return { ctx, page, issues, status: res?.status() }
}

for (const vp of vps) {
  for (const route of routes) {
    const { ctx, page, issues, status } = await open(vp, route)
    // Scroll through once so lazy images load and reveal observers fire, then return to the top.
    await page.evaluate(async () => {
      // behavior "instant": the site uses smooth scrolling, which would let each step cancel the previous one.
      // open disclosures too (itinerary days carry photographs), so their images are checked as well
      document.querySelectorAll('details').forEach((d) => (d.open = true))
      for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight * 0.7) {
        window.scrollTo({ top: y, behavior: 'instant' })
        await new Promise((r) => setTimeout(r, 160))
      }
      window.scrollTo({ top: 0, behavior: 'instant' })
    })
    await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {})
    // give images that are still decoding up to 10 s before judging them
    await page
      .waitForFunction(() => [...document.images].filter((i) => !i.closest('dialog') && i.checkVisibility()).every((i) => i.complete), null, { timeout: 10000 })
      .catch(() => {})
    await page.waitForTimeout(700)
    const m = await page.evaluate(() => {
      // Leaflet tiles are sized by the map; the lightbox image is filled in on open. Neither ships in the HTML.
      const imgs = [...document.images].filter((i) => !i.closest('.leaflet-container') && i.getAttribute('src'))
      return {
        overflowX: document.documentElement.scrollWidth - window.innerWidth,
        // Map tiles legitimately extend past the viewport inside the clipped Leaflet container.
        wideEls: [...document.querySelectorAll('body *')]
          .filter((el) => !el.closest('.leaflet-container'))
          .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1 && getComputedStyle(el).position !== 'fixed')
          .slice(0, 4)
          .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}`),
        // The lightbox <img> has no src until it opens; only images that tried to load count.
        // any image on screen (not in the closed lightbox) that is empty, failed, or never finished loading
        brokenImages: imgs
          .filter((i) => !i.closest('dialog') && i.checkVisibility() && i.getBoundingClientRect().width > 1)
          .filter((i) => !(i.currentSrc || i.getAttribute('src')) || !i.complete || i.naturalWidth === 0)
          .map((i) => (i.currentSrc || i.src || 'no src').slice(0, 100)),
        imgsMissingDims: imgs.filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).length,
        imgsMissingAlt: imgs.filter((i) => !i.hasAttribute('alt')).length,
        h1: document.querySelectorAll('h1').length,
        title: document.title,
        landmarks: ['header', 'nav', 'main', 'footer'].filter((t) => !document.querySelector(t)),
      }
    })
    await page.screenshot({ path: path.join(out, `${slug(route)}--${vp}.png`), fullPage: !!process.env.QA_FULL })
    report.pages.push({ route, vp, status, ...m, issues })
    const flag = m.overflowX > 0 || m.brokenImages.length || issues.length || m.h1 !== 1 || m.imgsMissingDims || m.imgsMissingAlt || m.landmarks.length
    console.log(`${flag ? 'WARN' : 'ok  '} ${vp.padEnd(7)} ${route.padEnd(36)} ${status} h1=${m.h1} overflow=${m.overflowX}${m.wideEls.length ? ` wide=${m.wideEls.join(',')}` : ''}${m.brokenImages.length ? ` broken=${m.brokenImages.length}` : ''}${m.imgsMissingDims ? ` noDims=${m.imgsMissingDims}` : ''}${m.imgsMissingAlt ? ` noAlt=${m.imgsMissingAlt}` : ''}${m.landmarks.length ? ` missing=${m.landmarks}` : ''}${issues.length ? `\n      ${issues.join('\n      ')}` : ''}`)
    await ctx.close()
  }
}

// Mobile drawer: opens, traps focus inside, closes on Escape and returns focus to the button.
if (vps.includes('mobile')) {
  const { ctx, page } = await open('mobile', '/')
  await page.click('[data-drawer-open]')
  await page.waitForTimeout(450)
  const opened = await page.evaluate(() => document.querySelector('dialog[data-drawer]')?.open)
  await page.screenshot({ path: path.join(out, 'drawer-open--mobile.png') })
  await page.keyboard.press('Tab')
  const focusInside = await page.evaluate(() => !!document.activeElement?.closest('dialog[data-drawer]'))
  await page.keyboard.press('Escape')
  await page.waitForTimeout(450)
  const closed = await page.evaluate(() => !document.querySelector('dialog[data-drawer]')?.open)
  const focusBack = await page.evaluate(() => document.activeElement?.hasAttribute('data-drawer-open'))
  await page.click('[data-drawer-open]')
  await page.waitForTimeout(450)
  await page.click('.drawer__link[href="/destinations"]')
  await page.waitForURL('**/destinations')
  const navigated = page.url().endsWith('/destinations')
  report.checks.push({ name: 'drawer', opened, focusInside, closed, focusBack, navigated })
  console.log(`drawer: opened=${opened} focusInside=${focusInside} escCloses=${closed} focusReturns=${focusBack} linkNavigates=${navigated}`)
  await ctx.close()
}

// Header turns solid after scrolling on an overlay page.
if (vps.includes('desktop')) {
  const { ctx, page } = await open('desktop', '/')
  const before = await page.evaluate(() => document.querySelector('[data-site-header]').classList.contains('is-scrolled'))
  await page.mouse.wheel(0, 900)
  await page.waitForTimeout(500)
  const after = await page.evaluate(() => document.querySelector('[data-site-header]').classList.contains('is-scrolled'))
  await page.screenshot({ path: path.join(out, 'header-scrolled--desktop.png') })
  report.checks.push({ name: 'header-scroll', before, after })
  console.log(`header: solid-before-scroll=${before} solid-after-scroll=${after}`)
  await ctx.close()
}

writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 2))
await browser.close()
console.log(`report: .evidence/${label}/report.json`)
