import { ArrowRight } from '@phosphor-icons/react'
import { useId, useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { useI18n } from '../../i18n/context'
import { formatKsh, reducingBalance } from '../../lib/loan'
import { SectionHeading } from './SectionHeading'

type SliderProps = {
  label: string
  value: number
  min: number
  max: number
  step: number
  display: string
  hint?: string
  onChange: (n: number) => void
}

function Slider({ label, value, min, max, step, display, hint, onChange }: SliderProps) {
  const id = useId()
  const p = ((value - min) / (max - min)) * 100
  return (
    <div className="mt-7">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold text-cream/90">
          {label}
          {hint && <span className="block text-sm font-normal text-cream/75">({hint})</span>}
        </label>
        <output htmlFor={id} className="shrink-0 text-xl font-extrabold tracking-tight text-cream">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        className="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        style={{ '--p': `${p}%` } as CSSProperties}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  )
}

export function LoanTeaser() {
  const { t } = useI18n()
  const c = t.home.calc
  const [amount, setAmount] = useState(300_000)
  const [months, setMonths] = useState(24)
  const [rate, setRate] = useState(1) // sample only; labelled as such

  const { monthly, total, interest } = reducingBalance(amount, months, rate)
  const principalShare = total ? amount / total : 1
  const C = 2 * Math.PI * 15.9

  return (
    <section aria-labelledby="calc-title" className="relative overflow-hidden bg-forest py-20 text-cream lg:py-32">
      <div aria-hidden className="absolute -top-40 -right-40 size-[36rem] rounded-full bg-forest-3/60 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <SectionHeading id="calc-title" eyebrow={c.eyebrow} title={c.title} accent={c.accent} lead={c.lead} dark />
          <Slider label={c.amount} value={amount} min={10_000} max={3_000_000} step={10_000} display={formatKsh(amount)} onChange={setAmount} />
          <Slider label={c.months} value={months} min={3} max={72} step={1} display={`${months} ${c.monthsUnit}`} onChange={setMonths} />
          <Slider label={c.rate} hint={c.rateNote} value={rate} min={0.5} max={2} step={0.1} display={`${rate.toFixed(1)}%`} onChange={setRate} />
        </div>

        <div className="rounded-[1.75rem] border border-cream/10 bg-gradient-to-br from-forest-2 to-ink/60 p-7 shadow-2xl sm:p-10">
          <p className="text-xs font-bold tracking-[0.18em] text-lime-light uppercase">{c.monthly}</p>
          <p className="mt-3 text-[clamp(2.8rem,6vw,4.6rem)] leading-none font-extrabold tracking-[-0.045em]" aria-live="polite">
            <span className="mr-2 align-middle text-[0.38em] font-bold tracking-normal text-lime-light">KSh</span>
            {Math.round(monthly).toLocaleString('en-KE')}
          </p>

          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
            <svg viewBox="0 0 42 42" className="size-28 shrink-0 -rotate-90 sm:size-32" role="img" aria-label={`${c.chartLabel}: ${Math.round(principalShare * 100)}% / ${100 - Math.round(principalShare * 100)}%`}>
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
                ['bg-gold', c.interest, interest],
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

          <Link
            to="/products#calculator"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-6 font-bold text-lime-ink transition hover:-translate-y-0.5 hover:bg-lime-light"
          >
            {c.full} <ArrowRight weight="bold" size={18} aria-hidden />
          </Link>
          <p className="mt-5 text-sm text-cream/75">{c.note}</p>
        </div>
      </div>
    </section>
  )
}
