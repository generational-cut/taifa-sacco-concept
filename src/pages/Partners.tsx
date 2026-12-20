import { ArrowRight } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { PageHero } from '../components/PageHero'
import { partners } from '../data/partners'
import { useI18n } from '../i18n/context'
import { initials } from '../lib/people'
import { partnerLink } from '../lib/partners'

export default function Partners() {
  const { t } = useI18n()
  const p = t.partnersPage

  return (
    <>
      <title>{`${t.pages.partners.title} · Taifa Sacco`}</title>
      <PageHero eyebrow={p.eyebrow} title={p.title} accent={p.accent} lead={p.lead} />

      <section aria-label={t.pages.partners.title} className="bg-cream py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner) => {
              const link = partnerLink(partner.name)
              return (
                <li key={partner.name} data-partner className="flex flex-col rounded-3xl border border-ink/10 bg-paper p-6 sm:p-7">
                  {/* Lettered tile, not the partner's logo: logos need the owner's permission. */}
                  <span aria-hidden className="grid size-16 place-items-center rounded-2xl bg-lime text-2xl font-extrabold tracking-tight text-lime-ink">
                    {initials(partner.name.replace(/\(.*\)/, ''))}
                  </span>
                  <h2 className="mt-5 text-2xl font-bold tracking-tight">{partner.name}</h2>
                  <p className="mt-4 text-xs font-bold tracking-[0.16em] text-lime-ink uppercase">{p.forMembers}</p>
                  <p className="mt-1 flex-1 text-lg text-ink/85">{partner.what}</p>
                  {link && (
                    <Link to={link.to} className="mt-5 inline-flex min-h-11 items-center gap-2 self-start font-bold text-lime-ink">
                      {p.see} {p.links[link.key]} <ArrowRight weight="bold" size={16} aria-hidden />
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}
