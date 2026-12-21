import type { Branch } from '../../data/types'
import type { LocationError } from '../../lib/geo'

export { addressLine, branchDirections, branchPhone, callsHeadOffice, isApprox, isHeadOffice, placeLine } from '../../lib/branches'

export type PinnedBranch = Branch & { lat: number; lng: number }
export const isPinned = (b: Branch): b is PinnedBranch => b.lat !== null && b.lng !== null

export type RouteState =
  | { status: 'locating' | 'measuring' }
  | { status: 'drive'; km: number; minutes: number }
  | { status: 'straight'; km: number }
  | { status: 'error'; reason: LocationError }
