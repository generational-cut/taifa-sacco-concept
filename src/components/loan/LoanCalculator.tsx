import { useId, useState, type CSSProperties } from 'react'
import { products } from '../../data/products'
import { useI18n } from '../../i18n/context'
import { formatKsh, reducingBalance, schedule, yearly } from '../../lib/loan'
import { dataName } from '../../i18n/names'

type FieldProps = {
  label: string
  hint?: string
  value: number
  min: number
  max: number
  step: number
  unit: string
  onChange: (n: number) => void
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

/** A typed number box paired with a slider; both edit the same value. */
function Field({ label, hint, value, min, max, step, unit, onChange }: FieldProps) {
  const id = useId()
  const p = ((value - min) / (max - min)) * 100
  return (
    <div className="mt-7 first:mt-0">
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <label htmlFor={id} className="font-semibold text-cream/90">
          {label}
          {hint && <span className="block text-sm font-normal text-cream/75">({hint})</span>}
        </label>
        <span className="flex items-center gap-2 rounded-xl border border-cream/20 bg-ink/40 pr-3 focus-within:border-lime">
          <input
            id={id}
            type="number"
            inputMode="decimal"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => {
              const n = Number(e.target.value)
              if (Number.isFinite(n)) onChange(clamp(n, min, max))
            }}
            className="min-h-11 w-32 rounded-xl bg-transparent px-3 text-right text-lg font-bold text-cream outline-none"
          />
          <span className="text-sm text-cream/75">{unit}</span>
        </span>
      </div>
      <input
        type="range"
        aria-label={label}
        className="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ '--p': `${p}%` } as CSSProperties}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  )
}

/** Full reducing-balance calculator for /products: typed inputs, results, donut and a yearly schedule. */
export function LoanCalculator() {
  const { t } = useI18n()
  const c = t.home.calc
  const f = t.productsPage.calc
  const [loan, setLoan] = useState(products.loans[0] ?? '')
  const [amount, setAmount] = useState(300_000)
  const [months, setMonths] = useState(24)
  const [rate, setRate] = useState(1) // sample only; labelled as such

  const { monthly, total, interest } = reducingBalance(amount, months, rate)
  const years = yearly(schedule(amount, months, rate))
  const principalShare = total ? amount / total : 1
  const C = 2 * Math.PI * 15.9
  const selectId = useId()

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
      <form className="rounded-[1.75rem] border border-cream/10 bg-forest-2/60 p-6 sm:p-8" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor={selectId} className="font-semibold text-cream/90">
          {f.loanType}
        </label>
        <select
          id={selectId}
          value={loan}
          onChange={(e) => setLoan(e.target.value)}
          className="mt-2 mb-8 block min-h-12 w-full rounded-xl border border-cream/20 bg-ink/40 px-3 font-semibold text-cream focus:border-lime focus:outline-none"
        >
          {products.loans.map((name) => (
            <option key={name} value={name} className="bg-forest text-cream">
              {dataName(t, name)}
            </option>
          ))}
        </select>
        <Field label={c.amount} value={amount} min={10_000} max={5_000_000} step={10_000} unit="KSh" onChange={setAmount} />
        <Field label={c.months} value={months} min={1} max={96} step={1} unit={c.monthsUnit} onChange={setMonths} />
        <Field label={c.rate} hint={c.rateNote} value={rate} min={0} max={3} step={0.1} unit="%" onChange={setRate} />
      </form>

      <div>
        <div className="rounded-[1.75rem] border border-cream/10 bg-gradient-to-br from-forest-2 to-ink/60 p-6 shadow-2xl sm:p-9">
          <p className="text-xs font-bold tracking-[0.18em] text-lime-light uppercase">
            {c.monthly} · {dataName(t, loan)}
          </p>
          <p className="mt-3 text-[clamp(2.6rem,6vw,4.4rem)] leading-none font-extrabold tracking-[-0.045em]" aria-live="polite">
            <span className="mr-2 align-middle text-[0.38em] font-bold tracking-normal text-lime-light">KSh</span>
            {Math.round(monthly).toLocaleString('en-KE')}
          </p>
          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
            <svg
              viewBox="0 0 42 42"
              className="size-28 shrink-0 -rotate-90 sm:size-32"
              role="img"
              aria-label={`${c.chartLabel}: ${Math.round(principalShare * 100)}% / ${100 - Math.round(principalShare * 100)}%`}
            >
              <circle cx="21" cy="21" r="15.9" fill="none" stroke="#E7C566" strokeWidth="6" />
              <circle
                cx="21"
                cy="21"
                r="15.9"
                fill="none"
                stroke="#94C54B"
                strokeWidth="6"
                strokeDasharray={`${principalShare * C} ${C}`}
                className="transition-[stroke-dasharray] duration-500"
              />
            </svg>
            <dl className="w-full flex-1 space-y-2 text-sm">
              {[
                ['bg-lime', c.principal, amount],
                ['bg-gold', f.totalInterest, interest],
              ].map(([dot, label, n]) => (
                <div key={label as string} className="flex items-center gap-2.5">
                  <span aria-hidden className={`size-3 rounded ${dot}`} />
                  <dt className="text-cream/80">{label}</dt>
                  <dd className="ml-auto font-bold">{formatKsh(n as number)}</dd>
                </div>
              ))}
              <div className="flex items-center gap-2.5 border-t border-cream/15 pt-2">
                <span aria-hidden className="size-3 rounded bg-cream" />
                <dt className="text-cream/80">{c.total}</dt>
                <dd className="ml-auto font-bold">{formatKsh(total)}</dd>
              </div>
            </dl>
          </div>
        </div>

        <details className="group mt-5 rounded-2xl border border-cream/12 bg-forest-2/50 open:pb-4">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-5 font-bold">
            {f.schedule}
            <span aria-hidden className="text-lime transition-transform group-open:rotate-45">+</span>
          </summary>
          <div className="overflow-x-auto px-3">
            <table className="w-full min-w-[26rem] text-right text-sm">
              <caption className="sr-only">{f.schedule}</caption>
              <thead className="text-cream/75">
                <tr>
                  <th scope="col" className="px-2 py-2 text-left font-semibold">{f.year}</th>
                  <th scope="col" className="px-2 py-2 font-semibold">{f.paid}</th>
                  <th scope="col" className="px-2 py-2 font-semibold">{c.interest}</th>
                  <th scope="col" className="px-2 py-2 font-semibold">{f.balance}</th>
                </tr>
              </thead>
              <tbody>
                {years.map((y) => (
                  <tr key={y.period} className="border-t border-cream/10">
                    <th scope="row" className="px-2 py-2 text-left font-semibold">{y.period}</th>
                    <td className="px-2 py-2">{formatKsh(y.payment)}</td>
                    <td className="px-2 py-2">{formatKsh(y.interest)}</td>
                    <td className="px-2 py-2">{formatKsh(y.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
        <p className="mt-5 text-sm text-cream/75">{c.note}</p>
      </div>
    </div>
  )
}
