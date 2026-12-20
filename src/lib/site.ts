import { contacts as raw } from '../data/contacts'

// src/data/contacts is generated as Record<string, unknown>; this gives it a shape without changing it.
type Contacts = {
  name: string
  tagline: string
  promise: string
  headOffice: string
  poBox: string
  phones: string[]
  paybill: string
  ussd: string
  hours: { weekdays: string; saturday: string; sunday: string }
  social: { facebook?: string; x?: string }
  regulator: string
}

export const contacts = raw as unknown as Contacts

/** "0724 635 463" -> "tel:+254724635463" */
export function telHref(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  return `tel:${digits.startsWith('0') ? `+254${digits.slice(1)}` : `+${digits}`}`
}

/** Taifa's motto, "Your Sacco for all seasons" -> ["Your Sacco", "for all seasons"]. */
export function splitMotto(motto: string): [string, string] {
  const i = motto.search(/\sfor\s/i)
  return i > 0 ? [motto.slice(0, i), motto.slice(i + 1)] : [motto, '']
}

/** "0733 120 698" -> "+254 733 120 698", for callers outside Kenya. */
export function intlPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  const local = digits.startsWith('0') ? digits.slice(1) : digits.replace(/^254/, '')
  return `+254 ${local.replace(/(\d{3})(\d{3})(\d+)/, '$1 $2 $3')}`
}
