import { ArrowRight, ArrowUpRight, Calculator, HouseLine, Handshake, MapTrifold } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { PageHero } from '../components/PageHero'
import { news } from '../data/news'
import { partners } from '../data/partners'
import { products } from '../data/products'
import { useI18n } from '../i18n/context'
import { dateLocale, formatNewsDate, sourceHost } from '../lib/news'
import { photos } from '../lib/photos'
import { dataName } from '../i18n/names'

const housing = /homes|housing|land|property/i

export default function Property() {
  const { t, lang } = useI18n()
  const p = t.propertyPage
  const homePartners = partners.filter((x) => housing.test(x.name) || housing.test(x.what))
  const assetLoan = products.loans.find((l) => /asset/i.test(l))
  const related = news.filter((n) => /certified homes|housing/i.test(n.title))
  const pending = t.membershipPage.pending

  const steps = [
    { icon: MapTrifold, title: p.steps.choose.title, body: homePartners.length ? p.steps.choose.body.replace('{partners}', homePartners.map((x) => x.name).join(', ')) : pending },
    { icon: Handshake, title: p.steps.finance.title, body: assetLoan ? p.steps.finance.body.replace('{loan}', dataName(t, assetLoan)) : pending },
    { icon: Calculator, title: p.steps.terms.title, body: p.steps.terms.body },
  ]

  return (
    <>
      <title>{`${t.pages.property.title} · Taifa Sacco`}</title>
      <PageHero eyebrow={p.eyebrow} title={p.title} accent={p.accent} lead={p.lead} photo={photos.nyeriFarmland} photoAlt={t.aboutPage.photoAlt} photoPosition="object-[60%_center]" />

      <section aria-labelledby="how-title" className="bg-paper py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 id="how-title" className="text-[clamp(2rem,4vw,3rem)] leading-tight font-extrabold tracking-tight">
            {p.how.title} <span className="accent text-lime-ink">{p.how.accent}</span>
          </h2>
          <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-3xl border border-ink/10 bg-cream p-6">
                <div className="flex items-center gap-3">
                  <span aria-hidden className="grid size-10 place-items-center rounded-full bg-forest font-extrabold text-lime">{i + 1}</span>
                  <s.icon weight="duotone" size={28} aria-hidden className="text-lime-ink" />
                </div>
                <h3 className="mt-4 text-xl font-bold tracking-tight">{s.title}</h3>
                <p className="mt-1 text-ink/80">{s.body}</p>
              </li>
            ))}
          </ol>
          <Link to="/products#calculator" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-6 font-bold text-lime-ink transition hover:-translate-y-0.5">
            {p.calc} <ArrowRight weight="bold" size={18} aria-hidden />
          </Link>
        </div>
      </section>

      <section aria-labelledby="partners-title" className="bg-leaf py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 id="partners-title" className="text-[clamp(2rem,4vw,3rem)] leading-tight font-extrabold tracking-tight">
              {p.partners.title} <span className="accent text-lime-ink">{p.partners.accent}</span>
            </h2>
            <ul className="mt-8 space-y-4">
              {homePartners.map((x) => (
                <li key={x.name} data-property-partner className="rounded-3xl bg-paper p-6">
                  <h3 className="text-2xl font-bold tracking-tight">{x.name}</h3>
                  <p className="mt-1 text-lg text-ink/80">{x.what}</p>
                </li>
              ))}
              {related.map((n) => (
                <li key={n.title}>
                  <a href={n.source} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 rounded-3xl bg-ink p-6 text-cream transition hover:-translate-y-0.5">
                    <span>
                      <span className="block text-sm font-bold text-lime-light">{n.date ? formatNewsDate(n.date, dateLocale(lang)) : t.newsPage.undated} · {sourceHost(n.source)}</span>
                      <span className="mt-1 block text-lg font-bold">{dataName(t, n.title)}</span>
                    </span>
                    <ArrowUpRight weight="bold" size={20} aria-hidden className="shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div data-listings className="grid place-items-center rounded-[2rem] border-2 border-dashed border-lime-ink/40 bg-paper/60 p-10 text-center">
            <div>
              <HouseLine weight="duotone" size={56} aria-hidden className="mx-auto text-lime-ink" />
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight">{p.listings.title}</h2>
              <p className="mx-auto mt-2 max-w-sm text-lg text-ink/75">{p.listings.body}</p>
              <Link to="/branches" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 font-bold text-cream">
                {p.listings.cta} <ArrowRight weight="bold" size={18} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
