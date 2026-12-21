import { describe, expect, it } from 'vitest'
import { about } from '../../src/data/about'
import { branches } from '../../src/data/branches'
import { contacts } from '../../src/data/contacts'
import { membership } from '../../src/data/membership'
import { news } from '../../src/data/news'
import { products } from '../../src/data/products'
import { stories } from '../../src/data/stories'
import { en } from '../../src/i18n/en'
import { dataName } from '../../src/i18n/names'
import { sw } from '../../src/i18n/sw'

const dataStrings = new Set<string>([
  ...Object.values(products).flat(),
  ...membership.whoCanJoin,
  ...membership.benefits,
  ...membership.documents.flatMap((d) => [d.group, ...d.items]),
  ...about.values.map((v) => v.value),
  contacts.regulator as string,
  ...news.map((n) => n.title),
  ...branches.map((b) => b.landmark).filter(Boolean),
  ...stories.map((s) => s.title),
])

describe('Kiswahili names for src/data strings', () => {
  it('only translates strings that exist in src/data (catches renames after builder_sync)', () => {
    expect(Object.keys(sw.dataNames).filter((k) => !dataStrings.has(k))).toEqual([])
  })
  it('covers every membership heading and item, and every PRECIOUS value', () => {
    const needed = [...membership.whoCanJoin, ...membership.benefits, ...membership.documents.flatMap((d) => [d.group, ...d.items]), ...about.values.map((v) => v.value)]
    expect(needed.filter((s) => !(s in sw.dataNames))).toEqual([])
  })
  it('translates every news and story headline', () => {
    expect([...news, ...stories].map((n) => n.title).filter((s) => !(s in sw.dataNames))).toEqual([])
  })
  it('leaves English as it is in src/data', () => {
    expect(dataName(en, 'Fixed Deposit')).toBe('Fixed Deposit')
    expect(dataName(sw, 'Taifa Junior')).toBe('Taifa Junior')
  })
})
