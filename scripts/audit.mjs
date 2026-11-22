// Final audit against a running preview server.
//   node scripts/audit.mjs [baseUrl]
// 1. Link integrity: every internal href on every page returns 200, and every #fragment exists on its target page.
// 2. Accessibility: axe-core (WCAG 2.1 A/AA rules, including colour contrast) on every page, desktop and mobile.
// 3. Lab performance: LCP and CLS per page on an unthrottled local server (indicative only, not field data).
// 4. Photo library: every photograph URL in src/data/photos.json resolves on the Unsplash CDN.
// 5. Photo repeats: no photograph appears in two places on the same built page (src/lib/photos.ts photoPicker).
import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { chromium } from 'playwright-core'

const require = createRequire(import.meta.url)
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8')
const base = process.argv[2] ?? 'http://localhost:4321'
const root = path.resolve(import.meta.dirname, '..')
const out = path.join(root, '.evidence', 'audit')
mkdirSync(out, { recursive: true })

function discover(dir, prefix = '') {
  const routes = []
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name)
    if (statSync(full).isDirectory() && name !== '_astro') routes.push(...discover(full, `${prefix}/${name}`))
    else if (name === 'index.html') routes.push(prefix || '/')
  }
  return routes
}
const routes = discover(path.join(root, 'dist')).sort()
const browser = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' })
const report = { links: [], axe: [], perf: [], photos: [], repeats: [] }
let failures = 0

// ---------- 1. Links ----------
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage()
const hrefs = new Map()
const idsByRoute = new Map()
for (const route of routes) {
  await page.goto(base + route, { waitUntil: 'domcontentloaded' })
  const found = await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href')))
  idsByRoute.set(route, new Set(await page.$$eval('[id]', (els) => els.map((e) => e.id))))
  for (const h of found) if (!hrefs.has(h)) hrefs.set(h, route)
}
const internal = [...hrefs.keys()].filter((h) => h.startsWith('/') || h.startsWith('#'))
for (const h of internal) {
  const from = hrefs.get(h)
  const [pathPart, frag] = h.startsWith('#') ? [from, h.slice(1)] : h.split('#')
  const cleanPath = pathPart.split('?')[0] || '/'
  const res = await page.request.get(base + cleanPath)
  let ok = res.status() === 200
  let note = `${res.status()}`
  if (ok && frag) {
    const target = cleanPath.replace(/\/$/, '') || '/'
    const ids = idsByRoute.get(target)
    if (ids && !ids.has(decodeURIComponent(frag))) {
      ok = false
      note = `missing #${frag}`
    }
  }
  report.links.push({ href: h, from, ok, note })
  if (!ok) {
    failures++
    console.log(`LINK FAIL ${h} (from ${from}): ${note}`)
  }
}
const external = [...hrefs.keys()].filter((h) => /^https?:/.test(h))
console.log(`links: ${internal.length} internal checked, ${report.links.filter((l) => !l.ok).length} failing; ${external.length} external (not fetched)`)

// ---------- 2. Accessibility ----------
for (const vp of ['desktop', 'mobile']) {
  const ctx = await browser.newContext(vp === 'desktop' ? { viewport: { width: 1440, height: 900 } } : { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  const p = await ctx.newPage()
  for (const route of routes) {
    await p.goto(base + route, { waitUntil: 'domcontentloaded' })
    await p.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {})
    // Reveal all fade-up blocks first so axe measures contrast on final, fully opaque text.
    await p.evaluate(() => document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible')))
    await p.waitForTimeout(800)
    await p.addScriptTag({ content: axeSource })
    const result = await p.evaluate(async () =>
      // eslint-disable-next-line no-undef
      axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] } }),
    )
    const violations = result.violations.map((v) => ({ id: v.id, impact: v.impact, count: v.nodes.length, sample: v.nodes[0]?.target.join(' '), summary: v.nodes[0]?.failureSummary?.split('\n')[1]?.trim() }))
    report.axe.push({ route, vp, violations })
    if (violations.length) {
      failures += violations.length
      console.log(`AXE ${vp} ${route}: ${violations.map((v) => `${v.id}(${v.impact}) x${v.count} @ ${v.sample} :: ${v.summary}`).join(' | ')}`)
    }
  }
  await ctx.close()
}
console.log(`axe: ${report.axe.filter((a) => a.violations.length === 0).length}/${report.axe.length} page loads with zero violations`)

// ---------- 3. Lab performance ----------
const perfRoutes = ['/', '/destinations', '/destinations/raja-ampat', '/journeys', '/journeys/komodo-by-phinisi', '/journal', '/journal/when-to-go-indonesia-by-season', '/experiences']
for (const vp of ['desktop', 'mobile']) {
  for (const route of perfRoutes) {
    const ctx = await browser.newContext(vp === 'desktop' ? { viewport: { width: 1440, height: 900 } } : { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 })
    const p = await ctx.newPage()
    await p.addInitScript(() => {
      window.__lcp = 0
      window.__cls = 0
      new PerformanceObserver((l) => l.getEntries().forEach((e) => (window.__lcp = e.startTime))).observe({ type: 'largest-contentful-paint', buffered: true })
      new PerformanceObserver((l) => l.getEntries().forEach((e) => !e.hadRecentInput && (window.__cls += e.value))).observe({ type: 'layout-shift', buffered: true })
    })
    await p.goto(base + route, { waitUntil: 'load' })
    await p.waitForTimeout(2500)
    await p.mouse.wheel(0, 1800)
    await p.waitForTimeout(1200)
    const m = await p.evaluate(() => ({ lcp: Math.round(window.__lcp), cls: Number(window.__cls.toFixed(3)), bytes: performance.getEntriesByType('resource').reduce((s, r) => s + (r.transferSize || 0), 0), js: performance.getEntriesByType('resource').filter((r) => r.initiatorType === 'script').reduce((s, r) => s + (r.transferSize || 0), 0) }))
    report.perf.push({ route, vp, ...m })
    console.log(`perf ${vp.padEnd(7)} ${route.padEnd(42)} LCP ${String(m.lcp).padStart(5)} ms  CLS ${m.cls}  JS ${(m.js / 1024).toFixed(1)} KB`)
    await ctx.close()
  }
}

// ---------- 4. Photos ----------
const photos = JSON.parse(readFileSync(path.join(root, 'src', 'data', 'photos.json'), 'utf8'))
for (const [key, p] of Object.entries(photos)) {
  // Paced, with a retry on 429: the CDN rate-limits bursts, which says nothing about whether a photo exists.
  let res
  for (let attempt = 0; attempt < 4; attempt++) {
    res = await fetch(`https://images.unsplash.com/photo-${p.id}?w=64&auto=format`)
    if (res.status !== 429) break
    await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)))
  }
  await new Promise((r) => setTimeout(r, 150))
  report.photos.push({ key, status: res.status })
  if (res.status !== 200) {
    failures++
    console.log(`PHOTO FAIL ${key}: ${res.status}`)
  }
}
console.log(`photos: ${report.photos.filter((p) => p.status === 200).length}/${report.photos.length} resolve`)

// ---------- 5. Photo repeats ----------
// Read from the built HTML. Lightbox data (inside <script>) is ignored, as is the desktop-only half of a responsive
// pair (sizes ending in "1px"), which is never on screen together with its mobile twin.
{
  const keyById = Object.fromEntries(Object.entries(photos).map(([k, v]) => [v.id, k]))
  for (const route of routes) {
    const html = readFileSync(path.join(root, 'dist', route, 'index.html'), 'utf8').replace(/<script[\s\S]*?<\/script>/g, '')
    const counts = {}
    for (const m of html.matchAll(/<img[^>]*?\ssrc="https:\/\/images\.unsplash\.com\/photo-([0-9a-f-]+)\?[^>]*>/g)) {
      if (/sizes="[^"]*,\s*1px"/.test(m[0])) continue
      counts[m[1]] = (counts[m[1]] ?? 0) + 1
    }
    for (const [id, n] of Object.entries(counts)) {
      if (n < 2) continue
      failures++
      report.repeats.push({ route, photo: keyById[id] ?? id, times: n })
      console.log(`REPEAT ${route}: ${keyById[id] ?? id} x${n}`)
    }
  }
  console.log(`repeats: ${report.repeats.length ? report.repeats.length + ' photo(s) shown twice on a page' : 'no photo shown twice on any page'}`)
}

writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 2))
await browser.close()
console.log(failures ? `\n${failures} issue(s) found` : '\nAudit clean')
process.exit(failures ? 1 : 0)
