import { branchPhone } from '../../src/lib/branches'
import { describe, expect, it } from 'vitest'
import { branches } from '../../src/data/branches'
import { contacts } from '../../src/data/contacts'
import { products } from '../../src/data/products'
import { AI_ENDPOINT, answer, parseLoan } from '../../src/lib/assistant'
import { formatKsh, reducingBalance } from '../../src/lib/loan'

const monday10 = { day: 1, minutes: 600 }

describe('Ask Taifa', () => {
  it('warns about PIN, password and OTP before anything else', () => {
    for (const m of ['my PIN is 1234', 'what is my password', 'I got an OTP, loan of 50,000 for 6 months', 'nenosiri yangu']) {
      const r = answer(m, 'en', monday10)
      expect(r.warning, m).toBe(true)
      expect(r.text).not.toMatch(/1234/)
    }
    expect(answer('my pin', 'en').text).toMatch(/Never share/)
    expect(answer('nimesahau PIN yangu', 'sw').text).toMatch(/Usimpe/)
  })

  it('greets in English and Kiswahili', () => {
    expect(answer('Hello', 'en').text).toMatch(/^Hello!/)
    expect(answer('Habari', 'en').text).toMatch(/^Habari!/)
    expect(answer('Mambo', 'en').lang).toBe('sw')
  })

  it('estimates loans with the calculator maths and labels the sample rate', () => {
    const r = answer('Loan of 200,000 for 12 months', 'en', monday10)
    expect(r.text).toContain(formatKsh(reducingBalance(200_000, 12, 1).monthly))
    expect(r.text).toMatch(/sample rate/)
    expect(r.links[0].to).toBe('/products#calculator')
    expect(answer('Mkopo wa laki 3 kwa miezi 24', 'en').text).toContain(formatKsh(reducingBalance(300_000, 24, 1).monthly))
  })

  it('parses amounts and periods', () => {
    expect(parseLoan('150k over 2 years')).toMatchObject({ amount: 150_000, months: 24 })
    expect(parseLoan('KSh 1.5m for 36 months at 1.2%')).toMatchObject({ amount: 1_500_000, months: 36, rate: 1.2 })
  })

  it('finds a branch by town name', () => {
    for (const b of branches.filter((x) => !/head office/i.test(x.name))) {
      const r = answer(`branch in ${b.town}`, 'en', monday10)
      expect(r.text, b.town).toContain(branchPhone(b))
      if (b.street) expect(r.text, b.town).toContain(b.street)
    }
    expect(answer('head office', 'en').text).toMatch(/New building in Nyeri, opened 21 Oct 2024/)
    expect(answer('naro moru', 'en').text).toContain('Naro Moru')
  })

  it('answers hours, paybill, USSD, joining and products from src/data', () => {
    expect(answer('opening hours', 'en', monday10).text).toMatch(/Open now/)
    expect(answer('Sunday hours?', 'en', { day: 0, minutes: 600 }).text).toMatch(/Closed right now/)
    expect(answer('paybill number', 'en').text).toContain(String(contacts.paybill))
    expect(answer('*475#', 'en').text).toContain(String(contacts.ussd))
    expect(answer('how do I join?', 'en').links.map((l) => l.to)).toContain('/membership')
    expect(answer('insurance', 'en').text).toContain(products.insurance[0])
  })

  it('leads with open or closed, gives branch hours, and names the published joining documents', () => {
    expect(answer('are you open now', 'en', monday10).text).toMatch(/^Open now, until 16:00\./)
    expect(answer('are you open now', 'en', { day: 6, minutes: 840 }).text).toMatch(/^Closed right now\./)
    const karatina = answer('Karatina branch', 'en', monday10).text
    expect(karatina).toContain(contacts.hours.weekdays)
    expect(karatina).toMatch(/call the branch for directions/)
    const join = answer('nataka kujiunga', 'en')
    expect(join.lang).toBe('sw')
    expect(join.text).toMatch(/kitambulisho/)
    expect(join.text).toMatch(/Gharama za kujiunga: zinathibitishwa/)
    expect(answer('how do I join?', 'en').text).toMatch(/ID card.*Joining costs: confirmed at your branch/)
  })

  it('replies in the site language unless the question is clearly in the other one', () => {
    expect(answer('Karatina branch', 'sw', monday10).lang).toBe('sw')
    expect(answer('Karatina branch', 'en', monday10).lang).toBe('en')
    expect(answer('opening hours', 'sw', monday10).lang).toBe('sw')
    expect(answer('are you open now', 'sw', monday10).lang).toBe('en')
    expect(answer('nataka kujiunga', 'en').lang).toBe('sw')
    expect(answer('laki 3 kwa miezi 24', 'en').lang).toBe('sw')
    expect(answer('nataka loan ya 200k', 'en').lang).toBe('en')
    expect(answer('Hello', 'sw').lang).toBe('en')
  })

  it('finds the Nakuru branch in English and Kiswahili, via the head office line', () => {
    const en = answer('Nakuru branch', 'en', monday10)
    expect(en.text).toMatch(/^Nakuru branch: .*Between KWFT and Family Bank, opposite Nasher market/)
    expect(en.text).toMatch(/head office: no branch number published yet/)
    expect(en.links[0].to).toBe('/branches?branch=Nakuru')
    const sw = answer('tawi la Nakuru', 'sw', monday10)
    expect(sw.text).toMatch(/^Tawi la Nakuru: .*mkabala na soko la Nasher/)
    expect(answer('how many branches?', 'en').text).toContain(`Taifa has ${branches.length} branches`)
  })

  it('falls back with the phone number and keeps live mode off', () => {
    expect(answer('what is the weather on Mars', 'en').text).toContain((contacts.phones as string[])[0])
    expect(AI_ENDPOINT).toBe('')
  })
})
