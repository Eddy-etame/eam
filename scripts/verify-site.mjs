/**
 * Site verification rig — the way to PROVE a change on this site.
 * Real wheel events (→ Lenis → ScrollTrigger: the only scroll path that works
 * headless), desktop + phone, console errors, horizontal overflow, the offer
 * bands → contact prefill, every Boxing Center link, frame pacing while
 * scrolling the home page, and a throttled first visit (the curtain must
 * never hold the page). Screenshots land in .verify/ (gitignored) — look at
 * them: a passing assertion does not prove a page looks right.
 *
 *   npm run build && npx next start -p 3030
 *   node scripts/verify-site.mjs http://localhost:3030            # every suite
 *   node scripts/verify-site.mjs http://localhost:3030 world home # chosen ones
 *   node scripts/verify-site.mjs http://localhost:3030 walk:/fr/services
 *
 * Suites: prices · offers · marks · traversee · pages · world · home · slow — and walk:<path>,
 * which walks ANY page screen by screen, desktop then phone, one capture per
 * screen (never part of « every suite »: it is asked for by name).
 *
 * Uses the browser already on the machine through the playwright
 * devDependency: Edge by default (channel msedge), or EAM_BROWSER=chrome.
 * Without a spare 3 GB of memory, do not run this on the laptop: the
 * « Essai » workflow (.github/workflows/essai.yml) runs it on GitHub's
 * machine and keeps the captures. Exits 1 when a check fails.
 */
import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const ORIGIN = process.argv[2] ?? 'http://localhost:3030'
const SUITES = process.argv.slice(3)
const OUT = path.join(process.cwd(), '.verify')
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({ channel: process.env.EAM_BROWSER ?? 'msedge', headless: true })
const results = []
const log = (ok, name, detail = '') => {
  results.push({ ok, name, detail })
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`)
}

async function open(mode, url, { intro = false } = {}) {
  const ctx = await browser.newContext(
    mode === 'd'
      ? { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'fr-FR' }
      : {
          viewport: { width: 390, height: 844 },
          deviceScaleFactor: 2,
          isMobile: true,
          hasTouch: true,
          locale: 'fr-FR',
        },
  )
  // Skip the preloader ceremony unless the suite is about it.
  if (!intro) await ctx.addInitScript(() => sessionStorage.setItem('eam:intro-shown', '1'))
  const page = await ctx.newPage()
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 200)))
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + String(e).slice(0, 200)))
  await page.goto(ORIGIN + url, { waitUntil: 'networkidle', timeout: 60000 })
  await page.waitForTimeout(1200)
  return { ctx, page, errors }
}

const overflow = (page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)

async function wheelTo(page, y, step = 500) {
  // Real wheel events → Lenis → ScrollTrigger (the only path that works headless).
  let cur = await page.evaluate(() => window.scrollY)
  let guard = 0
  while (cur < y - 40 && guard++ < 200) {
    await page.mouse.wheel(0, step)
    await page.waitForTimeout(110)
    cur = await page.evaluate(() => window.scrollY)
  }
  await page.waitForTimeout(1400) // Lenis momentum settles
  return cur
}

async function shot(page, name) {
  await page.screenshot({ path: path.join(OUT, name + '.jpg'), quality: 72, type: 'jpeg' })
}

// ── SUITE: prices ────────────────────────────────────────────────────────────
async function prices() {
  const pricey = /\d[\s\u00A0\u202F]?000[\s\u00A0\u202F]?€|€\s?\d,000/
  for (const url of [
    '/fr', '/en', '/fr/services', '/en/services', '/fr/contact', '/en/contact',
    '/fr/services/site-vitrine', '/fr/services/e-commerce', '/fr/services/refonte', '/fr/services/seo-geo',
    '/en/services/site-vitrine', '/en/services/seo-geo',
  ]) {
    const { ctx, page, errors } = await open('d', url)
    const text = await page.evaluate(() => document.documentElement.outerHTML)
    const hit = text.match(pricey)
    log(!hit, `no website price on ${url}`, hit ? hit[0] : '')
    if (url.includes('seo-geo') || url.endsWith('/services') || url.endsWith('/contact'))
      log(/650[\s\u00A0]?€|€650/.test(text), `SEO & GEO shows 650 on ${url}`)
    // Raised on 2026-12-04 (Eddy): the former figure may not survive anywhere.
    log(!/300[\s\u00A0]?€|€300/.test(text), `the former 300 figure is gone from ${url}`)
    // One list of four offers: the retired fifth name may not come back.
    // (outerHTML writes an ampersand as &amp;)
    log(!/immersif &(?:amp;)? identité|Immersive site &(?:amp;)? identity/i.test(text), `no « immersif & identité » offer on ${url}`)
    log(errors.length === 0, `console clean ${url}`, errors.join(' | '))
    await ctx.close()
  }
  for (const [url, re] of [['/llms.txt', pricey]]) {
    const r = await fetch(ORIGIN + url)
    const t = await r.text()
    log(!re.test(t), `no website price in ${url}`)
  }
  for (const url of ['/fr/services', '/fr/contact', '/fr/services/site-vitrine']) {
    const r = await fetch(ORIGIN + url, { headers: { Accept: 'text/markdown' } })
    const t = await r.text()
    log(r.headers.get('content-type')?.includes('markdown') && !pricey.test(t), `markdown twin clean ${url}`)
  }
}

// ── SUITE: offers (bands → contact prefill) ──────────────────────────────────
async function offers() {
  for (const mode of ['d', 'm']) {
    // From the services hub: the quote link of an offer card is an ordinary
    // navigation to ?sujet=…#devis — and the hub names each offer exactly once.
    let { ctx, page, errors } = await open(mode, '/fr/services')
    const named = await page.evaluate(() => {
      const text = document.querySelector('main')?.innerText ?? ''
      return ['Site vitrine sur-mesure', 'E-commerce', 'SEO & GEO', 'Refonte & performance'].map(
        (name) => text.split(name).length - 1,
      )
    })
    log(named.every((n) => n === 1), `[${mode}] hub names each of the four offers once`, JSON.stringify(named))
    log((await page.locator('main a[href*="/services/site-vitrine#signature"]').count()) === 1, `[${mode}] hub shows the Signature option once`)
    const band = page.locator('a[data-sujet="e-commerce"]').first()
    await band.scrollIntoViewIfNeeded()
    await page.waitForTimeout(900)
    await shot(page, `offers-hub-${mode}`)
    await Promise.all([page.waitForURL(/\/fr\/contact\?sujet=e-commerce/), band.click()])
    await page.waitForTimeout(1500)
    const msg = await page.locator('#message').inputValue()
    log(/Sujet : E-commerce/.test(msg), `[${mode}] hub band → contact prefilled`, JSON.stringify(msg))
    log(errors.length === 0, `[${mode}] console clean hub→contact`, errors.join(' | '))
    await ctx.close()

    // The home's « Identité & design » craft lands ON the Signature option of
    // the showcase site — not at the top of that page, and never on a dead end.
    ;({ ctx, page, errors } = await open(mode, '/fr'))
    const craft = page.locator('#services a[href$="/services/site-vitrine#signature"]')
    log((await craft.count()) === 1, `[${mode}] the identity craft leads to the Signature option`, String(await craft.count()))
    await craft.first().scrollIntoViewIfNeeded()
    await page.waitForTimeout(900)
    await Promise.all([page.waitForURL(/\/fr\/services\/site-vitrine#signature/), craft.first().click()])
    await page.waitForTimeout(2600)
    const landed = await page.evaluate(() => {
      const box = document.getElementById('signature')?.getBoundingClientRect()
      return box ? { top: Math.round(box.top), vh: innerHeight } : null
    })
    await shot(page, `offers-signature-landing-${mode}`)
    log(!!landed && landed.top > -80 && landed.top < landed.vh * 0.6, `[${mode}] the page opens on the Signature block`, JSON.stringify(landed))
    log(errors.length === 0, `[${mode}] console clean home→Signature`, errors.join(' | '))
    await ctx.close()

    // On the contact page: a band prefills IN PLACE and brings the form into view
    ;({ ctx, page, errors } = await open(mode, '/fr/contact'))
    await page.locator('#message').fill('')
    const b2 = page.locator('a[data-sujet="site-vitrine"]').first()
    await b2.scrollIntoViewIfNeeded()
    await page.waitForTimeout(900)
    await shot(page, `offers-contact-${mode}`)
    await b2.click()
    await page.waitForTimeout(2200)
    const m2 = await page.locator('#message').inputValue()
    const inView = await page.evaluate(() => {
      const r = document.getElementById('devis').getBoundingClientRect()
      return r.top > -40 && r.top < innerHeight * 0.6
    })
    log(/Sujet : Site vitrine sur-mesure/.test(m2), `[${mode}] contact band prefills in place`, JSON.stringify(m2))
    log(inView, `[${mode}] form scrolled into view after band click`)
    log(page.url().includes('sujet=site-vitrine'), `[${mode}] URL carries the subject`)
    // Switch subject: previous subject line swapped, typed text kept
    await page.locator('#message').fill(m2 + 'Bonjour, voici mon projet.')
    const b3 = page.locator('a[data-sujet="seo-geo"]').first()
    await b3.scrollIntoViewIfNeeded()
    await page.waitForTimeout(700)
    await b3.click()
    await page.waitForTimeout(1800)
    const m3 = await page.locator('#message').inputValue()
    log(/^Sujet : SEO & GEO\n\nBonjour, voici mon projet\.$/.test(m3), `[${mode}] subject swap keeps typed text`, JSON.stringify(m3))
    await shot(page, `offers-contact-after-${mode}`)
    log((await overflow(page)) <= 0, `[${mode}] no horizontal overflow /fr/contact`)
    log(errors.length === 0, `[${mode}] console clean contact`, errors.join(' | '))
    await ctx.close()
  }
}

// ── SUITE: pages (screenshots + overflow + console) ─────────────────────────
async function pages() {
  const list = [
    ['/fr/services/site-vitrine', 'svc-vitrine'],
    ['/fr/services/seo-geo', 'svc-seo'],
    ['/fr/services', 'svc-hub'],
    ['/fr/work', 'work'],
    ['/fr/work/boxing-center-proximite', 'case-proximite'],
    ['/fr/work/boutique-de-boxe', 'case-boutique'],
    ['/fr/work/noble-art-portesien', 'case-noble-art'],
    ['/fr/work/tmbc', 'case-tmbc'],
    ['/fr/work/boxing-center-ramonville', 'case-ramonville'],
    ['/en/work/club-boxe-blagnac', 'case-blagnac-en'],
  ]
  for (const mode of ['d', 'm']) {
    for (const [url, name] of list) {
      const { ctx, page, errors } = await open(mode, url)
      await shot(page, `${name}-${mode}-top`)
      log((await overflow(page)) <= 0, `[${mode}] no horizontal overflow ${url}`, String(await overflow(page)))
      log(errors.length === 0, `[${mode}] console clean ${url}`, errors.join(' | '))
      if (name === 'case-proximite') {
        const n = await page.locator('a[href^="https://www.boxingcenter-"]').count()
        log(n >= 8, `[${mode}] proximity case lists the 8 sites`, String(n))
        await page.locator('a[href^="https://www.boxingcenter-muret"]').first().scrollIntoViewIfNeeded()
        await page.waitForTimeout(1200)
        await shot(page, `${name}-${mode}-sites`)
      }
      if (name === 'work') {
        // The registre: two world doors + the solos — stores and Noble Art
        // stand here on their own, never inside the Boxing Center world.
        // The event sites stand in their own band (2026-11-19), between the two.
        for (const slug of ['fight-and-furious', 'boxing-trophy', 'kermhosting', 'boutique-de-boxe', 'matos-de-boxe', 'noble-art-portesien'])
          log((await page.locator(`a[href$="/work/${slug}"]`).count()) > 0, `[${mode}] registre shows ${slug}`)
        const total = await page.evaluate(() => document.documentElement.scrollHeight)
        const vh = mode === 'd' ? 900 : 844
        for (let y = vh, i = 1; y < total && i <= 8; y += vh, i++) {
          if (mode === 'd') await wheelTo(page, y)
          else {
            await page.evaluate((to) => window.scrollTo(0, to), y)
            await page.waitForTimeout(800)
          }
          await shot(page, `${name}-${mode}-${String(i).padStart(2, '0')}`)
        }
      }
      await ctx.close()
    }
  }
}

// ── SUITE: world (the Boxing Center journey, wheel-driven) ──────────────────
async function world() {
  for (const mode of ['d', 'm']) {
    const { ctx, page, errors } = await open(mode, '/fr/work/boxing-center')
    await shot(page, `world-${mode}-00-entrance`)
    const links = await page.evaluate(() => [...document.querySelectorAll('a[href^="http"]')].map((a) => a.href))
    const must = [
      'boxing-center-portet.fr', 'clubmma.fr', 'boxe-toulouse.com', 'club-boxe-toulouse.com', 'mmatoulouse.com',
      'toulouse-minimes-boxing-club.fr', 'club-boxe-blagnac.fr', 'boxingcenter-colomiers.fr', 'boxingcenter-muret.fr',
      'boxingcenter-cugnaux.fr', 'boxingcenter-tournefeuille.fr', 'boxingcenter-labege.fr', 'boxingcenter-lunion.fr',
      'boxingcenter-castelginest.fr', 'boutique.boxingcenter.fr',
    ]
    for (const host of must) log(links.some((l) => l.includes(host)), `[${mode}] world links ${host}`)
    // Not Boxing Center websites (stores with their own brand, a distinct
    // association) or not to be listed at all — none may appear in the world.
    for (const banned of [
      'concours.boxingcenter.fr', 'materiel-de-boxe.fr', 'creneau-coach', 'boutique-de-boxe.com', 'matos-de-boxe.fr',
      'noble-art-portesien.com', 'etas-unis.vercel.app', 'bc-minimes.vercel.app', 'box-plus.vercel.app',
    ])
      log(!links.some((l) => l.includes(banned)), `[${mode}] world does NOT link ${banned}`)

    const total = await page.evaluate(() => document.documentElement.scrollHeight)
    const vh = mode === 'd' ? 900 : 844
    let i = 1
    if (mode === 'd') {
      for (let y = vh; y < total; y += Math.round(vh * 1.15)) {
        await wheelTo(page, y)
        await shot(page, `world-d-${String(i++).padStart(2, '0')}`)
        if (i > 34) break
      }
    } else {
      // Touch: native scroll (Lenis leaves touch alone) — scrollTo drives ScrollTrigger fine.
      for (let y = vh; y < total; y += Math.round(vh * 1.2)) {
        await page.evaluate((to) => window.scrollTo(0, to), y)
        await page.waitForTimeout(900)
        await shot(page, `world-m-${String(i++).padStart(2, '0')}`)
        if (i > 34) break
      }
    }
    const invisible = await page.evaluate(() =>
      [...document.querySelectorAll('[data-bc-reveal],[data-bc-band-copy]')].filter((el) => {
        const r = el.getBoundingClientRect()
        return r.bottom < 0 && getComputedStyle(el).opacity === '0'
      }).length,
    )
    log(invisible === 0, `[${mode}] no block left invisible after passing it`, String(invisible))
    log((await overflow(page)) <= 0, `[${mode}] no horizontal overflow on the world`, String(await overflow(page)))
    log(errors.length === 0, `[${mode}] console clean on the world`, errors.join(' | '))
    await ctx.close()
  }
}

// ── SUITE: home (rail + chapters + frame pacing) ─────────────────────────────
async function home() {
  for (const mode of ['d', 'm']) {
    const { ctx, page, errors } = await open(mode, '/fr')
    await shot(page, `home-${mode}-00`)
    for (const slug of ['boxing-center-portet', 'boxing-center-etats-unis', 'boxing-center-ramonville', 'boutique-de-boxe'])
      log((await page.locator(`a[href$="/work/${slug}"]`).count()) > 0, `[${mode}] home rail carries ${slug}`)
    const hero = await page.evaluate(() => document.querySelector('main')?.innerText ?? '')
    log(/maintenance optionnelle/i.test(hero), `[${mode}] home states the optional maintenance offer`)
    if (mode === 'd') {
      // Frame pacing while wheeling the whole page.
      await page.evaluate(() => {
        window.__frames = []
        window.__janks = []
        let last = performance.now()
        const tick = (t) => {
          window.__frames.push(t - last)
          if (t - last > 50) window.__janks.push([Math.round(window.scrollY), Math.round(t - last), document.documentElement.dataset.theme])
          last = t
          window.__raf = requestAnimationFrame(tick)
        }
        window.__raf = requestAnimationFrame(tick)
      })
      const total = await page.evaluate(() => document.documentElement.scrollHeight)
      let i = 1
      for (let y = 900; y < total; y += 1000) {
        await wheelTo(page, y, 400)
        if (i <= 16) await shot(page, `home-d-${String(i++).padStart(2, '0')}`)
      }
      const stats = await page.evaluate(() => {
        cancelAnimationFrame(window.__raf)
        const f = window.__frames.slice(5).sort((a, b) => a - b)
        const q = (p) => f[Math.min(f.length - 1, Math.floor(f.length * p))]
        return { n: f.length, p50: q(0.5), p95: q(0.95), p99: q(0.99), max: f[f.length - 1], over50: f.filter((x) => x > 50).length }
      })
      console.log('FRAMES', JSON.stringify(stats))
      console.log('JANKS [scrollY, ms, theme]', JSON.stringify(await page.evaluate(() => window.__janks)))
      log(stats.p95 < 34, '[d] home scroll p95 frame under 34ms', JSON.stringify(stats))
      const theme = await page.evaluate(() => document.documentElement.dataset.theme)
      log(theme === 'heraldic', '[d] page ends on the heraldic chapter (CTA)', String(theme))
    } else {
      const total = await page.evaluate(() => document.documentElement.scrollHeight)
      let i = 1
      for (let y = 844; y < total; y += 1000) {
        await page.evaluate((to) => window.scrollTo(0, to), y)
        await page.waitForTimeout(800)
        if (i <= 14) await shot(page, `home-m-${String(i++).padStart(2, '0')}`)
      }
    }
    log((await overflow(page)) <= 0, `[${mode}] no horizontal overflow on home`, String(await overflow(page)))
    log(errors.length === 0, `[${mode}] console clean on home`, errors.join(' | '))
    await ctx.close()
  }
}

// ── SUITE: slow (throttled first visit — the curtain must never hold the page) ─
async function slow() {
  for (const [label, down, lat] of [['slow-3g', 50e3, 400], ['fast-3g', 180e3, 150], ['4g', 1.2e6, 60]]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
    // A modest phone: the heavy-GL gate must refuse it (no three.js on this path).
    await ctx.addInitScript(() => {
      Object.defineProperty(navigator, 'deviceMemory', { get: () => 2 })
      Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 4 })
    })
    const page = await ctx.newPage()
    const cdp = await ctx.newCDPSession(page)
    await cdp.send('Network.enable')
    await cdp.send('Network.emulateNetworkConditions', { offline: false, downloadThroughput: down, uploadThroughput: down / 3, latency: lat })
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
    const t0 = Date.now()
    page.goto(ORIGIN + '/fr', { waitUntil: 'commit', timeout: 120000 }).catch(() => {})
    const marks = {}
    for (let s = 0; s < 60; s++) {
      await page.waitForTimeout(500)
      const st = await page
        .evaluate(() => {
          const p = document.querySelector('[data-preloader]')
          if (!p) return { html: false }
          const cs = getComputedStyle(p)
          return {
            html: true,
            h1: !!document.querySelector('h1'),
            curtainGone: cs.display === 'none' || cs.visibility === 'hidden' || p.getBoundingClientRect().bottom <= 0,
            live: p.hasAttribute('data-live'),
            hydrated: !!window.__eamIntroDone,
          }
        })
        .catch(() => ({ html: false }))
      const t = Date.now() - t0
      if (st.html && !marks.html) marks.html = t
      if (st.live && !marks.jsLive) marks.jsLive = t
      if (st.curtainGone && !marks.curtainGone) {
        marks.curtainGone = t
        await page.screenshot({ path: path.join(OUT, `slow-${label}-revealed.jpg`), quality: 70, type: 'jpeg' })
      }
      if (st.hydrated && !marks.introDone) marks.introDone = t
      if (!marks.s3 && t > 3000 && st.html) {
        marks.s3 = t
        await page.screenshot({ path: path.join(OUT, `slow-${label}-at3s.jpg`), quality: 70, type: 'jpeg' })
      }
      if (marks.curtainGone && marks.introDone) break
    }
    console.log('SLOW', label, JSON.stringify(marks))
    const budget = label === 'slow-3g' ? 10000 : 7000
    log(!!marks.curtainGone && marks.curtainGone < budget, `[${label}] content visible within ${budget / 1000}s`, JSON.stringify(marks))
    await ctx.close()
  }
}

// ── SUITE: marks (the armorial of client marks on the home page) ────────────
async function marks() {
  const state = (page) =>
    page.evaluate(() => {
      const els = [...document.querySelectorAll('.eam-mark')]
      const shown = els.filter((m) => m.offsetParent)
      const lit = shown.map((m) => Number(getComputedStyle(m).getPropertyValue('--lit')))
      const rows = [...new Set(shown.map((m) => Math.round(m.parentElement.getBoundingClientRect().top)))]
      return {
        marks: shown.length,
        rows: rows.length,
        lit: lit.filter((v) => v > 0.6).length,
        maxLit: Math.max(...lit),
        legend: [...document.querySelectorAll('.eam-marks-legend > span')].map((s) => s.textContent),
        gold: getComputedStyle(document.querySelector('.eam-marks-field')).getPropertyValue('--c-gold').trim(),
        oldSkins: document.querySelectorAll('.eam-cards, .eam-marks-switch, [data-plaques]').length,
      }
    })
  // Bring the roll to the middle of the screen with real wheel events (desktop)
  // or native scroll (phone).
  const centre = async (page, mode, at = 0.5) => {
    const vh = page.viewportSize().height
    for (let i = 0; i < 90; i++) {
      const b = await page.locator('.eam-marks-viewport').boundingBox()
      if (!b) break
      const off = b.y + b.height / 2 - vh * at
      if (Math.abs(off) < 30) break
      if (mode === 'd') await page.mouse.wheel(0, Math.max(-420, Math.min(420, off)))
      else await page.evaluate((dy) => window.scrollBy(0, dy), off)
      await page.waitForTimeout(mode === 'd' ? 120 : 500)
    }
    await page.waitForTimeout(1500)
  }

  for (const mode of ['d', 'm']) {
    const { ctx, page, errors } = await open(mode, '/fr')
    await centre(page, mode)
    const rest = await state(page)
    await shot(page, `marks-${mode}-1`)
    log(rest.marks === 20, `[${mode}] the roll shows its twenty marks`, String(rest.marks))
    log(rest.rows === (mode === 'd' ? 2 : 5), `[${mode}] the roll stands in full rows`, `${rest.rows} rows`)
    log(rest.oldSkins === 0, `[${mode}] no plaque, no switcher left`, String(rest.oldSkins))
    log(rest.gold === '#c9a96e', `[${mode}] the roll keeps its gold`, rest.gold)
    if (mode === 'm') {
      // The light reads the roll with the scroll: some marks are lit, one is named.
      log(rest.lit > 0 && rest.legend[1] !== '', '[m] the scroll light polishes and names a mark', JSON.stringify(rest))
      await page.evaluate(() => window.scrollBy(0, 170))
      await page.waitForTimeout(1400)
      const later = await state(page)
      await shot(page, 'marks-m-2')
      log(later.legend[0] !== rest.legend[0], '[m] the light moves on as the page scrolls', `${rest.legend[0]} → ${later.legend[0]}`)
    } else {
      // The pointer is the light.
      const mark = page.locator('.eam-mark').nth(13)
      const name = await mark.getAttribute('aria-label')
      const b = await mark.boundingBox()
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 10 })
      await page.waitForTimeout(1500)
      const under = await state(page)
      await shot(page, 'marks-d-pointer')
      log(under.legend[0] === name && under.maxLit > 0.9, '[d] the pointer polishes and names the mark under it', JSON.stringify(under.legend))
      await page.mouse.move(5, 5)
      // The keyboard is a light too: the focused mark is polished and named.
      await page.locator('.eam-mark').nth(3).focus()
      await page.keyboard.press('Tab')
      await page.waitForTimeout(1400)
      const focusedName = await page.evaluate(() => document.activeElement?.getAttribute('aria-label'))
      const onFocus = await state(page)
      await shot(page, 'marks-d-keyboard')
      log(!!focusedName && onFocus.legend[0] === focusedName, '[d] the keyboard focus names its mark', `${focusedName} / ${onFocus.legend[0]}`)
      const outline = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle)
      log(outline !== 'none', '[d] the focused mark shows a focus ring', outline)
    }
    log((await overflow(page)) <= 0, `[${mode}] no horizontal overflow at the roll`, String(await overflow(page)))
    log(errors.length === 0, `[${mode}] console clean at the roll`, errors.join(' | '))
    await ctx.close()
  }

  // Reduced motion: nothing travels, the marks rest; hover still names.
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'fr-FR', reducedMotion: 'reduce' })
  await ctx.addInitScript(() => sessionStorage.setItem('eam:intro-shown', '1'))
  const page = await ctx.newPage()
  await page.goto(ORIGIN + '/fr', { waitUntil: 'networkidle', timeout: 60000 })
  await page.waitForTimeout(1200)
  await centre(page, 'd')
  const calm = await state(page)
  log(calm.lit === 0 && calm.legend[1] === '', '[reduced motion] the roll is at rest', JSON.stringify(calm))
  const b = await page.locator('.eam-mark').nth(6).boundingBox()
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 4 })
  await page.waitForTimeout(900)
  const hovered = await state(page)
  await shot(page, 'marks-reduced-hover')
  log(hovered.legend[1] !== '' && hovered.lit === 1, '[reduced motion] hover polishes and names one mark', JSON.stringify(hovered.legend))
  await ctx.close()
}

// ── SUITE: traversee (the pinned Microdidact journey and its two paces) ─────
async function traversee() {
  const VH = 900
  const facts = (page) =>
    page.evaluate(() => {
      const spacer = document.querySelector('.pin-spacer')
      const pin = document.querySelector('[data-tr-pin]')
      return {
        pinned: !!pin,
        journey: spacer && pin ? Math.round(spacer.getBoundingClientRect().height - pin.getBoundingClientRect().height) : 0,
        doc: document.documentElement.scrollHeight,
        rooms: document.querySelectorAll('[data-tr-room]').length,
        switcher: document.querySelectorAll('[data-tr-pin] button[aria-pressed]').length,
        pressed: document.querySelector('[data-tr-pin] button[aria-pressed="true"]')?.textContent ?? null,
        index: document.querySelectorAll('[data-tr-pin] nav a[href^="#salle-"]').length,
        current: document.querySelector('[data-tr-pin] nav a[aria-current="true"]')?.textContent ?? null,
        hash: location.hash,
        search: location.search,
        y: Math.round(scrollY),
      }
    })
  const pinStart = (page) =>
    page.evaluate(() => Math.round(document.querySelector('.pin-spacer').getBoundingClientRect().top + scrollY))
  // Real wheel events up to the line, then an exact landing (Lenis glides).
  const goto = async (page, y) => {
    await wheelTo(page, y, 600)
    await page.evaluate((to) => window.__eamLenis?.scrollTo(to, { immediate: true, force: true }), y)
    await page.waitForTimeout(1500)
  }

  // 1 — the public journey is untouched: long, no switch, no index.
  let { ctx, page, errors } = await open('d', '/fr/work/microdidact')
  const pub = await facts(page)
  const perPub = pub.journey / Math.max(1, pub.rooms) / VH
  console.log('TRAVERSEE public', JSON.stringify(pub), `→ ${perPub.toFixed(1)} screens a project`)
  log(pub.pinned && pub.rooms === 16, '[public] the pinned journey holds its sixteen rooms', JSON.stringify(pub))
  log(pub.switcher === 0 && pub.index === 0, '[public] no switch, no index: the journey is as shipped')
  log(errors.length === 0, '[public] console clean', errors.join(' | '))
  await ctx.close()

  // 2 — the try-out, short pace.
  ;({ ctx, page, errors } = await open('d', '/fr/work/microdidact?traversee=courte'))
  const short = await facts(page)
  const perShort = short.journey / Math.max(1, short.rooms) / VH
  console.log('TRAVERSEE courte', JSON.stringify(short), `→ ${perShort.toFixed(1)} screens a project`)
  log(short.switcher === 2 && short.pressed === 'Courte', '[courte] the switch shows, on Courte', JSON.stringify(short.pressed))
  log(short.index === 16, '[courte] the index lists the sixteen rooms', String(short.index))
  log(perShort > 2.2 && perShort < 3.6, '[courte] about three screens a project', perShort.toFixed(2))
  log(perShort < perPub * 0.5, '[courte] less than half the public journey', `${perShort.toFixed(1)} vs ${perPub.toFixed(1)}`)

  // Walk the first project: the rail, the room opening, the interior, the rest.
  const start = await pinStart(page)
  const per = short.journey / short.rooms
  let n = 0
  for (const at of [0.02, 0.2, 0.38, 0.62, 0.8, 0.97]) {
    await goto(page, Math.round(start + per * at))
    await shot(page, `traversee-courte-${String(++n).padStart(2, '0')}`)
  }
  // The interior of a room must hold in the screen: nothing of its text under the fold.
  await goto(page, Math.round(start + per * 0.8))
  const interior = await page.evaluate(() => {
    const room = [...document.querySelectorAll('[data-tr-room]')].find((r) => getComputedStyle(r).visibility === 'visible')
    if (!room) return null
    const texts = [...room.querySelectorAll('h4, p, a')].filter((el) => el.closest('[data-room-col]'))
    const boxes = texts.map((el) => el.getBoundingClientRect()).filter((b) => b.height > 0)
    return { lowest: Math.round(Math.max(...boxes.map((b) => b.bottom))), vh: innerHeight }
  })
  log(!!interior, '[courte] a room is open at four fifths of its span', JSON.stringify(interior))

  // The index jumps: room 9, then the arrow key to room 10.
  await page.locator('[data-tr-pin] nav a').nth(8).click()
  await page.waitForTimeout(1600)
  const at9 = await facts(page)
  await shot(page, 'traversee-courte-jump-09')
  log(at9.current === '09', '[courte] the index lands on room 09', JSON.stringify({ current: at9.current, hash: at9.hash }))
  const room9 = await page.evaluate(() => {
    const open = [...document.querySelectorAll('[data-tr-room]')].filter((r) => getComputedStyle(r).visibility === 'visible')
    return open.map((r) => r.getAttribute('aria-label'))
  })
  log(room9.length === 1, '[courte] exactly one room is open after the jump', JSON.stringify(room9))
  // The pointer gone, no entry keeps its label up (a click must not leave one behind).
  await page.mouse.move(700, 300)
  await page.waitForTimeout(500)
  const stuck = await page.evaluate(() =>
    [...document.querySelectorAll('[data-tr-pin] nav li > span')].filter((el) => Number(getComputedStyle(el).opacity) > 0.05).map((el) => el.textContent),
  )
  log(stuck.length === 0, '[courte] no index label stays up after a click', JSON.stringify(stuck))
  await page.keyboard.press('ArrowRight')
  await page.waitForTimeout(1800)
  const at10 = await facts(page)
  log(at10.current === '10', '[courte] the arrow key walks on to room 10', String(at10.current))
  // The end of panel 10's approach (an odd panel: its name is set on the
  // right, where the instruments are): the name must stay clear of their row.
  await goto(page, at10.y - Math.round(VH * 0.45) - 90)
  await shot(page, 'traversee-courte-approach')
  const approach = await page.evaluate(() => {
    const names = [...document.querySelectorAll('[data-tr-panel] [data-tr-name]')].map((n) => n.getBoundingClientRect()).filter((b) => b.right > 0 && b.left < innerWidth)
    const row = document.querySelector('[data-tr-count]').parentElement.getBoundingClientRect()
    return { names: names.length, lowestName: Math.round(Math.max(...names.map((b) => b.bottom))), rowTop: Math.round(row.top) }
  })
  log(approach.names > 0 && approach.lowestName <= approach.rowTop, '[courte] a panel name never runs under the instruments', JSON.stringify(approach))
  // Room 10 at rest: its interior holds in the screen, nothing under the fold,
  // nothing under the index or the instruments.
  await goto(page, at10.y + Math.round(VH / 0.9) + 120)
  await shot(page, 'traversee-courte-interior-at-rest')
  const rest = await page.evaluate(() => {
    const room = [...document.querySelectorAll('[data-tr-room]')].find((r) => getComputedStyle(r).visibility === 'visible')
    if (!room) return null
    const box = (el) => el.getBoundingClientRect()
    const texts = [...room.querySelectorAll('[data-room-col] h4, [data-room-col] p, [data-room-col] a')].map(box).filter((b) => b.height > 0 && b.bottom > 0)
    const spine = box(document.querySelector('[data-tr-pin] nav'))
    const count = box(document.querySelector('[data-tr-count]'))
    const hit = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top
    return {
      lowest: Math.round(Math.max(...texts.map((b) => b.bottom))),
      vh: innerHeight,
      underSpine: texts.filter((b) => hit(b, spine)).length,
      underCount: texts.filter((b) => hit(b, count)).length,
    }
  })
  log(!!rest && rest.lowest <= rest.vh, '[courte] the interior of a room holds in one screen', JSON.stringify(rest))
  log(!!rest && rest.underSpine === 0 && rest.underCount === 0, '[courte] no text of the room sits under the index or the counter', JSON.stringify(rest))
  // Hovering an entry of the index names its room.
  await page.locator('[data-tr-pin] nav a').nth(2).hover()
  await page.waitForTimeout(500)
  const tip = await page.evaluate(() => {
    const el = document.querySelectorAll('[data-tr-pin] nav li')[2]?.querySelector('span')
    return el ? { text: el.textContent, opacity: getComputedStyle(el).opacity } : null
  })
  await shot(page, 'traversee-courte-index-hover')
  log(!!tip && tip.opacity === '1' && tip.text === 'Mon Boum', '[courte] an index entry names its room under the pointer', JSON.stringify(tip))
  await page.mouse.move(700, 300)

  // 3 — switch to Longue mid-walk: same room, the long journey back.
  await page.locator('[data-tr-pin] button[aria-pressed="false"]').click()
  await page.waitForTimeout(2600)
  const long = await facts(page)
  const perLong = long.journey / Math.max(1, long.rooms) / VH
  console.log('TRAVERSEE longue (switched)', JSON.stringify(long), `→ ${perLong.toFixed(1)} screens a project`)
  await shot(page, 'traversee-longue-after-switch')
  log(long.pressed === 'Longue' && long.index === 0, '[switch] Longue: the index leaves, the switch stays', JSON.stringify({ pressed: long.pressed, index: long.index }))
  log(Math.abs(long.journey - pub.journey) < 4, '[switch] Longue is exactly the public journey', `${long.journey} vs ${pub.journey}`)
  log(/traversee=longue/.test(long.search), '[switch] the address carries the pace', long.search)
  const stayed = await page.evaluate(() => document.querySelector('[data-tr-count]')?.textContent ?? '')
  log(/^10/.test(stayed.trim()) && /la-brigade-mobile$/.test(long.hash), '[switch] the walker stays in the room they were in', `${stayed.trim()} ${long.hash}`)
  // And back.
  await page.locator('[data-tr-pin] button[aria-pressed="false"]').click()
  await page.waitForTimeout(2600)
  const back = await facts(page)
  log(back.pressed === 'Courte' && back.index === 16 && back.current === '10', '[switch] back to Courte, still room 10', JSON.stringify({ pressed: back.pressed, current: back.current }))
  await shot(page, 'traversee-courte-after-switch')

  // The page after the journey still stands where it should: walk out of the pin.
  const end = (await pinStart(page)) + back.journey
  await goto(page, end + 500)
  await shot(page, 'traversee-courte-after-the-pin')
  log((await overflow(page)) <= 0, '[courte] no horizontal overflow', String(await overflow(page)))
  log(errors.length === 0, '[courte] console clean', errors.join(' | '))
  await ctx.close()

  // 4 — a lower laptop screen: the interior must still be readable whole.
  ctx = await browser.newContext({ viewport: { width: 1366, height: 700 }, deviceScaleFactor: 1, locale: 'fr-FR' })
  await ctx.addInitScript(() => sessionStorage.setItem('eam:intro-shown', '1'))
  page = await ctx.newPage()
  errors = []
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + String(e).slice(0, 200)))
  await page.goto(ORIGIN + '/fr/work/microdidact?traversee=courte', { waitUntil: 'networkidle', timeout: 60000 })
  await page.waitForTimeout(1500)
  const low = await facts(page)
  // Room 5, mid-way through then at rest (through = one screen at 0.9 px per px).
  await page.locator('[data-tr-pin] nav a').nth(4).click()
  await page.waitForTimeout(1600)
  const lowY = await page.evaluate(() => Math.round(scrollY))
  for (const [k, more] of [[1, 380], [2, Math.round(700 / 0.9) + 110]]) {
    await goto(page, lowY + more)
    await shot(page, `traversee-courte-1366x700-${k}`)
  }
  const lowRest = await page.evaluate(() => {
    const room = [...document.querySelectorAll('[data-tr-room]')].find((r) => getComputedStyle(r).visibility === 'visible')
    const texts = room ? [...room.querySelectorAll('[data-room-col] h4, [data-room-col] p, [data-room-col] a')].map((el) => el.getBoundingClientRect()).filter((b) => b.height > 0 && b.bottom > 0) : []
    return texts.length ? { lowest: Math.round(Math.max(...texts.map((b) => b.bottom))), vh: innerHeight } : null
  })
  log(!!lowRest && lowRest.lowest <= lowRest.vh, '[1366×700] the interior still holds in the screen', JSON.stringify(lowRest))
  console.log('TRAVERSEE courte 1366x700', JSON.stringify(low), `→ ${(low.journey / low.rooms / 700).toFixed(1)} screens a project`)
  log(errors.length === 0, '[1366×700] no page error', errors.join(' | '))
  await ctx.close()

  // 5 — a phone is not concerned: the vertical journey ignores the address.
  ;({ ctx, page, errors } = await open('m', '/fr/work/microdidact?traversee=courte'))
  const phone = await facts(page)
  log(!phone.pinned && phone.switcher === 0, '[phone] the vertical journey has no pin and no switch', JSON.stringify({ pinned: phone.pinned, switcher: phone.switcher }))
  log(errors.length === 0, '[phone] console clean', errors.join(' | '))
  await ctx.close()
}

// ── walk:<path> — any page, screen by screen, both viewports ────────────────
async function walk(url) {
  const name = 'walk' + url.replace(/[^a-z0-9]+/gi, '-').replace(/-$/, '')
  for (const mode of ['d', 'm']) {
    const { ctx, page, errors } = await open(mode, url)
    const vh = mode === 'd' ? 900 : 844
    let worst = await overflow(page)
    await shot(page, `${name}-${mode}-00`)
    for (let i = 1; i <= 24; i++) {
      const total = await page.evaluate(() => document.documentElement.scrollHeight)
      const y = Math.min(i * Math.round(vh * 0.9), total - vh)
      if (y <= 0) break
      if (mode === 'd') {
        await wheelTo(page, y)
        // Lenis glides past a wheel nudge: without landing on the exact line,
        // whole screens of the page are never captured.
        await page.evaluate((to) => window.__eamLenis?.scrollTo(to, { immediate: true, force: true }), y)
        await page.waitForTimeout(800)
      } else {
        // Touch: native scroll (Lenis leaves touch alone).
        await page.evaluate((to) => window.scrollTo(0, to), y)
        await page.waitForTimeout(900)
      }
      worst = Math.max(worst, await overflow(page))
      await shot(page, `${name}-${mode}-${String(i).padStart(2, '0')}`)
      if (y >= total - vh) break
    }
    // A block still at opacity 0 once it has left the screen was never revealed.
    const unseen = await page.evaluate(() =>
      [...document.querySelectorAll('[data-reveal]')].filter((el) => {
        const r = el.getBoundingClientRect()
        return r.bottom < 0 && r.height > 0 && getComputedStyle(el).opacity === '0'
      }).length,
    )
    log(unseen === 0, `[${mode}] nothing left invisible on ${url}`, String(unseen))
    log(worst <= 0, `[${mode}] no horizontal overflow at any step of ${url}`, String(worst))
    log(errors.length === 0, `[${mode}] console clean ${url}`, errors.join(' | '))
    await ctx.close()
  }
}

const all = { prices, offers, marks, traversee, pages, world, home, slow }
for (const s of SUITES.length ? SUITES : Object.keys(all)) {
  console.log(`\n===== ${s} =====`)
  try {
    if (s.startsWith('walk:')) await walk(s.slice(5))
    else if (all[s]) await all[s]()
    else log(false, `unknown suite ${s}`, `known: ${Object.keys(all).join(' ')} walk:<path>`)
  } catch (e) {
    log(false, `suite ${s} crashed`, String(e).slice(0, 300))
  }
}
await browser.close()
const fails = results.filter((r) => !r.ok)
console.log(`\n${results.length - fails.length}/${results.length} passed`)
for (const f of fails) console.log('  FAIL', f.name, '—', f.detail)
process.exitCode = fails.length ? 1 : 0
