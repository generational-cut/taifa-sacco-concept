import { describe, expect, it } from 'vitest'
import { branches } from '../../src/data/branches'
import { contacts } from '../../src/data/contacts'
import { haversineKm, nearest } from '../../src/lib/geo'
import { nairobiNow, openStatus, parseRange, weekSchedule } from '../../src/lib/hours'

const schedule = weekSchedule(contacts.hours as { weekdays: string; saturday: string; sunday: string })

describe('hours', () => {
  it('parses ranges and closed days', () => {
    expect(parseRange('08:00-16:00')).toEqual({ open: 480, close: 960 })
    expect(parseRange('closed')).toBeNull()
    expect(parseRange('by appointment')).toBeUndefined()
  })

  it('uses Nairobi time (UTC+3) whatever the visitor zone', () => {
    // Monday 05:30 UTC is 08:30 in Nairobi.
    expect(nairobiNow(new Date('2026-12-21T05:30:00Z'))).toEqual({ day: 1, minutes: 510 })
  })

  it('is open on a weekday morning', () => {
    expect(openStatus(schedule, { day: 1, minutes: 9 * 60 })).toEqual({ state: 'open', closes: 960 })
  })

  it('on Saturday afternoon says it opens Monday', () => {
    expect(openStatus(schedule, { day: 6, minutes: 13 * 60 })).toEqual({ state: 'closed', opens: { day: 1, at: 480 } })
  })

  it('before opening says it opens later today', () => {
    expect(openStatus(schedule, { day: 6, minutes: 7 * 60 })).toEqual({ state: 'closed', opens: { day: 6, at: 510 } })
  })

  it('closes at the closing minute', () => {
    expect(openStatus(schedule, { day: 3, minutes: 960 }).state).toBe('closed')
  })
})

describe('geo', () => {
  it('measures Nyeri to Nairobi at roughly 100 km in a straight line', () => {
    const km = haversineKm({ lat: -0.4209, lng: 36.9476 }, { lat: -1.2833, lng: 36.8233 })
    expect(km).toBeGreaterThan(90)
    expect(km).toBeLessThan(105)
  })

  it('finds the nearest branch', () => {
    const pinned = branches.filter((b) => b.lat !== null && b.lng !== null) as { name: string; lat: number; lng: number }[]
    expect(nearest({ lat: -1.29, lng: 36.82 }, pinned)?.place.name).toBe('Nairobi')
    expect(nearest({ lat: -0.48, lng: 37.12 }, pinned)?.place.name).toBe('Karatina')
  })
})

describe('branch list', () => {
  it('has Nakuru as a town pin in its own county, calling the head office until it has a number', async () => {
    const { branches } = await import('../../src/data/branches')
    const { branchPhone, callsHeadOffice, headOffice, placeLine } = await import('../../src/lib/branches')
    const nakuru = branches.find((b) => b.name === 'Nakuru')!
    expect(nakuru).toMatchObject({ town: 'Nakuru', county: 'Nakuru', phone: '', pinQuality: 'town', confirmAddress: true })
    expect(callsHeadOffice(nakuru)).toBe(true)
    expect(branchPhone(nakuru)).toBe(headOffice?.phone)
    expect(placeLine(nakuru)).toBe('Between KWFT and Family Bank, opposite Nasher market')
  })
  it('counts branches from branches.ts in the stats', async () => {
    const { branches } = await import('../../src/data/branches')
    const { stat } = await import('../../src/lib/stats')
    expect(stat('Branches')?.value).toBe(String(branches.length))
    expect(stat('Service centres')).toBeUndefined()
  })
})
