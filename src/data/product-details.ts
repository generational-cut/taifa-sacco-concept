// Extracted on 2026-12-20 from taifasacco.coop (fetched with curl; quotes in docs/sources/taifasacco-products.md).
// One line per product, at most 12 words, kept close to Taifa's own wording. An empty description or "who"
// means Taifa publishes none: the site shows "Ask at any branch". Rates and fees are left out on purpose:
// the site says "Confirmed at your branch". Carry into data/base.json before the next builder_sync run.
export type ProductDetail = { description: string; who: string; source: string }

const T = 'https://taifasacco.coop'

export const productDetails: Record<string, ProductDetail> = {
  // Savings (FOSA)
  'Personal Savings': { description: 'Everyday savings with unlimited withdrawals and access to credit.', who: 'Individual Sacco members', source: `${T}/personal-savings-account/` },
  'Taifa Junior': { description: 'Saving for children and teenagers, building the habit early.', who: 'Children and teenagers, opened by a parent or guardian', source: `${T}/taifa-junior-account/` },
  "Eagle's Account": { description: 'Student savings with no operating balance and a mentorship programme.', who: 'Students in colleges and secondary schools', source: `${T}/eagles-accountfor-students/` },
  'Taifa Biashara': { description: 'An account designed for businesses of all types.', who: 'Businesses of all types', source: `${T}/taifa-biashara-account/` },
  'Taifa Chama': { description: 'Savings for registered groups engaged in common investments.', who: 'Registered investment groups', source: `${T}/taifa-chama-account/` },
  Holiday: { description: 'Save for local and international holidays, events and festivities.', who: 'Taifa Sacco members', source: `${T}/holiday-account/` },
  'Fixed Deposit': { description: 'Fixed savings with maturity periods to suit your needs.', who: '', source: `${T}/fixed-deposit-account/` },
  Mshahara: { description: '', who: '', source: `${T}/mshahara-account/` },
  Joint: { description: 'One account that several people, such as family, share equally.', who: 'More than one person not registered as a group, such as family members', source: `${T}/joint-account/` },
  'Institution/Company': { description: 'An account for institutions, companies and other organisations.', who: 'Institutions, churches, schools and organisations such as cooperative societies', source: `${T}/institution-company-account/` },
  'Taifa Piggy Bank': { description: '', who: '', source: '' },

  // Loans (BOSA)
  'Personal Development': { description: 'A loan for individuals furthering their own development.', who: 'Fully paid-up members who have saved for 3 to 6 months', source: `${T}/bosa-products/` },
  Biashara: { description: 'Short to medium-term loan for business working capital and expansion.', who: 'Fully paid-up members running a business of any type', source: `${T}/biashara-loan/` },
  'Mama Malaika': { description: 'Working and investment capital for women growing their businesses.', who: 'Women members seeking business capital', source: `${T}/mama-malaika-loan/` },
  'School Fees': { description: "Pay your children's school fees, or further your own education.", who: 'Fully paid-up members who have saved for 3 to 6 months', source: `${T}/school-fees-loan/` },
  Emergency: { description: 'A usually instant loan for emergencies, repayable within 12 months.', who: 'Members facing an emergency', source: `${T}/emergency-loan/` },
  Salary: { description: '', who: 'Fully paid-up members who have saved for 3 to 6 months', source: `${T}/salary-loan/` },
  'Asset Financing': { description: 'Finance for movable assets: vehicles, school buses and equipment.', who: 'Fully paid-up members; the asset bought is the security', source: `${T}/asset-financing/` },
  'Small and Micro Credit': { description: 'Credit designed to help small and micro enterprises grow.', who: 'Fully paid-up members who have saved for 3 to 6 months', source: `${T}/bosa-products/` },
  'Solar and green energy (GIZ)': { description: 'Makes clean cooking, heating and lighting products easy to buy.', who: '', source: `${T}/jiko-poa-mwangaza-loan/` },

  // Insurance (Taifa Bima Agency)
  Business: { description: '', who: '', source: `${T}/insurance-services/` },
  'Personal Accident': { description: 'Compensation for death, disability, medical and funeral expenses.', who: 'Individuals, vehicle owners, traders, business people, civil servants and farmers', source: `${T}/get-insured/` },
  Livestock: { description: '', who: '', source: `${T}/insurance-services/` },
  'Motor (private and commercial)': { description: 'Comprehensive, third-party and personal accident cover for vehicles.', who: 'Private, commercial and public service vehicles', source: `${T}/get-insured/` },
  'Insurance premium financing': { description: 'Pay your insurance premium in instalments over 6 months.', who: '', source: `${T}/get-insured/` },

  // Digital and other services
  'M-Taifa *475#': { description: 'Mobile banking that is easy, safe and secure.', who: 'All individual account holders', source: `${T}/mobile-banking-services/` },
  'Paybill 930642': { description: '', who: '', source: '' },
  'Internet banking': { description: '', who: '', source: '' },
  'Visa ATM cards': { description: '', who: 'All individual account holders', source: `${T}/atm-services/` },
  'Agency banking': { description: '', who: '', source: '' },
  'Cheque books': { description: 'Cheque books for businesses, companies and groups.', who: 'Businesses, companies and groups', source: `${T}/cheque-book/` },
  'Settlement tills': { description: '', who: '', source: '' },
  'Pesalink and transfers': { description: '', who: '', source: '' },
  'Kilimo Text': { description: 'Market, price and agribusiness updates for farmers.', who: 'Farmers', source: `${T}/kilimo-text/` },
}
