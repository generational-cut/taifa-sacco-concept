// Opening hours worked out in Africa/Nairobi time, whatever the visitor's own time zone.

export type DayHours = { open: number; close: number } | null // minutes after midnight; null = closed

/** "08:00-16:00" -> {open: 480, close: 960}; "closed" -> null; anything else -> undefined (unknown). */
export function parseRange(text: string): DayHours | undefined {
  if (/^\s*closed\s*$/i.test(text)) return null
  const m = text.match(/^\s*(\d{1,2}):(\d{2})\s*[-–]\s*(\d{1,2}):(\d{2})\s*$/)
  if (!m) return undefined
  const [, h1, m1, h2, m2] = m.map(Number)
  return { open: h1 * 60 + m1, close: h2 * 60 + m2 }
}

/** Index 0 = Sunday ... 6 = Saturday. */
export function weekSchedule(h: { weekdays: string; saturday: string; sunday: string }): (DayHours | undefined)[] {
  const wk = parseRange(h.weekdays)
  return [parseRange(h.sunday), wk, wk, wk, wk, wk, parseRange(h.saturday)]
}

const DAY_INDEX: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

export function nairobiNow(date = new Date()): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Nairobi',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  return { day: DAY_INDEX[get('weekday')], minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

export type OpenStatus =
  | { state: 'open'; closes: number }
  | { state: 'closed'; opens?: { day: number; at: number } }
  | { state: 'unknown' }

export function openStatus(schedule: (DayHours | undefined)[], now: { day: number; minutes: number }): OpenStatus {
  const today = schedule[now.day]
  if (today === undefined) return { state: 'unknown' }
  if (today && now.minutes >= today.open && now.minutes < today.close) return { state: 'open', closes: today.close }

  // Next opening: later today, or the next day with hours.
  if (today && now.minutes < today.open) return { state: 'closed', opens: { day: now.day, at: today.open } }
  for (let i = 1; i <= 7; i++) {
    const day = (now.day + i) % 7
    const h = schedule[day]
    if (h === undefined) return { state: 'closed' }
    if (h) return { state: 'closed', opens: { day, at: h.open } }
  }
  return { state: 'closed' }
}

export const hhmm = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
