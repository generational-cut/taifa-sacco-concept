import { news } from '../data/news'
import { stats } from '../data/stats'
import type { Fact, NewsItem } from '../data/types'
import { verifiedFacts } from '../data/facts'

// About page content, built only from src/data.
// Verified research rows (output/facts.csv in the scraper, synced into facts.ts) add to it:
//   type "milestone": value "1998 | Nyeri Farmers Sacco is born"
//   type "mission" / "vision": value is the statement
//   type "value": value "Professionalism" (one row per value, in order)

export type Milestone = { year: string; date?: string; title: string; source?: string }

export function timeline(items: NewsItem[] = news, facts: Fact[] = verifiedFacts): Milestone[] {
  const out: Milestone[] = []
  const founded = stats.find((s) => s.label === 'Founded')?.value
  if (founded) out.push({ year: founded, title: 'founded' })

  for (const f of facts.filter((f) => f.type === 'milestone')) {
    const [year, title] = f.value.split('|').map((s) => s.trim())
    if (year && title) out.push({ year, title, source: f.source })
  }

  // Dated news, one entry per source article (the most precise date wins).
  const bySource = new Map<string, NewsItem>()
  for (const n of items.filter((n) => n.date)) {
    const prev = bySource.get(n.source)
    if (!prev || n.date.length > prev.date.length) bySource.set(n.source, n)
  }
  for (const n of bySource.values()) out.push({ year: n.date.slice(0, 4), date: n.date, title: n.title, source: n.source })

  return out.sort((a, b) => (a.date ?? a.year).localeCompare(b.date ?? b.year))
}

export const factValues = (type: string, facts: Fact[] = verifiedFacts) => facts.filter((f) => f.type === type)
