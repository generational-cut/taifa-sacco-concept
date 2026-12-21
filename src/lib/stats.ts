import { stats as published } from '../data/stats'
import type { Stat } from '../data/types'
import { branchCount } from './branches'

/**
 * The stats bar figures. The number of branches is counted from src/data/branches.ts, never typed, so it replaces
 * the hand-entered "Service centres" figure (19 in builder_sync's base.json, which the branch list does not reach).
 */
export const stats: Stat[] = published.map((s) => (s.label === 'Service centres' ? { label: 'Branches', value: String(branchCount) } : s))

export const stat = (label: string) => stats.find((s) => s.label === label)
