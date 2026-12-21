import { describe, expect, it } from 'vitest'
import { iconFor, productIcons, type ProductGroup } from '../../src/components/products/catalog'
import { products } from '../../src/data/products'

describe('product icons', () => {
  const all = (Object.entries(products) as [ProductGroup, string[]][]).flatMap(([g, list]) => list.map((name) => ({ g, name })))

  it('every product in src/data has its own entry', () => {
    for (const { name } of all) expect(productIcons[name], name).toBeDefined()
  })

  it('no two products share an icon', () => {
    const seen = new Map<unknown, string>()
    for (const { g, name } of all) {
      const icon = iconFor(name, g)
      expect(seen.get(icon), `${name} shares an icon with ${seen.get(icon)}`).toBeUndefined()
      seen.set(icon, name)
    }
  })
})
