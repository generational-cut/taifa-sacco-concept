import { ArrowRight, Phone } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { useI18n } from '../../i18n/context'
import { contacts, telHref } from '../../lib/site'

export function JoinCta() {
  const { t } = useI18n()
  const j = t.home.join
  return (
    <section aria-labelledby="join-title" className="bg-cream pb-20 lg:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-[2.25rem] bg-forest px-6 py-16 text-center text-cream sm:px-12 lg:py-24">
        <svg aria-hidden viewBox="0 0 1100 300" className="pointer-events-none absolute top-full left-1/2 w-[1100px] max-w-none -translate-x-1/2 -translate-y-[45%] opacity-60">
          <ellipse cx="550" cy="150" rx="540" ry="140" fill="none" stroke="#1F4A28" strokeWidth="3" />
          <ellipse cx="550" cy="150" rx="400" ry="100" fill="none" stroke="#1F4A28" strokeWidth="3" />
          <ellipse cx="550" cy="150" rx="260" ry="62" fill="none" stroke="#94C54B" strokeWidth="3" />
        </svg>
        <p className="relative flex items-center justify-center gap-2.5 text-xs font-bold tracking-[0.18em] text-lime-light uppercase">
          <span aria-hidden className="size-2 rounded-full bg-red" />
          {j.eyebrow}
        </p>
        <h2 id="join-title" className="relative mx-auto mt-5 max-w-3xl text-[clamp(2.3rem,5.4vw,4.4rem)] leading-[1.03] font-bold tracking-tight text-balance">
          {j.title} <span className="accent text-lime-light">{j.accent}</span>
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-lg text-cream/85">{j.lead}</p>
        <div className="relative mt-9 flex flex-wrap justify-center gap-3">
          <Link to="/membership" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-6 font-bold text-lime-ink transition hover:-translate-y-0.5 hover:bg-lime-light">
            {t.becomeMember} <ArrowRight weight="bold" size={18} aria-hidden />
          </Link>
          <a href={telHref(contacts.phones[0])} className="inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] border-cream/70 px-6 font-bold transition hover:bg-cream hover:text-forest">
            <Phone weight="duotone" size={18} aria-hidden /> {j.call} {contacts.phones[0]}
          </a>
        </div>
      </div>
      </div>
    </section>
  )
}
