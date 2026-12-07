import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const BASE = process.env.BASE ?? 'http://localhost:5173'
const OUT = 'screenshots'
mkdirSync(OUT, { recursive: true })

const shots = [
  { name: '01-intro', path: '#/', full: true },
  { name: '02-ch1', path: '#/story/characters', full: true },
  { name: '03-ch2', path: '#/story/extraction', full: true },
  { name: '04-ch3', path: '#/story/here', full: true },
  { name: '05-ch4', path: '#/story/disconnection', full: true },
  { name: '06-ch5', path: '#/story/fortinbras', full: true },
  { name: '07-ch6', path: '#/story/hubert', full: true },
  { name: '08-ch7', path: '#/story/divergence', full: true },
  { name: '09-lab', path: '#/lab', full: true },
  { name: '10-theories', path: '#/theories', full: true },
  { name: '11-concepts', path: '#/concepts', full: true },
  { name: '12-assessment', path: '#/assessment', full: true },
  { name: '13-guide', path: '#/guide', full: true },
]

const browser = await chromium.launch()
const errors = []

for (const viewport of [
  { w: 1440, h: 900, tag: 'desktop' },
  { w: 390, h: 844, tag: 'mobile' },
]) {
  const ctx = await browser.newContext({
    viewport: { width: viewport.w, height: viewport.h },
    deviceScaleFactor: 1,
  })
  const page = await ctx.newPage()

  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`[${viewport.tag}] console: ${m.text()}`)
  })
  page.on('pageerror', (e) => errors.push(`[${viewport.tag}] pageerror: ${e.message}`))

  for (const s of shots) {
    // Mobile only needs a representative sample.
    if (viewport.tag === 'mobile' && !['01-intro', '02-ch1', '05-ch4', '09-lab', '11-concepts'].includes(s.name))
      continue
    await page.goto(`${BASE}/${s.path}`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(900)
    await page.screenshot({
      path: `${OUT}/${s.name}-${viewport.tag}.png`,
      fullPage: s.full && viewport.tag === 'desktop',
    })
  }

  // Check for horizontal overflow on mobile.
  if (viewport.tag === 'mobile') {
    for (const s of shots) {
      await page.goto(`${BASE}/${s.path}`, { waitUntil: 'networkidle' })
      await page.waitForTimeout(350)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      if (overflow > 2) errors.push(`[mobile] ${s.path} overflows horizontally by ${overflow}px`)
    }

    await page.goto(`${BASE}/#/story/characters`, { waitUntil: 'networkidle' })
    if (!(await page.locator('#chapter-picker').isVisible())) {
      errors.push('[mobile] chapter picker is not visible')
    }

    await page.goto(`${BASE}/#/lab`, { waitUntil: 'networkidle' })
    const diagramTop = await page.locator('svg[aria-label^="System diagram"]').first().evaluate(
      (element) => element.getBoundingClientRect().top,
    )
    if (diagramTop > viewport.h * 1.5) {
      errors.push(`[mobile] laboratory result starts too far down the page (${Math.round(diagramTop)}px)`)
    }

    await page.getByRole('button', { name: /Before the operation/ }).click()
    if (!(await page.getByText('One brain in one body').first().isVisible())) {
      errors.push('[mobile] intact preset does not show the brain-in-body arrangement')
    }

    await page.getByRole('button', { name: /See without moving/ }).click()
    await page.getByText('Motor output enabled').click()
    if (!(await page.getByText(/Challenge complete/).isVisible())) {
      errors.push('[mobile] first guided challenge did not report success')
    }

    await page.goto(`${BASE}/#/assessment?stage=quiz`, { waitUntil: 'networkidle' })
    if ((await page.locator('main h3').count()) !== 1) {
      errors.push('[mobile] assessment shows more than one question at a time')
    }
  }

  await ctx.close()
}

await browser.close()

if (errors.length) {
  console.log('ISSUES:')
  for (const e of errors) console.log(' -', e)
  process.exitCode = 1
} else {
  console.log('No console errors, no page errors, no mobile overflow.')
}
