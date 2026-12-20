import { expect, test, type Page } from '@playwright/test'

const routes = ['/', '/about', '/leadership', '/products', '/branches', '/membership', '/news', '/stories', '/partners', '/diaspora', '/property', '/contact', '/credits', '/no-such-page']

/**
 * WCAG AA contrast for every visible text node whose background is a flat colour (text over photos or
 * gradients is skipped: those have their own overlays). 4.5:1, or 3:1 for large text.
 */
async function contrastFailures(page: Page) {
  return page.evaluate(() => {
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
    const rgba = (css: string) => {
      ctx.clearRect(0, 0, 1, 1)
      ctx.fillStyle = '#000'
      ctx.fillStyle = css
      ctx.fillRect(0, 0, 1, 1)
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data
      return [r, g, b, a / 255]
    }
    const over = (top: number[], bottom: number[]) => [0, 1, 2].map((i) => top[i] * top[3] + bottom[i] * (1 - top[3])).concat(1)
    const lum = ([r, g, b]: number[]) => {
      const f = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
    }
    const bgOf = (el: Element): number[] | null => {
      const layers: number[][] = []
      for (let n: Element | null = el; n; n = n.parentElement) {
        const cs = getComputedStyle(n)
        if (cs.backgroundImage !== 'none') return null
        const c = rgba(cs.backgroundColor)
        if (c[3] > 0) layers.push(c)
        if (c[3] >= 1) break
        // Something painted behind (an absolutely placed image or photo) makes the background unknowable.
        if (n.querySelector(':scope > img.absolute, :scope > picture')) return null
      }
      let bg = [255, 255, 255, 1]
      for (const l of layers.reverse()) bg = over(l, bg)
      return bg
    }
    const out: string[] = []
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    const seen = new Set<Element>()
    for (let t = walker.nextNode(); t; t = walker.nextNode()) {
      const el = t.parentElement
      if (!el || seen.has(el) || !t.textContent?.trim()) continue
      seen.add(el)
      if (el.closest('.sr-only, [aria-hidden="true"], .leaflet-container, .marquee')) continue
      const r = el.getBoundingClientRect()
      if (!r.width || !r.height) continue
      const cs = getComputedStyle(el)
      if (cs.visibility === 'hidden' || Number(cs.opacity) < 0.1) continue
      const bg = bgOf(el)
      if (!bg) continue
      if (el.closest('svg title')) continue // tooltips, not painted
      const paint = el instanceof SVGElement ? cs.fill : cs.color // SVG text is painted with fill
      const fg = over(rgba(paint), bg)
      const [hi, lo] = [lum(fg), lum(bg)].sort((a, b) => b - a)
      const ratio = (hi + 0.05) / (lo + 0.05)
      const size = parseFloat(cs.fontSize)
      const large = size >= 24 || (size >= 18.66 && Number(cs.fontWeight) >= 700)
      if (ratio < (large ? 3 : 4.5)) out.push(`${ratio.toFixed(2)} "${t.textContent.trim().slice(0, 40)}" ${cs.color} on rgb(${bg.slice(0, 3).join(',')})`)
    }
    return out
  })
}

for (const route of routes) {
  test(`${route}: no sideways scroll, text contrast AA`, async ({ page }) => {
    await page.goto(route)
    await page.waitForLoadState('networkidle')
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBe(0)
    expect(await contrastFailures(page)).toEqual([])
  })
}
