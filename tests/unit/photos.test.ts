import { existsSync, statSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { products } from '../../src/data/products'
import { photoCredits } from '../../src/data/photo-credits'
import { photo, productPhoto } from '../../src/lib/photos'

const pub = resolve(__dirname, '../../public')

describe('self-hosted photos', () => {
  it('every credited file exists, is WebP and is under 150 KB', () => {
    for (const c of photoCredits) {
      for (const w of c.widths) {
        const file = `${pub}${c.base}-${w}.webp`
        expect(existsSync(file), file).toBe(true)
        expect(statSync(file).size, file).toBeLessThan(150_000)
      }
    }
  })

  it('every credit names an author, an allowed licence and a source', () => {
    for (const c of photoCredits) {
      expect(c.author).not.toMatch(/^(Unknown|)$/)
      expect(c.license).toMatch(/^(CC BY(-SA)? [0-9.]+|CC0|Public domain)$/i)
      expect(c.source).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
      expect(c.base).toMatch(/^\/photos\//)
    }
  })

  it('builds local src and srcSet', () => {
    const p = photo('product-holiday')
    expect(p.src).toBe('/photos/product-holiday-480.webp')
    expect(p.srcSet).toBe('/photos/product-holiday-480.webp 480w, /photos/product-holiday-800.webp 800w')
  })

  it('maps product photos only to real savings products', () => {
    const withPhoto = products.savings.filter((n) => productPhoto(n))
    expect(withPhoto).toEqual(expect.arrayContaining(['Holiday', 'Fixed Deposit']))
    for (const n of withPhoto) expect(() => photo(productPhoto(n)!.id)).not.toThrow()
    expect(productPhoto('Not a product')).toBeUndefined()
  })
})
