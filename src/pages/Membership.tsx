import { ArrowRight, ArrowUpRight, Check, FileText, MapPin, Newspaper, Phone, Wallet } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { SectionHeading } from '../components/home/SectionHeading'
import { PageHero } from '../components/PageHero'
import { news } from '../data/news'
import { useI18n } from '../i18n/context'
import { membership } from '../lib/membership'
import { formatNewsDate, sourceHost, dateLocale } from '../lib/news'
import { contacts, telHref } from '../lib/site'
import { dataName } from '../i18n/names'

function Pending({ text, dark = false }: { text: string; dark?: boolean }) {
  return <p className={`rounded-2xl border border-dashed px-5 py-4 text-lg ${dark ? 'border-cream/30 text-cream/85' : 'border-ink/25 text-ink/75'}`}>{text}</p>
}

export default function Membership() {
  const { t, lang } = useI18n()
  const m = t.membershipPage
  const shareNews = news.find((n) => /share capital/i.test(n.title))
  const phone = contacts.phones[0]

  return (
    <>
      <title>{`${t.pages.membership.title} · Taifa Sacco`}</title>
      <PageHero eyebrow={m.eyebrow} title={m.title} accent={m.accent} lead={m.lead}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/branches?nearest=1" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-6 font-bold text-lime-ink transition hover:-translate-y-0.5 hover:bg-lime-light">
            <MapPin weight="duotone" size={18} aria-hidden /> {m.steps.visit.cta}
          </Link>
          {phone && (
            <a href={telHref(phone)} className="inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] border-cream/70 px-6 font-bold text-cream transition hover:bg-cream hover:text-ink">
              <Phone weight="duotone" size={18} aria-hidden /> {m.cta.call} {phone}
            </a>
          )}
        </div>
      </PageHero>

      {/* Who can join, and why */}
      <section aria-labelledby="who-title" className="bg-leaf py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="who-title" eyebrow={m.who.eyebrow} title={m.who.title} accent={m.who.accent} />
            {membership?.whoCanJoin.length ? (
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {membership.whoCanJoin.map((who) => (
                  <li key={who} className="flex items-start gap-3 rounded-2xl bg-paper p-4 font-semibold">
                    <Check weight="bold" size={18} aria-hidden className="mt-1 shrink-0 text-lime-ink" />
                    {dataName(t, who)}
                  </li>
                ))}
              </ul>
            ) : (
              <Pending text={m.pending} />
            )}
          </div>
          <div>
            <SectionHeading id="why-title" eyebrow={m.why.eyebrow} title={m.why.title} accent={m.why.accent} />
            {membership?.benefits.length ? (
              <ul className="space-y-2.5">
                {membership.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 rounded-2xl bg-ink p-4 font-semibold text-cream">
                    <Check weight="bold" size={18} aria-hidden className="mt-1 shrink-0 text-lime" />
                    {dataName(t, b)}
                  </li>
                ))}
              </ul>
            ) : (
              <Pending text={m.pending} />
            )}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section aria-labelledby="steps-title" className="relative overflow-hidden bg-forest py-20 text-cream lg:py-28">
        <div aria-hidden className="absolute -top-40 -right-40 size-[34rem] rounded-full bg-forest-3/60 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading id="steps-title" eyebrow={m.steps.eyebrow} title={m.steps.title} accent={m.steps.accent} dark />
          {membership?.steps.length ? (
            <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {membership.steps.map((step, i) => (
                <li key={step} className="rounded-3xl border border-cream/12 bg-forest-2 p-6">
                  <span className="accent text-5xl leading-none text-lime">{i + 1}</span>
                  <p className="mt-4 text-lg font-semibold">{step}</p>
                </li>
              ))}
            </ol>
          ) : (
            <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                { icon: MapPin, ...m.steps.visit, extra: <Link to="/branches?nearest=1" className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-lime-light">{m.steps.visit.cta} <ArrowRight weight="bold" size={16} aria-hidden /></Link> },
                { icon: FileText, ...m.steps.bring, extra: <a href="#docs-title" className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-lime-light">{m.docs.title} {m.docs.accent.replace(/\.$/, '')} <ArrowRight weight="bold" size={16} aria-hidden /></a> },
                { icon: Wallet, ...m.steps.save, body: `${m.steps.save.body} ${contacts.paybill}.`, extra: null },
              ].map(({ icon: I, title, body, extra }, i) => (
                <li key={title} className="flex flex-col rounded-3xl border border-cream/12 bg-forest-2 p-6">
                  <div className="flex items-center justify-between">
                    <span className="accent text-5xl leading-none text-lime">{i + 1}</span>
                    <span className="grid size-12 place-items-center rounded-2xl bg-lime text-lime-ink">
                      <I weight="duotone" size={24} aria-hidden />
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold tracking-tight">{title}</h3>
                  <p className="mt-2 text-cream/80">{body}</p>
                  {extra}
                </li>
              ))}
            </ol>
          )}

          <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-3xl bg-paper p-6 text-ink">
              <h3 className="text-xs font-bold tracking-[0.16em] text-lime-ink uppercase">{m.fees}</h3>
              {membership?.fees.length ? (
                <dl className="mt-3 divide-y divide-ink/10">
                  {membership.fees.map((f) => (
                    <div key={f.label} className="flex justify-between gap-4 py-2.5">
                      <dt>{f.label}</dt>
                      <dd className="font-bold">{f.amount}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-3 text-lg font-semibold">{m.pending}</p>
              )}
            </div>
            {shareNews && (
              <div className="rounded-3xl bg-lime p-6 text-lime-ink">
                <p className="flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-lime-ink uppercase">
                  <Newspaper weight="duotone" size={18} aria-hidden /> {m.latest}
                  {shareNews.date && ` · ${formatNewsDate(shareNews.date, dateLocale(lang))}`}
                </p>
                <p className="mt-2 text-xl font-bold tracking-tight">{dataName(t, shareNews.title)}</p>
                <a href={shareNews.source} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-lime-ink underline underline-offset-2">
                  {m.source}: {sourceHost(shareNews.source)} <ArrowUpRight weight="bold" size={14} aria-hidden />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Documents */}
      <section aria-labelledby="docs-title" className="scroll-mt-24 bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading id="docs-title" eyebrow={m.docs.eyebrow} title={m.docs.title} accent={m.docs.accent} />
          {membership?.documents.length ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {membership.documents.map((d) => (
                <article key={d.group} className="rounded-3xl border border-ink/10 bg-paper p-6">
                  <span className="grid size-12 place-items-center rounded-2xl bg-lime text-lime-ink">
                    <FileText weight="duotone" size={24} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{dataName(t, d.group)}</h3>
                  <ul className="mt-2 space-y-1.5 text-ink/80">
                    {d.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-lime-ink" />
                        {dataName(t, item)}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ) : (
            <Pending text={m.pending} />
          )}
          {membership && (
            <p className="mt-6 flex flex-wrap items-center gap-x-4 text-sm text-ink/70">
              <span>{m.source}:</span>
              {(membership.sources ?? [membership.source]).map((url) => (
                <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-semibold text-lime-ink underline underline-offset-2">
                  {sourceHost(url)}
                  {new URL(url).pathname.replace(/\/$/, '')} <ArrowUpRight weight="bold" size={13} aria-hidden />
                </a>
              ))}
            </p>
          )}

          <div className="mt-14 flex flex-col gap-6 rounded-[2rem] bg-ink p-8 text-cream sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">{m.cta.title}</h2>
              <p className="mt-2 text-lg text-cream/80">{m.cta.body}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/branches" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-6 font-bold text-lime-ink transition hover:-translate-y-0.5">
                {m.cta.branch} <ArrowRight weight="bold" size={18} aria-hidden />
              </Link>
              {phone && (
                <a href={telHref(phone)} className="inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] border-cream/70 px-6 font-bold text-cream transition hover:bg-cream hover:text-ink">
                  <Phone weight="duotone" size={18} aria-hidden /> {m.cta.call} {phone}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
