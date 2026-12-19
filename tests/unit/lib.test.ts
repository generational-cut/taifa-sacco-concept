import { describe, expect, it } from 'vitest'
import { news } from '../../src/data/news'
import { reducingBalance } from '../../src/lib/loan'
import { formatNewsDate, sortNews } from '../../src/lib/news'

describe('reducingBalance', () => {
  it('matches the standard amortisation formula', () => {
    const { monthly, total, interest } = reducingBalance(100_000, 12, 1)
    expect(monthly).toBeCloseTo(8884.88, 2)
    expect(total).toBeCloseTo(monthly * 12, 6)
    expect(interest).toBeCloseTo(total - 100_000, 6)
  })
  it('handles a zero rate', () => {
    expect(reducingBalance(1200, 12, 0).monthly).toBe(100)
  })
})

describe('news', () => {
  it('sorts newest first with undated items last', () => {
    const sorted = sortNews(news)
    expect(sorted.at(-1)?.date).toBe('')
    const dated = sorted.filter((n) => n.date).map((n) => n.date)
    expect(dated).toEqual([...dated].sort().reverse())
  })
  it('formats partial dates', () => {
    expect(formatNewsDate('2026-07-18')).toBe('18 Jul 2026')
    expect(formatNewsDate('2022-02')).toBe('Feb 2022')
    expect(formatNewsDate('2024')).toBe('2024')
    expect(formatNewsDate('')).toBeNull()
  })
})
