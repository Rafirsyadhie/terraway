// Click-through checks for interactive features. Each check drives the real UI and asserts the visible result.
//   node scripts/interact.mjs [baseUrl]
// Prints PASS/FAIL per check and exits non-zero on any failure.
import { chromium } from 'playwright-core'

const base = process.argv[2] ?? 'http://localhost:4321'
const browser = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' })
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] })
const page = await ctx.newPage()
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

const results = []
async function check(name, fn) {
  try {
    const detail = await fn()
    results.push({ name, ok: true })
    console.log(`PASS ${name}${detail ? `  (${detail})` : ''}`)
  } catch (e) {
    results.push({ name, ok: false })
    console.log(`FAIL ${name}: ${e.message.split('\n')[0]}`)
  }
}
const assert = (cond, msg) => {
  if (!cond) throw new Error(msg)
}
const visibleCount = (sel) => page.$$eval(sel, (els) => els.filter((e) => !e.hidden && e.offsetParent !== null).length)
const go = async (path) => {
  await page.goto(base + path, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(400)
}
const checks = process.env.CHECKS?.split(',')
const want = (group) => !checks || checks.includes(group)

if (want('destinations')) {
  const card = '#explore [data-filter-item]'
  await check('destinations: all 11 shown, empty state hidden', async () => {
    await go('/destinations')
    const n = await visibleCount(card)
    assert(n === 11, `visible ${n}`)
    assert(await page.isHidden('#explore [data-filter-empty]'), 'empty state visible')
    return `${n} cards`
  })
  await check('destinations: region chip Papua filters to Raja Ampat', async () => {
    await page.click('#explore label.chip:has(input[name=region][value=papua])')
    await page.waitForTimeout(200)
    const names = await page.$$eval(card, (els) => els.filter((e) => !e.hidden).map((e) => e.querySelector('h3').textContent.trim()))
    assert(names.length === 1 && names[0] === 'Raja Ampat', names.join(','))
    assert(page.url().includes('region=papua'), 'url not updated')
    return `${names} · ${await page.textContent('[data-filter-count]')}`
  })
  await check('destinations: category + region with no match shows empty state', async () => {
    await page.click('#explore label.chip:has(input[name=category][value=mountains])')
    await page.waitForTimeout(200)
    assert((await visibleCount(card)) === 0, 'cards still visible')
    assert(await page.isVisible('#explore [data-filter-empty]'), 'empty state hidden')
  })
  await check('destinations: empty-state button clears every filter', async () => {
    await page.click('#explore [data-filter-clear]')
    await page.waitForTimeout(200)
    assert((await visibleCount(card)) === 11, 'not reset')
    assert(!page.url().includes('region='), 'url still filtered')
  })
  await check('destinations: search "volcano" finds the volcanic places', async () => {
    await page.fill('#dest-q', 'volcano')
    await page.waitForTimeout(400)
    const names = await page.$$eval(card, (els) => els.filter((e) => !e.hidden).map((e) => e.querySelector('h3').textContent.trim()))
    assert(names.length >= 2, names.join(','))
    return names.join(', ')
  })
  await check('destinations: Clear filters button resets search', async () => {
    await page.click('#explore [data-filter-reset]')
    await page.waitForTimeout(250)
    assert((await page.inputValue('#dest-q')) === '', 'search not cleared')
    assert((await visibleCount(card)) === 11, 'not all visible')
  })
  await check('destinations: ?region=sulawesi deep link pre-filters', async () => {
    await go('/destinations?region=sulawesi')
    const n = await visibleCount(card)
    assert(n === 2, `visible ${n}`)
    assert(await page.isChecked('input[name=region][value=sulawesi]'), 'chip not checked')
    return `${n} cards`
  })
  await check('destinations: region index "Show in the list" filters the grid', async () => {
    await go('/destinations')
    await page.click('[data-filter-target="explore"][data-value="kalimantan"]')
    await page.waitForTimeout(600)
    const n = await visibleCount(card)
    assert(n === 1, `visible ${n}`)
  })
  await check('destinations: keyboard arrow keys move between region chips', async () => {
    await go('/destinations')
    await page.focus('input[name=region][value=all]')
    await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(200)
    assert(await page.isChecked('input[name=region][value=sumatra]'), 'arrow did not select next chip')
  })
  await check('destinations: card link opens the destination page', async () => {
    await go('/destinations')
    await page.click('#explore [data-filter-item] h3 a >> nth=1')
    await page.waitForLoadState('domcontentloaded')
    assert(/\/destinations\/[a-z-]+$/.test(new URL(page.url()).pathname), page.url())
    return new URL(page.url()).pathname
  })
}

if (want('home')) {
  await check('home: experience index swaps the preview on hover', async () => {
    await go('/')
    await page.locator('[data-xp-index="3"]').scrollIntoViewIfNeeded()
    await page.hover('[data-xp-index="3"]')
    await page.waitForTimeout(300)
    const active = await page.$eval('[data-xp-frame].is-active', (el) => el.dataset.xpFrame)
    assert(active === '3', `active frame ${active}`)
  })
  await check('home: hero scroll cue jumps to the introduction', async () => {
    await go('/')
    await page.click('.hero__scroll')
    await page.waitForTimeout(900)
    assert(page.url().endsWith('#after-hero'), page.url())
  })
}

if (want('experiences')) {
  await check('experiences: sub-navigation anchors exist for all five sections', async () => {
    await go('/experiences')
    const hrefs = await page.$$eval('.xp-nav__link', (as) => as.map((a) => a.getAttribute('href')))
    for (const h of hrefs) assert(await page.$(h), `missing ${h}`)
    return hrefs.join(' ')
  })
}

if (want('contact')) {
  await check('contact: copy button copies the demo address and announces it', async () => {
    await go('/contact')
    await page.click('[data-copy]')
    await page.waitForTimeout(250)
    const status = await page.textContent('[data-copy-status]')
    const clip = await page.evaluate(() => navigator.clipboard.readText())
    assert(clip === 'hello@terraway.example', `clipboard: ${clip}`)
    return status
  })
  await check('contact: mailto link carries subject and body', async () => {
    const href = await page.getAttribute('a.btn--accent[href^="mailto:"]', 'href')
    assert(href.includes('subject=') && href.includes('body='), href)
  })
  await check('contact: question disclosures open and close', async () => {
    const first = page.locator('.qa__item').first()
    await first.locator('summary').click()
    assert(await first.evaluate((d) => d.open), 'did not open')
    await first.locator('summary').click()
    assert(!(await first.evaluate((d) => d.open)), 'did not close')
  })
}

await check('no page errors during the run', async () => {
  assert(errors.length === 0, errors.join(' | '))
})

await browser.close()
const failed = results.filter((r) => !r.ok).length
console.log(`\n${results.length - failed}/${results.length} checks passed`)
process.exit(failed ? 1 : 0)
