import { describe, expect, it } from 'vitest'
import { contacts } from '../../src/data/contacts'

describe('src/data/contacts', () => {
  it('has a paybill', () => {
    expect(contacts.paybill).toMatch(/^\d{5,7}$/)
  })
})
