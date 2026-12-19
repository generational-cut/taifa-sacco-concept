import type { NewsItem } from '../data/types'

/** Newest first; undated items ("") last. Dates are "YYYY", "YYYY-MM" or "YYYY-MM-DD", so text order works. */
export function sortNews(items: NewsItem[]): NewsItem[] {
  return [...items].sort((a, b) => {
    if (!a.date) return b.date ? 1 : 0
    if (!b.date) return -1
    return b.date.localeCompare(a.date)
  })
}

/** "2026-07-18" -> "18 Jul 2026", "2022-02" -> "Feb 2022", "2024" -> "2024", "" -> null. */
export function formatNewsDate(date: string, locale = 'en-GB'): string | null {
  const [y, m, d] = date.split('-').map(Number)
  if (!y) return null
  if (!m) return String(y)
  const at = new Date(Date.UTC(y, m - 1, d || 1))
  const opts: Intl.DateTimeFormatOptions = d
    ? { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }
    : { month: 'short', year: 'numeric', timeZone: 'UTC' }
  return at.toLocaleDateString(locale, opts)
}

export const sourceHost = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

/** Sorted news grouped by year, newest year first; undated items form a last group with year "". */
export function groupByYear(items: NewsItem[]): { year: string; items: NewsItem[] }[] {
  const groups: { year: string; items: NewsItem[] }[] = []
  for (const item of sortNews(items)) {
    const year = item.date.slice(0, 4)
    const last = groups.at(-1)
    if (last && last.year === year) last.items.push(item)
    else groups.push({ year, items: [item] })
  }
  return groups
}

/** Date locale for the site language: Kenyan English and Kiswahili both put the day first. */
export const dateLocale = (lang: string) => (lang === 'sw' ? 'sw-KE' : 'en-GB')
