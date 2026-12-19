export type LoanResult = { monthly: number; total: number; interest: number }

/** Reducing-balance (amortised) loan: equal monthly payments. ratePerMonth is a percentage, e.g. 1 for 1%. */
export function reducingBalance(principal: number, months: number, ratePerMonth: number): LoanResult {
  if (principal <= 0 || months <= 0) return { monthly: 0, total: 0, interest: 0 }
  const r = ratePerMonth / 100
  const monthly = r === 0 ? principal / months : (principal * r) / (1 - (1 + r) ** -months)
  const total = monthly * months
  return { monthly, total, interest: total - principal }
}

export const formatKsh = (n: number) => `KSh ${Math.round(n).toLocaleString('en-KE')}`

export type ScheduleRow = { period: number; payment: number; interest: number; principal: number; balance: number }

/** Month-by-month reducing-balance schedule. The last row clears any rounding left in the balance. */
export function schedule(principal: number, months: number, ratePerMonth: number): ScheduleRow[] {
  const { monthly } = reducingBalance(principal, months, ratePerMonth)
  const r = ratePerMonth / 100
  const rows: ScheduleRow[] = []
  let balance = principal
  for (let m = 1; m <= months && principal > 0; m++) {
    const interest = balance * r
    const toPrincipal = m === months ? balance : monthly - interest
    balance = Math.max(0, balance - toPrincipal)
    rows.push({ period: m, payment: toPrincipal + interest, interest, principal: toPrincipal, balance })
  }
  return rows
}

/** The schedule summed by year (12 months each; the last year may be shorter). */
export function yearly(rows: ScheduleRow[]): ScheduleRow[] {
  const years: ScheduleRow[] = []
  rows.forEach((row) => {
    const y = Math.ceil(row.period / 12)
    const acc = years[y - 1] ?? { period: y, payment: 0, interest: 0, principal: 0, balance: 0 }
    acc.payment += row.payment
    acc.interest += row.interest
    acc.principal += row.principal
    acc.balance = row.balance
    years[y - 1] = acc
  })
  return years
}
