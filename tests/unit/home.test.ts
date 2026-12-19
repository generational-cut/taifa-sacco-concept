import { describe, expect, it } from 'vitest'
import { products } from '../../src/data/products'
import { audiences, seasons } from '../../src/lib/home'

describe('Home suggestions only name real products', () => {
  for (const { key, products: refs } of [...seasons, ...audiences]) {
    it(key, () => {
      for (const ref of refs) expect(products[ref.group]).toContain(ref.name)
    })
  }
})
