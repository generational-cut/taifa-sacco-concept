import { describe, expect, it } from 'vitest'
import { news } from '../../src/data/news'
import { partners } from '../../src/data/partners'
import { groupByYear } from '../../src/lib/news'
import { partnerLink } from '../../src/lib/partners'

describe('groupByYear', () => {
  it('groups newest year first and puts undated items last', () => {
    const groups = groupByYear([
      { date: '2024-03-16', title: 'a', source: 'x' },
      { date: '', title: 'b', source: 'x' },
      { date: '2026-07-18', title: 'c', source: 'x' },
      { date: '2024', title: 'd', source: 'x' },
    ])
    expect(groups.map((g) => g.year)).toEqual(['2026', '2024', ''])
    expect(groups[1].items.map((i) => i.title)).toEqual(['a', 'd'])
  })

  it('keeps every news item from src/data', () => {
    expect(groupByYear(news).flatMap((g) => g.items)).toHaveLength(news.length)
  })
})

describe('partnerLink', () => {
  it('links every partner in src/data to a page on this site', () => {
    for (const p of partners) expect(partnerLink(p.name), p.name).toBeDefined()
    expect(partnerLink('Somebody else')).toBeUndefined()
  })
})
