// Extracted on 2026-12-20 from taifasacco.coop (quotes in docs/sources/taifasacco-membership.md), replacing the
// draft in docs/data-drafts/membership.md. Joining costs are left empty on purpose: the published figures
// disagree (KSh 1,100 to open with five shares, but also "Minimum share subscription is 100 shares at
// Ksh. 10,000"), so the site says "Confirmed at your branch". Steps are left to the page's own three steps.
import type { Membership } from '../lib/membership'

export const membership: Membership = {
  whoCanJoin: [
    'Business people: small, medium and large businesses',
    'Institutions and companies, public and private',
    'Salaried people',
    'Jua kali artisans',
    'Groups: self-help, youth groups, chamas',
    'Societies: dairy and coffee societies',
    'Farmers, small and large scale',
    'Pensioners',
  ],
  benefits: [
    'Easy access to credit facilities',
    'Affordable credit facilities',
    'High return on dividends',
    'Free financial literacy services',
    'Mentorship programmes for youth and women groups',
  ],
  steps: [],
  fees: [],
  documents: [
    { group: 'Individuals', items: ['Original and copy of ID card, military ID, passport or driving licence'] },
    { group: 'Groups', items: ['Group resolution (minutes)', "Signatories' original and copy of ID cards", 'Original and copy of registration certificate'] },
    { group: 'Business accounts', items: ["Signatories' original and copy of ID cards", 'Original and copy of business registration certificate'] },
    { group: "Children's accounts", items: ["Copy of the child's birth certificate", "Original and copy of the parent's or guardian's ID card"] },
  ],
  source: 'https://taifasacco.coop/membership/',
  sources: ['https://taifasacco.coop/who-can-join-us/', 'https://taifasacco.coop/why-join-us/', 'https://taifasacco.coop/membership/'],
}
