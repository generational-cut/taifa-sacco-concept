import type { Branch } from '../../data/types'
import type { LocationError } from '../../lib/geo'

export type PinnedBranch = Branch & { lat: number; lng: number }
export const isPinned = (b: Branch): b is PinnedBranch => b.lat !== null && b.lng !== null
export const isHeadOffice = (b: Branch) => /head office/i.test(b.name)

export type RouteState =
  | { status: 'locating' | 'measuring' }
  | { status: 'drive'; km: number; minutes: number }
  | { status: 'straight'; km: number }
  | { status: 'error'; reason: LocationError }
