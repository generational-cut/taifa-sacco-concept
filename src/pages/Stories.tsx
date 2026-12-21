import { ArrowRight, ArrowUpRight, LockKey } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { PageHero } from '../components/PageHero'
import { stories } from '../data/stories'
import { useI18n } from '../i18n/context'
import { sourceHost } from '../lib/news'
import { dataName } from '../i18n/names'

export default function Stories() {
  const { t } = useI18n()
  const s = t.storiesPage

  return (
    <>
      <title>{`${t.pages.stories.title} · Taifa Sacco`}</title>
      <PageHero eyebrow={s.eyebrow} title={s.title} accent={s.accent} lead={s.lead} />

      <section aria-label={t.pages.stories.title} className="bg-leaf py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {stories.map((story) => (
              // Rule 6: without consent, only the headline, the publication and a link. No quotes, photos or details.
              <li key={story.title} data-story data-consent={story.consent} className="flex flex-col rounded-3xl border border-ink/10 bg-paper p-6 sm:p-7">
                <p className="text-xs font-bold tracking-[0.16em] text-lime-ink uppercase">{sourceHost(story.source)}</p>
                <h2 className="mt-3 flex-1 text-2xl leading-snug font-bold tracking-tight">{dataName(t, story.title)}</h2>
                {story.consent && <p className="mt-3 inline-flex self-start rounded-full bg-leaf px-3 py-1 text-sm font-semibold text-lime-ink">{story.product}</p>}
                <a
                  href={story.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-11 items-center gap-1.5 self-start font-bold text-lime-ink underline-offset-4 hover:underline"
                >
                  {s.readAt} {sourceHost(story.source)} <ArrowUpRight weight="bold" size={15} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          {stories.some((story) => !story.consent) && (
            <p className="mt-6 flex items-start gap-2 text-sm text-ink/75">
              <LockKey weight="duotone" size={18} aria-hidden className="mt-0.5 shrink-0 text-lime-ink" />
              {s.consentNote}
            </p>
          )}

          <div className="mt-14 flex flex-col gap-6 rounded-[2rem] bg-ink p-8 text-cream sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">{s.share.title}</h2>
              <p className="mt-2 max-w-2xl text-lg text-cream/80">{s.share.body}</p>
            </div>
            <Link to="/branches" className="inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-lime px-6 font-bold text-lime-ink transition hover:-translate-y-0.5 lg:self-auto">
              {s.share.cta} <ArrowRight weight="bold" size={18} aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
