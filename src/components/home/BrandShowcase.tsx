import { ArrowRight } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { stats } from '../../data/stats'
import { useI18n } from '../../i18n/context'
import { contacts, splitMotto } from '../../lib/site'
import { BrandPicture } from '../brand/BrandPicture'

/** "Your Sacco for all seasons": the 3D brand scene beside two short lines and a join button. */
export function BrandShowcase() {
  const { t, lang } = useI18n()
  const b = t.home.brand
  const founded = stats.find((s) => /founded/i.test(s.label))?.value
  const [lead, accent] = lang === 'en' ? splitMotto(contacts.tagline) : [t.pages.home.title, t.pages.home.accent]

  return (
    <section aria-labelledby="brand-title" className="overflow-hidden bg-paper py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <BrandPicture className="mx-auto w-full max-w-xl lg:max-w-none" />
        <div>
          <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] text-lime-ink uppercase">
            <span aria-hidden className="size-2 rounded-full bg-red" />
            {b.eyebrow}
          </p>
          <h2 id="brand-title" className="mt-4 text-[clamp(2.3rem,4.6vw,3.8rem)] leading-[1.02] font-extrabold tracking-[-0.035em] text-balance">
            {lead} <span className="accent text-[1.06em] text-lime-ink">{accent}</span>
          </h2>
          {founded && <p className="mt-6 text-xl font-semibold">{b.since.replace('{year}', founded)}</p>}
          <p className="mt-2 text-lg text-ink/80">
            {lang === 'en' ? `${contacts.promise}.` : `${t.home.heroTitle.lead} ${t.home.heroTitle.accent}`}
          </p>
          <Link
            to="/membership"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 font-bold text-cream transition hover:-translate-y-0.5 hover:bg-forest-3"
          >
            {t.becomeMember} <ArrowRight weight="bold" size={18} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
