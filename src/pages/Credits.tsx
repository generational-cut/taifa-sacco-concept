import { ArrowUpRight } from '@phosphor-icons/react'
import { PageHero } from '../components/PageHero'
import { photoCredits } from '../data/photo-credits'
import { useI18n } from '../i18n/context'
import { photo } from '../lib/photos'

export default function Credits() {
  const { t } = useI18n()
  const c = t.pages.credits

  return (
    <>
      <title>{`${c.title} ${c.accent.replace(/\.$/, '')} · Taifa Sacco`}</title>
      <PageHero eyebrow={c.eyebrow} title={c.title} accent={c.accent} lead={c.lead} />

      <section aria-label={`${c.title} ${c.accent}`} className="bg-cream py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {photoCredits.map((credit) => {
              const p = photo(credit.id)
              return (
                <li key={credit.id} data-credit={credit.id} className="overflow-hidden rounded-3xl border border-ink/10 bg-paper">
                  <img
                    src={p.src}
                    srcSet={p.srcSet}
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    alt={credit.alt}
                    loading="lazy"
                    width={credit.width}
                    height={credit.height}
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-5">
                    <h2 className="text-lg font-bold tracking-tight">
                      {credit.title} <span className="font-normal text-ink/70">{c.by}</span> {credit.author}
                    </h2>
                    <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
                      <dt className="text-ink/65">{c.licence}</dt>
                      <dd>
                        {credit.licenseUrl ? (
                          <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-lime-ink underline underline-offset-2">
                            {credit.license}
                          </a>
                        ) : (
                          credit.license
                        )}
                      </dd>
                      <dt className="text-ink/65">{c.changes}</dt>
                      <dd>{credit.changes}</dd>
                      <dt className="text-ink/65">{c.usedFor}</dt>
                      <dd>{credit.usedFor}</dd>
                    </dl>
                    <a
                      href={credit.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-lime-ink"
                    >
                      {c.source}: {credit.site}
                      <ArrowUpRight weight="bold" size={14} aria-hidden />
                    </a>
                  </div>
                </li>
              )
            })}
          </ul>
          <p className="mt-10 max-w-3xl text-sm text-ink/75">{c.logo}</p>
        </div>
      </section>
    </>
  )
}
