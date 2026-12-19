import { describe, expect, it } from 'vitest'
import { reducingBalance, schedule, yearly } from '../../src/lib/loan'

describe('loan schedule', () => {
  it('pays the loan off exactly and matches the reducing-balance totals', () => {
    const rows = schedule(300_000, 24, 1)
    const { monthly, interest } = reducingBalance(300_000, 24, 1)
    expect(rows).toHaveLength(24)
    expect(rows.at(-1)!.balance).toBe(0)
    expect(rows.reduce((s, r) => s + r.principal, 0)).toBeCloseTo(300_000, 6)
    expect(rows.reduce((s, r) => s + r.interest, 0)).toBeCloseTo(interest, 4)
    expect(rows[0].payment).toBeCloseTo(monthly, 6)
    expect(rows[0].interest).toBeCloseTo(3_000, 6)
  })

  it('handles a zero rate and an empty loan', () => {
    const rows = schedule(12_000, 12, 0)
    expect(rows.every((r) => r.interest === 0 && Math.abs(r.payment - 1_000) < 1e-9)).toBe(true)
    expect(schedule(0, 12, 1)).toEqual([])
  })

  it('sums by year, with a short last year', () => {
    const years = yearly(schedule(100_000, 30, 1.2))
    expect(years.map((y) => y.period)).toEqual([1, 2, 3])
    expect(years.reduce((s, y) => s + y.principal, 0)).toBeCloseTo(100_000, 6)
    expect(years.at(-1)!.balance).toBe(0)
  })
})
