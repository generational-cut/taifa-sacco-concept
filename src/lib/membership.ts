// Optional membership data. src/data/membership.ts does not exist until it is verified and exported by
// builder_sync.py (draft: docs/data-drafts/membership.md). Until then the page shows "Confirmed at your branch".

export type Membership = {
  whoCanJoin: string[]
  benefits: string[]
  steps: string[]
  fees: { label: string; amount: string }[]
  documents: { group: string; items: string[] }[]
  source: string
  /** Every page the data came from, when there is more than one. */
  sources?: string[]
}

const found = import.meta.glob<{ membership: Membership }>('../data/membership.ts', { eager: true })

export const membership: Membership | null = Object.values(found)[0]?.membership ?? null
