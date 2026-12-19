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
