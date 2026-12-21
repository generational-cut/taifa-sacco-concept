// "Ask Taifa": a built-in helper that answers from src/data only. No network, no storage, no analytics.
import { branches } from '../data/branches'
import { partners } from '../data/partners'
import { products } from '../data/products'
import { en, type Strings } from '../i18n/en'
import { dataName } from '../i18n/names'
import { sw } from '../i18n/sw'
import { branchCount, branchPhone, callsHeadOffice, headOfficePlace, isHeadOffice, placeLine } from './branches'
import { fill } from './fmt'
import { hhmm, nairobiNow, openStatus, weekSchedule } from './hours'
import { formatKsh, reducingBalance } from './loan'
import { contacts, intlPhone } from './site'

/**
 * AI_ENDPOINT: future live mode. Leave this EMPTY. When Taifa signs (docs/phase-2.md), it can point at a
 * server-side endpoint that holds the model key; the browser must never hold an API key. Setting it also
 * needs that origin added to connect-src in public/_headers. While empty, every answer comes from answer() below.
 */
export const AI_ENDPOINT = ''

/** Sample monthly rate for estimates, the same default as the loan calculator. Not Taifa's rate. */
export const SAMPLE_RATE = 1

export type Lang = 'en' | 'sw'
export type ChatLink = { key: keyof Strings['chat']['links']; to: string }
export type Reply = { lang: Lang; text: string; links: ChatLink[]; warning?: boolean }

const SECURITY = /\b(pin|pins|password|passwords|passcode|otp|one[- ]time (?:code|password)|nenosiri|namba ya siri|nambari ya siri)\b/i
const SW_WORDS =
  /\b(habari|jambo|hujambo|mambo|sasa|niaje|shikamoo|salaam|nataka|ninataka|mkopo|mikopo|tawi|matawi|saa|kujiunga|jiunga|ninajiunga|ninajiungaje|akiba|asante|ninaweza|wapi|gani|je|nini|miezi|miaka|laki|elfu|lipa|simu|bima|ardhi|nyumba|ng'ambo|kiasi|kwa|ya|la|wa)\b/i
const EN_WORDS = /\b(hello|hi|hey|how|what|where|when|loan|branch|open|hours|join|pay|the|is|are|you|your|now|do|does|want|to|my|for|months?|years?|can|i)\b/i
const GREETING = /^\s*(hi|hello|hey|good (morning|afternoon|evening)|habari\w*|jambo|hujambo|mambo|sasa|niaje|shikamoo|salaam|hamjambo)\b[\s!.,?]*(taifa)?[\s!.,?]*$/i

const has = (re: RegExp, text: string) => re.test(text)
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '')

/**
 * Replies follow the site's EN/SW toggle. Only a question clearly in the other language switches it: at least
 * two of that language's words, and more than twice as many as the site language's ("Karatina branch" on the
 * Kiswahili site stays Kiswahili; "nataka kujiunga" on the English site gets Kiswahili).
 */
function detectLang(message: string, siteLang: Lang): Lang {
  // A message that is only a greeting is clearly in the greeting's language ("Mambo", "Hello").
  if (GREETING.test(message)) return /^\s*(habari|jambo|hujambo|mambo|sasa|niaje|shikamoo|salaam|hamjambo)/i.test(message) ? 'sw' : 'en'
  const hits = (re: RegExp) => message.match(new RegExp(re.source, 'gi'))?.length ?? 0
  const other: Lang = siteLang === 'en' ? 'sw' : 'en'
  const otherHits = hits(other === 'sw' ? SW_WORDS : EN_WORDS)
  const siteHits = hits(siteLang === 'sw' ? SW_WORDS : EN_WORDS)
  return otherHits >= 2 && otherHits > 2 * siteHits ? other : siteLang
}

/** "200,000", "200k", "1.5m", "laki 2" -> shillings; months from "12 months", "miezi 12", "2 years", "miaka 2". */
export function parseLoan(message: string): { amount?: number; months?: number; rate?: number } {
  const text = message.toLowerCase().replace(/ksh\.?|kes|shillings?|shilingi|sh\.?/g, ' ')
  let months: number | undefined
  const m =
    text.match(/(\d+)\s*(?:months?|mos?|mths?)\b/) ?? text.match(/\bmiezi\s*(\d+)/) ?? text.match(/(\d+)\s*miezi\b/)
  const y = text.match(/(\d+)\s*(?:years?|yrs?)\b/) ?? text.match(/\bmiaka\s*(\d+)/) ?? text.match(/(\d+)\s*miaka\b/)
  if (m) months = Number(m[1])
  else if (y) months = Number(y[1]) * 12
  const r = text.match(/(\d+(?:\.\d+)?)\s*%/)
  const rate = r ? Number(r[1]) : undefined

  let amount: number | undefined
  const laki = text.match(/\blaki\s*(\d+(?:\.\d+)?)/)
  if (laki) amount = Number(laki[1]) * 100_000
  for (const n of text.matchAll(/(\d[\d,]*(?:\.\d+)?)\s*(k|m|million|thousand|elfu)?\b/g)) {
    if (amount) break
    const value = Number(n[1].replace(/,/g, '')) * ({ k: 1e3, thousand: 1e3, elfu: 1e3, m: 1e6, million: 1e6 }[n[2] ?? ''] ?? 1)
    if (value >= 1000) amount = value
  }
  return { amount, months, rate }
}

function branchIn(message: string) {
  const text = norm(message)
  if (/headoffice|ofisikuu/.test(text)) return branches.find((b) => /head office/i.test(b.name))
  // Longest names first, so "Naro Moru" wins over shorter matches.
  return [...branches]
    .filter((b) => !/head office/i.test(b.name))
    .sort((a, b) => b.name.length - a.name.length)
    .find((b) => text.includes(norm(b.name)) || text.includes(norm(b.town)))
}

const listOf = (items: string[], max = items.length) => items.slice(0, max).join(', ')

/** Answers one message from the built-in knowledge base. Pure: the same message gives the same reply. */
export function answer(message: string, siteLang: Lang = 'en', now = nairobiNow()): Reply {
  const lang = detectLang(message, siteLang)
  const s = (lang === 'sw' ? sw : en).chat
  const r = s.replies
  const hqPlace = headOfficePlace((lang === 'sw' ? sw : en).util.hqPlace, lang)
  const hq = branches.find(isHeadOffice)
  const reply = (text: string, links: ChatLink[] = [], warning = false): Reply => ({ lang, text, links, warning })
  const names = (items: string[]) => items.map((n) => dataName(lang === 'sw' ? sw : en, n))
  const dayHours = (v: string) => (/closed/i.test(v) ? r.closed : v)

  // 1. Never share a PIN, password or OTP. Always answered first, whatever else the message asks.
  if (has(SECURITY, message)) return reply(fill(r.security, { phone: contacts.phones[0] }), [{ key: 'contact', to: '/contact' }], true)

  // 2. Greetings.
  if (has(GREETING, message)) return reply(r.greet)

  // 3. Loan estimates use the calculator's maths.
  const loanWords = /\b(loan|borrow|credit|repay\w*|mkopo|mikopo|kukopa)\b/i
  const { amount, months, rate } = parseLoan(message)
  if (amount && months && (has(loanWords, message) || /month|miezi|year|miaka/i.test(message))) {
    const monthsUsed = Math.min(Math.max(months, 1), 96)
    const rateUsed = rate ?? SAMPLE_RATE
    const res = reducingBalance(amount, monthsUsed, rateUsed)
    return reply(
      fill(r.loanCalc, {
        amount: formatKsh(amount),
        months: monthsUsed,
        rate: rateUsed,
        monthly: formatKsh(res.monthly),
        interest: formatKsh(res.interest),
      }),
      [{ key: 'calculator', to: '/products#calculator' }],
    )
  }

  // 4. A branch named by town.
  const branch = branchIn(message)
  if (branch) {
    const place = [placeLine(branch, (s) => dataName(lang === 'sw' ? sw : en, s)), branch.town, branch.county && fill(r.county, { county: branch.county })].filter(Boolean).join(', ')
    const text = isHeadOffice(branch)
      ? fill(r.headOffice, { address: hqPlace, pobox: contacts.poBox, phone: branchPhone(branch) })
      : [
          fill(r.branch, { name: branch.name, place, phone: callsHeadOffice(branch) ? fill(r.viaHeadOffice, { phone: branchPhone(branch) }) : branchPhone(branch), weekdays: dayHours(contacts.hours.weekdays), saturday: dayHours(contacts.hours.saturday) }),
          branch.pinQuality === 'town' && !branch.street ? r.branchCall : '',
        ].filter(Boolean).join(' ')
    return reply(text, [{ key: 'branches', to: `/branches?branch=${encodeURIComponent(branch.name)}` }])
  }

  // 5. Topics, most specific first.
  if (has(/\b(hours?|open\w*|clos\w*|time|saa|kufungua|wazi|imefungwa)\b/i, message)) {
    const status = openStatus(weekSchedule(contacts.hours), now)
    const nowText = status.state === 'open' ? fill(r.openNow, { t: hhmm(status.closes) }) : status.state === 'closed' ? r.closedNow : ''
    return reply(
      fill(r.hours, { weekdays: dayHours(contacts.hours.weekdays), saturday: dayHours(contacts.hours.saturday), sunday: dayHours(contacts.hours.sunday), now: nowText }).trim(),
      [{ key: 'branches', to: '/branches' }],
    )
  }
  if (has(/\*475|\b(ussd|m-taifa|mtaifa|dial)\b/i, message)) return reply(fill(r.ussd, { ussd: contacts.ussd }))
  if (has(/\b(paybill|pay bill|m-?pesa|mpesa|pay|deposit|lipa|kulipa|kuweka pesa)\b/i, message))
    return reply(fill(r.pay, { paybill: contacts.paybill, ussd: contacts.ussd }))
  if (has(/\b(diaspora|abroad|overseas|outside kenya|ughaibuni|ng'ambo|nje ya nchi)\b/i, message))
    return reply(fill(r.diaspora, { phone: intlPhone(hq?.phone ?? contacts.phones[0]) }), [{ key: 'diaspora', to: '/diaspora' }])
  if (has(/\b(land|plot|house|home|homes|property|ardhi|nyumba|shamba|kiwanja)\b/i, message)) {
    const names = partners.filter((p) => /homes|housing|land/i.test(`${p.name} ${p.what}`)).map((p) => p.name)
    return reply(fill(r.property, { partners: listOf(names) }), [{ key: 'property', to: '/property' }])
  }
  if (has(/\b(join\w*|member\w*|register|sign up|jiung\w*|kujiunga|ninajiunga\w*|mwanachama|uanachama)\b/i, message))
    return reply(r.join, [{ key: 'membership', to: '/membership' }, { key: 'nearest', to: '/branches?nearest=1' }])
  if (has(loanWords, message))
    return reply(fill(r.loanList, { list: listOf(names(products.loans)) }), [{ key: 'calculator', to: '/products#calculator' }])
  if (has(/\b(insur\w*|cover|bima)\b/i, message))
    return reply(fill(r.insurance, { list: listOf(names(products.insurance)) }), [{ key: 'products', to: '/products#insurance' }])
  if (has(/\b(sav\w*|account\w*|akiba|akaunti)\b/i, message))
    return reply(fill(r.savings, { list: listOf(names(products.savings)) }), [{ key: 'products', to: '/products#savings' }])
  if (has(/\b(branch\w*|nearest|near me|location|where|tawi|matawi|karibu|wapi)\b/i, message)) {
    const towns = branches.filter((b) => !/head office/i.test(b.name)).map((b) => b.name)
    return reply(fill(r.branches, { count: branchCount, list: listOf(towns, 6) }), [
      { key: 'nearest', to: '/branches?nearest=1' },
      { key: 'branches', to: '/branches' },
    ])
  }
  if (has(/\b(phone|call|contact|number|talk|simu|wasiliana|address|office|ofisi|email)\b/i, message))
    return reply(fill(r.contact, { phones: contacts.phones.join(' / '), address: hqPlace, pobox: contacts.poBox }), [
      { key: 'contact', to: '/contact' },
    ])

  return reply(fill(r.fallback, { phone: contacts.phones[0] }), [{ key: 'contact', to: '/contact' }])
}
