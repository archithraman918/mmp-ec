import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const base = pathToFileURL(resolve(process.argv[2] ?? 'standalone/index.html')).href
const routes = ['', '#/story/characters', '#/lab', '#/theories', '#/concepts', '#/assessment', '#/guide']

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const problems = []
page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`))
page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`))
page.on('requestfailed', (r) => problems.push(`request failed: ${r.url()}`))

for (const r of routes) {
  await page.goto(base + r, { waitUntil: 'load' })
  await page.waitForTimeout(500)
  const text = await page.locator('main, #root').first().innerText()
  if (text.trim().length < 80) problems.push(`empty render at ${r || '/'}`)
}

// localStorage must survive a reload even on file://
await page.goto(base + '#/concepts', { waitUntil: 'load' })
await page.waitForTimeout(400)
const stored = await page.evaluate(() => localStorage.getItem('where-am-i:progress:v1'))
if (!stored) problems.push('progress was not persisted to localStorage')

await browser.close()
console.log(problems.length ? problems.join('\n') : 'Standalone build opens from file:// with no errors.')
if (problems.length) process.exitCode = 1
