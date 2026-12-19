// Where each partner from src/data/partners.ts connects on this site. Matched on the name; a partner
// with no match simply gets no link.
export type PartnerLinkKey = 'loans' | 'property' | 'paybill' | 'digital'

const rules: [RegExp, { to: string; key: PartnerLinkKey }][] = [
  [/giz|endev|seffa/i, { to: '/products#loans', key: 'loans' }],
  [/certified homes|housing/i, { to: '/property', key: 'property' }],
  [/m-?pesa|safaricom/i, { to: '/products#digital', key: 'paybill' }],
  [/visa|pesalink/i, { to: '/products#digital', key: 'digital' }],
]

export const partnerLink = (name: string) => rules.find(([re]) => re.test(name))?.[1]
