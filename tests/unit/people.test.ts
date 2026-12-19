import { describe, expect, it } from 'vitest'
import { initials, needsConfirming, splitRole } from '../../src/lib/people'
import { factValues, timeline } from '../../src/lib/history'

describe('people', () => {
  it('makes initials', () => {
    expect(initials("James Giting'a")).toBe('JG')
    expect(initials('Samuel Ngugi')).toBe('SN')
  })
  it('splits a role note', () => {
    expect(splitRole('Operations Manager (earlier Business Development Manager, 2022)')).toEqual({
      title: 'Operations Manager',
      note: 'earlier Business Development Manager, 2022',
    })
    expect(splitRole('Chief Executive Officer')).toEqual({ title: 'Chief Executive Officer' })
    expect(needsConfirming('Chief Executive Officer')).toBe(false)
  })
})

describe('history', () => {
  it('starts with the founding year and keeps one entry per article', () => {
    const t = timeline()
    expect(t[0]).toMatchObject({ year: '1974', title: 'founded' })
    const sources = t.filter((m) => m.source).map((m) => m.source)
    expect(new Set(sources).size).toBe(sources.length)
    expect(t.some((m) => m.date === '2024-10-23')).toBe(true)
  })
  it('adds verified milestones in order', () => {
    const t = timeline([], [{ type: 'milestone', value: '1998 | Nyeri Farmers Sacco', source: 'x' }])
    expect(t.map((m) => m.year)).toEqual(['1974', '1998'])
  })
  it('reads mission only from verified facts', () => {
    expect(factValues('mission', [])).toEqual([])
  })
})
