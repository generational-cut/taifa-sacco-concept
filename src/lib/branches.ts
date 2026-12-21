import { branches } from '../data/branches'
import type { Branch } from '../data/types'
import { fill } from './fmt'
import { directionsUrl, type LatLng } from './geo'
import { dateLocale, formatNewsDate } from './news'
import { contacts } from './site'

export const isHeadOffice = (b: Branch) => /head office/i.test(b.name)
export const headOffice = branches.find(isHeadOffice)

/** The pin marks the town centre, not the branch door. */
export const isApprox = (b: Branch) => b.pinQuality !== 'exact'

/** The branch's own number, or the head office line while none is published ("Call head office"). */
export const branchPhone = (b: Branch) => b.phone || headOffice?.phone || contacts.phones[0]
export const callsHeadOffice = (b: Branch) => !b.phone && !isHeadOffice(b)

/** How many branches and offices the site lists: always counted from branches.ts, never typed. */
export const branchCount = branches.length

/** "NCU Building, Gakere Road", or "" when neither is known. */
export const addressLine = (b: Branch) => [b.building, b.street].filter(Boolean).join(', ')

/** The address line plus the landmark, for people: "Between KWFT and Family Bank, opposite Nasher market". */
export const placeLine = (b: Branch, translate: (s: string) => string = (s) => s) =>
  [addressLine(b), b.landmark && translate(b.landmark)].filter(Boolean).join(' · ')

/** Exact pins route to the point; town pins ask Google Maps to find the branch by name and address. */
export const branchDirections = (b: Branch & LatLng) =>
  isApprox(b) ? directionsUrl(['Taifa Sacco', addressLine(b), b.town].filter(Boolean).join(', ')) : directionsUrl(b)

/** "New building in Nyeri, opened 21 Oct 2024" from a template with {town} and {date}. */
export function headOfficePlace(template: string, lang: string): string {
  if (!headOffice) return ''
  const date = headOffice.opened ? formatNewsDate(headOffice.opened, dateLocale(lang)) : null
  return fill(template, { town: headOffice.town, date: date ?? '' }).replace(/,\s*$/, '')
}
