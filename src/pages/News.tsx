import { ArrowUpRight, Newspaper } from '@phosphor-icons/react'
import { PageHero } from '../components/PageHero'
import { news } from '../data/news'
import { useI18n } from '../i18n/context'
import { formatNewsDate, groupByYear, sourceHost, dateLocale } from '../lib/news'
import { dataName } from '../i18n/names'

export default function News() {
  const { t, lang } = useI18n()
  const n = t.newsPage
  const groups = groupByYear(news)
  const [lead, ...restOfFirst] = groups[0]?.items ?? []
  const rest = [{ year: groups[0]?.year ?? '', items: restOfFirst }, ...groups.slice(1)].filter((g) => g.items.length)
  const dateOf = (date: string) => formatNewsDate(date, dateLocale(lang)) ?? n.undated

  return (
    <>
      <title>{`${t.pages.news.title} · Taifa Sacco`}</title>
      <PageHero eyebrow={n.eyebrow} title={n.title} accent={n.accent} lead={n.lead} />

      <section aria-label={n.byYear} className="bg-cream py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {lead && (
            <article data-news-item className="relative overflow-hidden rounded-[2rem] bg-ink p-7 text-cream sm:p-10">
              <div aria-hidden className="absolute -right-24 -bottom-24 size-72 rounded-full border-[3px] border-lime/30" />
              <p className="flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-lime-light uppercase">
                <Newspaper weight="duotone" size={18} aria-hidden /> {n.latest} · <time dateTime={lead.date || undefined}>{dateOf(lead.date)}</time>
              </p>
              <h2 className="relative mt-4 max-w-3xl text-[clamp(1.6rem,3.4vw,2.6rem)] leading-tight font-bold tracking-tight text-balance">{dataName(t, lead.title)}</h2>
              <a
                href={lead.source}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-6 font-bold text-lime-ink transition hover:-translate-y-0.5"
              >
                {n.readAt} {sourceHost(lead.source)} <ArrowUpRight weight="bold" size={16} aria-hidden />
              </a>
            </article>
          )}

          {rest.map((g) => (
            <section key={g.year || 'undated'} aria-labelledby={`year-${g.year || 'undated'}`} className="mt-14">
              <h2 id={`year-${g.year || 'undated'}`} className="flex items-center gap-4">
                <span className={g.year ? 'accent text-5xl leading-none text-lime-ink' : 'text-sm font-bold tracking-[0.16em] text-ink/70 uppercase'}>
                  {g.year || n.undated}
                </span>
                <span aria-hidden className="h-px flex-1 bg-ink/15" />
              </h2>
              <ol className="mt-5 grid grid-cols-1 gap-3">
                {g.items.map((item) => (
                  <li key={item.title} data-news-item>
                    <a
                      href={item.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group grid grid-cols-1 gap-2 rounded-3xl border border-ink/10 bg-paper p-5 transition hover:border-lime sm:grid-cols-[8.5rem_1fr_auto] sm:items-center sm:gap-6 sm:p-6"
                    >
                      <span className="text-sm font-bold text-ink/70">
                        {item.date ? <time dateTime={item.date}>{dateOf(item.date)}</time> : <span className="rounded-full bg-gold/40 px-2.5 py-1 text-ink">{n.undated}</span>}
                      </span>
                      <span className="text-lg leading-snug font-bold tracking-tight">{dataName(t, item.title)}</span>
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-lime-ink">
                        {n.readAt} {sourceHost(item.source)}
                        <ArrowUpRight weight="bold" size={14} aria-hidden className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </section>
    </>
  )
}
