import { ArrowRight, ArrowUpRight, Newspaper } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { SectionHeading } from '../components/home/SectionHeading'
import { LoanCalculator } from '../components/loan/LoanCalculator'
import { PageHero } from '../components/PageHero'
import { iconFor, type ProductGroup } from '../components/products/catalog'
import { PhotoCard, ProductCard } from '../components/products/ProductCard'
import { productDetails } from '../data/product-details'
import { news } from '../data/news'
import { products } from '../data/products'
import { useI18n } from '../i18n/context'
import { formatNewsDate, sourceHost, dateLocale } from '../lib/news'
import { dataName } from '../i18n/names'

const sections = ['savings', 'loans', 'insurance', 'digital'] as const satisfies readonly ProductGroup[]

export default function Products() {
  const { t, lang } = useI18n()
  const p = t.productsPage
  const tags = t.home.products.tags
  // A loan rule reported in the press, shown with its source (only if it is in src/data/news).
  const shareNews = news.find((n) => /share capital/i.test(n.title))

  return (
    <>
      <title>{`${t.pages.products.title} · Taifa Sacco`}</title>
      <PageHero eyebrow={p.eyebrow} title={p.title} accent={p.accent} lead={p.lead}>
        <nav aria-label={p.jump} className="mt-8 flex flex-wrap gap-2">
          {[...sections, 'calculator' as const].map((key) => (
            <a
              key={key}
              href={`#${key}`}
              className="inline-flex min-h-11 items-center rounded-full border border-cream/30 px-4 text-sm font-semibold text-cream transition-colors hover:border-lime hover:bg-lime hover:text-ink"
            >
              {p.nav[key]}
            </a>
          ))}
        </nav>
      </PageHero>

      <section id="savings" aria-labelledby="savings-title" className="scroll-mt-24 bg-leaf py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading id="savings-title" eyebrow={p.savings.eyebrow} title={p.savings.title} accent={p.savings.accent} lead={p.savings.lead} />
          <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {products.savings.map((name, i) => (
              <PhotoCard key={name} name={name} icon={iconFor(name, 'savings')} tag={tags.savings} feature={i === 0} />
            ))}
          </ul>
        </div>
      </section>

      <section id="loans" aria-labelledby="loans-title" className="scroll-mt-24 bg-paper py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading id="loans-title" eyebrow={p.loans.eyebrow} title={p.loans.title} accent={p.loans.accent} lead={p.loans.lead} />
          {shareNews && (
            <aside className="mb-8 flex flex-col gap-3 rounded-3xl bg-ink p-6 text-cream sm:flex-row sm:items-center sm:gap-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-lime text-lime-ink">
                <Newspaper weight="duotone" size={26} aria-hidden />
              </span>
              <div className="flex-1">
                <p className="text-xs font-bold tracking-[0.16em] text-lime-light uppercase">
                  {p.inTheNews}
                  {shareNews.date && ` · ${formatNewsDate(shareNews.date, dateLocale(lang))}`}
                </p>
                <p className="mt-1 text-lg font-bold">{dataName(t, shareNews.title)}</p>
              </div>
              <a
                href={shareNews.source}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-bold text-lime-light sm:self-center"
              >
                {p.readSource} {sourceHost(shareNews.source)} <ArrowUpRight weight="bold" size={14} aria-hidden />
              </a>
            </aside>
          )}
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.loans.map((name) => (
              <ProductCard key={name} name={name} icon={iconFor(name, 'loans')} tag={tags.loans} />
            ))}
          </ul>
        </div>
      </section>

      <section id="insurance" aria-labelledby="insurance-title" className="scroll-mt-24 relative overflow-hidden bg-forest py-20 text-cream lg:py-28">
        <div aria-hidden className="absolute -top-40 -left-40 size-[34rem] rounded-full bg-forest-3/60 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading id="insurance-title" eyebrow={p.insurance.eyebrow} title={p.insurance.title} accent={p.insurance.accent} lead={p.insurance.lead} dark />
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.insurance.map((name) => (
              <ProductCard key={name} name={name} icon={iconFor(name, 'insurance')} tag={tags.insurance} dark />
            ))}
          </ul>
        </div>
      </section>

      <section id="digital" aria-labelledby="digital-title" className="scroll-mt-24 bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading id="digital-title" eyebrow={p.digital.eyebrow} title={p.digital.title} accent={p.digital.accent} lead={p.digital.lead} />
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {products.digital.map((name) => {
              const I = iconFor(name, 'digital')
              return (
                <li key={name} className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-paper p-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-lime text-lime-ink">
                    <I weight="duotone" size={24} aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs font-bold tracking-[0.14em] text-ink/65 uppercase">{tags.digital}</span>
                    <span className="block text-lg font-bold tracking-tight">{dataName(t, name)}</span>
                    <span className="block text-sm text-ink/75">{productDetails[name]?.description || t.home.products.details.ask}</span>
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section id="calculator" aria-labelledby="calculator-title" className="scroll-mt-24 relative overflow-hidden bg-forest py-20 text-cream lg:py-28">
        <div aria-hidden className="absolute -top-40 -right-40 size-[36rem] rounded-full bg-forest-3/60 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading id="calculator-title" eyebrow={p.calc.eyebrow} title={p.calc.title} accent={p.calc.accent} lead={p.calc.lead} dark />
          <LoanCalculator />
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 rounded-[2rem] bg-lime p-8 text-lime-ink sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">{p.cta.title}</h2>
              <p className="mt-2 text-lg text-lime-ink">{p.cta.body}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/branches" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-bold text-paper transition hover:-translate-y-0.5">
                {p.cta.branch} <ArrowRight weight="bold" size={18} aria-hidden />
              </Link>
              <Link to="/membership" className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-ink px-6 font-bold text-ink transition hover:bg-ink hover:text-paper">
                {p.cta.join}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
