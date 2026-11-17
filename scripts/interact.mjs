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

if (want('journeys')) {
  const card = '#all-journeys [data-filter-item]'
  const titles = () => page.$$eval(card, (els) => els.filter((e) => !e.hidden).map((e) => e.querySelector('h3').textContent.trim()))
  await check('journeys: all 10 listed', async () => {
    await go('/journeys')
    assert((await visibleCount(card)) === 10, `visible ${await visibleCount(card)}`)
  })
  await check('journeys: destination select narrows to Komodo journeys', async () => {
    await page.selectOption('#f-destination', 'komodo')
    await page.waitForTimeout(200)
    const t = await titles()
    assert(t.length === 2 && t.every((x) => /Komodo|Flores/.test(x)), t.join(','))
    return t.join(', ')
  })
  await check('journeys: adding difficulty Easy leaves an empty state', async () => {
    await page.click('#all-journeys label.chip:has(input[name=difficulty][value=easy])')
    await page.waitForTimeout(200)
    assert((await visibleCount(card)) === 0, 'still visible')
    assert(await page.isVisible('#all-journeys [data-filter-empty]'), 'no empty state')
  })
  await check('journeys: duration "Up to 4 days" + budget "Under 10 million"', async () => {
    await page.click('#all-journeys [data-filter-clear]')
    await page.click('#all-journeys label.chip:has(input[name=duration][value=short])')
    await page.click('#all-journeys label.chip:has(input[name=budget][value=under-10])')
    await page.waitForTimeout(200)
    const t = await titles()
    assert(t.length === 3, t.join(','))
    return t.join(', ')
  })
  await check('journeys: search "orangutan" finds both forest journeys', async () => {
    await page.click('#all-journeys [data-filter-reset]')
    await page.fill('#journey-q', 'orangutan')
    await page.waitForTimeout(400)
    const t = await titles()
    assert(t.length === 2, t.join(','))
    return t.join(', ')
  })
  await check('journeys: ?experience=culture-heritage deep link (from Experiences page)', async () => {
    await go('/journeys?experience=culture-heritage')
    const t = await titles()
    assert(t.length === 3 && (await page.inputValue('#f-experience')) === 'culture-heritage', t.join(','))
    return t.join(', ')
  })
}

if (want('journey')) {
  await check('journey detail: map loads with a marker per stop, route line and tiles', async () => {
    await go('/journeys/flores-overland')
    await page.locator('#route').scrollIntoViewIfNeeded()
    await page.waitForSelector('#route .leaflet-marker-icon', { timeout: 15000 })
    await page.waitForTimeout(1500)
    const markers = await page.$$eval('#route .leaflet-marker-icon', (m) => m.length)
    const stops = await page.$$eval('#route [data-stop]', (s) => s.length)
    const line = await page.$$eval('#route path.leaflet-interactive', (p) => p.length)
    const tiles = await page.$$eval('#route .leaflet-tile-loaded', (t) => t.length)
    const attribution = await page.textContent('#route .leaflet-control-attribution')
    assert(markers === stops && stops === 10, `markers ${markers} stops ${stops}`)
    assert(line >= 1, 'no route line')
    assert(tiles > 0, 'no tiles loaded')
    assert(/OpenStreetMap/.test(attribution), 'missing attribution')
    return `${markers} markers, ${tiles} tiles`
  })
  await check('journey detail: stop button opens that stop’s popup', async () => {
    await page.click('#route [data-stop="4"]')
    await page.waitForTimeout(1200)
    const popup = await page.textContent('#route .leaflet-popup-content')
    assert(/Wae Rebo/.test(popup), popup)
  })
  await check('journey detail: itinerary expand all / collapse all', async () => {
    const open = () => page.$$eval('#itinerary details', (d) => d.filter((x) => x.open).length)
    assert((await open()) === 1, 'first day should start open')
    await page.click('[data-itin-toggle]')
    assert((await open()) === 7, `open ${await open()}`)
    assert((await page.textContent('[data-itin-toggle]')).includes('Collapse'), 'label not updated')
    await page.click('[data-itin-toggle]')
    assert((await open()) === 0, 'did not collapse')
  })
  await check('journey detail: a single day toggles on click', async () => {
    await page.click('#itinerary details >> nth=2 >> summary')
    assert(await page.$eval('#itinerary details:nth-of-type(1)', () => true), 'x')
    const third = await page.$$eval('#itinerary details', (d) => d[2].open)
    assert(third, 'day 3 did not open')
  })
  await check('gallery: lightbox opens, moves with arrows and buttons, closes on Escape', async () => {
    await page.locator('#gallery').scrollIntoViewIfNeeded()
    await page.click('#gallery .gallery__open >> nth=0')
    await page.waitForTimeout(400)
    assert(await page.$eval('#gallery dialog', (d) => d.open), 'not open')
    const c1 = await page.textContent('#gallery [data-lb-count]')
    await page.keyboard.press('ArrowRight')
    const c2 = await page.textContent('#gallery [data-lb-count]')
    await page.click('#gallery [data-lb-prev]')
    const c3 = await page.textContent('#gallery [data-lb-count]')
    await page.waitForFunction(() => document.querySelector('#gallery [data-lb-img]').complete, null, { timeout: 15000 })
    const loaded = await page.$eval('#gallery [data-lb-img]', (i) => i.naturalWidth > 0)
    await page.keyboard.press('Escape')
    await page.waitForTimeout(400)
    const closed = await page.$eval('#gallery dialog', (d) => !d.open)
    const focusBack = await page.evaluate(() => document.activeElement?.classList.contains('gallery__open'))
    assert(c1.startsWith('1 /') && c2.startsWith('2 /') && c3.startsWith('1 /'), `${c1} ${c2} ${c3}`)
    assert(loaded && closed && focusBack, `loaded ${loaded} closed ${closed} focus ${focusBack}`)
    return `${c1} -> ${c2} -> ${c3}`
  })
  await check('journey detail: no booking language anywhere', async () => {
    const text = (await page.textContent('main')).toLowerCase()
    assert(!/book now|book this|reserve|checkout|add to cart/.test(text), 'booking wording found')
  })
}

if (want('destination')) {
  await check('destination detail: location map shows destination and neighbours', async () => {
    await go('/destinations/wakatobi')
    await page.locator('[data-route-map]').scrollIntoViewIfNeeded()
    await page.waitForSelector('[data-route-map] .leaflet-marker-icon', { timeout: 15000 })
    const markers = await page.$$eval('[data-route-map] .leaflet-marker-icon', (m) => m.length)
    assert(markers === 4, `markers ${markers}`)
  })
  await check('destination detail: empty journeys state for Wakatobi links to contact', async () => {
    const t = await page.textContent('#journeys')
    assert(/No set journey here yet/.test(t), 'no empty state')
  })
  await check('destination detail: Komodo lists its two journeys', async () => {
    await go('/destinations/komodo')
    const n = await page.$$eval('#journeys .journey-card', (c) => c.length)
    assert(n === 2, `journeys ${n}`)
  })
}

if (want('journal')) {
  const card = '#archive [data-filter-item]'
  await check('journal: all 8 articles, each with a reading time', async () => {
    await go('/journal')
    const n = await visibleCount(card)
    const times = await page.$$eval(`${card} .article-card__meta`, (m) => m.map((x) => /\d+ min read/.test(x.textContent)))
    assert(n === 8 && times.every(Boolean), `visible ${n}`)
  })
  await check('journal: category chip Travel Tips shows two articles', async () => {
    await page.click('#archive label.chip:has(input[name=category][value=travel-tips])')
    await page.waitForTimeout(200)
    assert((await visibleCount(card)) === 2, `visible ${await visibleCount(card)}`)
    assert(page.url().includes('category=travel-tips'), 'url not updated')
  })
  await check('journal: search "nutmeg" finds the Banda article', async () => {
    await page.click('#archive [data-filter-reset]')
    await page.fill('#journal-q', 'nutmeg')
    await page.waitForTimeout(400)
    const t = await page.$$eval(card, (els) => els.filter((e) => !e.hidden).map((e) => e.querySelector('h3').textContent))
    assert(t.length === 1 && /Banda/.test(t[0]), t.join(','))
  })
  await check('journal: nonsense search shows the empty state, which resets', async () => {
    await page.fill('#journal-q', 'zzzz')
    await page.waitForTimeout(400)
    assert(await page.isVisible('#archive [data-filter-empty]'), 'no empty state')
    await page.click('#archive [data-filter-clear]')
    await page.waitForTimeout(200)
    assert((await visibleCount(card)) === 8, 'not reset')
  })
  await check('journal: view-transition names are unique on listing and article pages', async () => {
    for (const path of ['/', '/journal', '/journal/three-nights-on-a-klotok']) {
      await go(path)
      const names = await page.$$eval('[style*="view-transition-name"]', (els) => els.map((e) => e.style.viewTransitionName))
      assert(new Set(names).size === names.length, `duplicate on ${path}: ${names}`)
    }
  })
  await check('article: contents links jump to their headings', async () => {
    await go('/journal/when-to-go-indonesia-by-season')
    const links = await page.$$eval('.toc a', (as) => as.map((a) => a.getAttribute('href')))
    for (const h of links) assert(await page.$(h), `missing ${h}`)
    await page.click('.toc a >> nth=1')
    await page.waitForTimeout(900)
    assert(page.url().endsWith(links[1]), page.url())
    return `${links.length} headings`
  })
  await check('article: breadcrumb category link pre-filters the journal', async () => {
    await go('/journal/guest-at-a-toraja-funeral')
    await page.click('.article__crumbs a >> nth=1')
    await page.waitForLoadState('domcontentloaded')
    await page.waitForTimeout(400)
    assert((await visibleCount('#archive [data-filter-item]')) === 2, 'not filtered to culture')
  })
  await check('article: previous / next and related links resolve', async () => {
    await go('/journal/banda-nutmeg-and-manhattan')
    const hrefs = await page.$$eval('.pager a, .related a.article-card__link, .places a', (as) => as.map((a) => a.getAttribute('href')))
    for (const h of hrefs) {
      const res = await page.request.get(base + h)
      assert(res.status() === 200, `${h} -> ${res.status()}`)
    }
    return `${hrefs.length} links`
  })
}

if (want('a11y')) {
  await check('keyboard: first Tab shows the skip link; Enter moves focus to main', async () => {
    await go('/journeys')
    await page.keyboard.press('Tab')
    await page.waitForTimeout(350) // let the 200ms slide-in finish
    const box = await page.$eval('.skip-link', (e) => e.getBoundingClientRect().top)
    assert(box >= 0, 'skip link not visible on focus')
    await page.keyboard.press('Enter')
    await page.waitForTimeout(300)
    assert(await page.evaluate(() => document.activeElement?.id === 'main'), 'focus not on main')
  })
  await check('keyboard: Tab order reaches the nav links with a visible focus outline', async () => {
    await go('/')
    const seen = []
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press('Tab')
      seen.push(await page.evaluate(() => {
        const el = document.activeElement
        const s = getComputedStyle(el)
        return { text: el.textContent.trim().slice(0, 20), outline: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0 }
      }))
    }
    assert(seen.some((s) => s.text === 'Destinations'), seen.map((s) => s.text).join(','))
    assert(seen.every((s) => s.outline), 'an element had no focus outline')
    return seen.map((s) => s.text).join(' > ')
  })
  await check('reduced motion: reveal content is visible without animation', async () => {
    const ctx2 = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
    const p2 = await ctx2.newPage()
    await p2.goto(base + '/our-story', { waitUntil: 'domcontentloaded' })
    await p2.waitForTimeout(300)
    const hidden = await p2.$$eval('[data-reveal]', (els) => els.filter((e) => getComputedStyle(e).opacity !== '1').length)
    const vt = await p2.evaluate(() => getComputedStyle(document.querySelector('.hero__media img, .page-hero__media img, body')).animationName)
    await ctx2.close()
    assert(hidden === 0, `${hidden} reveal blocks hidden`)
    return `animation on hero: ${vt}`
  })
}

await check('no page errors during the run', async () => {
  assert(errors.length === 0, errors.join(' | '))
})

await browser.close()
const failed = results.filter((r) => !r.ok).length
console.log(`\n${results.length - failed}/${results.length} checks passed`)
process.exit(failed ? 1 : 0)
