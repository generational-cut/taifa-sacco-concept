import { leaders } from '../data/leaders'

/** "James Giting'a" -> "JG" */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .filter((c) => /[A-Z]/.test(c))
    .slice(0, 2)
    .join('')

/** "Operations Manager (earlier Business Development Manager, 2022)" -> title + note. */
export function splitRole(role: string): { title: string; note?: string } {
  const m = role.match(/^(.*?)\s*\((.+)\)\s*$/)
  return m ? { title: m[1], note: m[2] } : { title: role }
}

/**
 * A role note means the research flagged the role (changed over time, date unknown, as reported),
 * so the card asks visitors to confirm it with Taifa.
 */
export const needsConfirming = (role: string) => Boolean(splitRole(role).note)

export const leaderWithRole = (pattern: RegExp) => leaders.find((l) => pattern.test(splitRole(l.role).title))
