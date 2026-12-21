import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { news } from '../../data/news'
import { useI18n } from '../../i18n/context'
import { formatNewsDate, sortNews, sourceHost, dateLocale } from '../../lib/news'
import { SectionHeading } from './SectionHeading'
import { dataName } from '../../i18n/names'

export function LatestNews() {
  const { t, lang } = useI18n()
  const n = t.home.news
  const latest = sortNews(news).slice(0, 3)

  return (
    <section aria-labelledby="news-title" className="bg-cream py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading id="news-title" eyebrow={n.eyebrow} title={n.title} accent={n.accent}>
          <Link to="/news" className="inline-flex min-h-11 items-center gap-2 self-start font-bold text-lime-ink hover:underline lg:self-auto">
            {n.all} <ArrowRight weight="bold" size={16} aria-hidden />
          </Link>
        </SectionHeading>
        <ul className="grid gap-4 md:grid-cols-3">
          {latest.map((item) => (
            <li key={item.title}>
              <a
                href={item.source}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-3xl border border-ink/10 bg-paper p-6 transition duration-300 hover:-translate-y-1 hover:border-lime hover:shadow-[0_26px_50px_-22px_rgb(14_19_13/0.3)]"
              >
                <span className="self-start rounded-full bg-leaf px-3 py-1.5 text-xs font-bold tracking-wider text-lime-ink uppercase">
                  {formatNewsDate(item.date, dateLocale(lang)) ?? n.noDate}
                </span>
                <h3 className="mt-5 flex-1 text-xl leading-snug font-bold tracking-tight">{dataName(t, item.title)}</h3>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink/70">
                  {n.readAt} {sourceHost(item.source)}
                  <ArrowUpRight weight="bold" size={15} aria-hidden className="text-lime-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  <span className="sr-only">{n.newTab}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
