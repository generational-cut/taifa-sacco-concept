// Self-hosted photos (public/photos), built by scripts/photos.py, with credits in src/data/photo-credits.ts.
// Rule 6: no photos of Taifa members or staff; place photos checked for identifiable people
// (the tea photo is cropped to the leaves).
import { photoCredits, type PhotoCredit } from '../data/photo-credits'

export type Photo = PhotoCredit & { src: string; srcSet: string }

const byId = new Map(photoCredits.map((c) => [c.id, c]))

export function photo(id: string): Photo {
  const c = byId.get(id)
  if (!c) throw new Error(`No photo "${id}" in photo-credits.ts; run scripts/photos.py`)
  return {
    ...c,
    src: `${c.base}-${c.widths[0]}.webp`,
    srcSet: c.widths.map((w) => `${c.base}-${w}.webp ${w}w`).join(', '),
  }
}

export const photos = {
  mountKenya: photo('mount-kenya'),
  nyeriFarmland: photo('nyeri-countryside'),
  teaKaratina: photo('tea-karatina'),
  produceStall: photo('produce-stall'),
  bishopGatimu: photo('bishop-gatimu-sign'),
}

// Product card photos by product name in src/data/products.ts. Products missing here show a
// drawn placeholder until a licensed photo is added (people photos wait for Pexels/Unsplash).
const productPhotoIds: Record<string, string> = {
  Holiday: 'product-holiday',
  'Fixed Deposit': 'product-fixed-deposit',
  'Institution/Company': 'product-institution',
}

export const productPhoto = (name: string): Photo | undefined => {
  const id = productPhotoIds[name]
  return id && byId.has(id) ? photo(id) : undefined
}
