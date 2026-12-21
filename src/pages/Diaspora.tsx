import { ArrowRight, ArrowUpRight, Clock, Globe, Phone } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { PageHero } from '../components/PageHero'
import { iconFor } from '../components/products/catalog'
import { branches } from '../data/branches'
import { news } from '../data/news'
import { partners } from '../data/partners'
import { products } from '../data/products'
import { useI18n } from '../i18n/context'
import { dateLocale, formatNewsDate, sourceHost } from '../lib/news'
import { photos } from '../lib/photos'
import { contacts, intlPhone, telHref } from '../lib/site'
import { dataName } from '../i18n/names'

// Channels a member abroad can use, from products.digital. What each does comes from partners.ts where
// it says, otherwise the channel name stands alone.
const remote = /internet|pesalink|paybill|m-taifa|visa/i
const partnerFor = (channel: string) =>
  partners.find((p) => {
    const key = /m-?pesa/i.test(p.name) ? 'paybill' : p.name.split(' ').at(-1)!.toLowerCase()
    return channel.toLowerCase().includes(key)
  })

export default function Diaspora() {
  const { t, lang } = useI18n()
  const d = t.diasporaPage
  const hq = branches.find((b) => /head office/i.test(b.name))
  const deskPhone = hq?.phone ?? contacts.phones[0]
  const channels = products.digital.filter((c) => remote.test(c))
  const homes = news.find((n) => /certified homes/i.test(n.title))

  return (
    <>
      <title>{`${t.pages.diaspora.title} · Taifa Sacco`}</title>
      <PageHero eyebrow={d.eyebrow} title={d.title} accent={d.accent} lead={d.lead} photo={photos.mountKenya} photoAlt={d.photoAlt} />

      <section aria-labelledby="channels-title" className="bg-leaf py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 id="channels-title" className="text-[clamp(2rem,4vw,3rem)] leading-tight font-extrabold tracking-tight">
            {d.channels.title} <span className="accent text-lime-ink">{d.channels.accent}</span>
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {channels.map((c) => {
              const Icon = iconFor(c, 'digital')
              const what = partnerFor(c)?.what
              return (
                <li key={c} data-channel className="rounded-3xl bg-paper p-6">
                  <span className="grid size-12 place-items-center rounded-2xl bg-lime text-lime-ink">
                    <Icon weight="duotone" size={24} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-xl font-bold tracking-tight">{dataName(t, c)}</h3>
                  {what && what !== c && <p className="mt-1 text-ink/75">{what}</p>}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps-title" className="bg-forest py-16 text-cream lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 id="steps-title" className="text-[clamp(2rem,4vw,3rem)] leading-tight font-extrabold tracking-tight">
              {d.steps.title} <span className="accent text-lime-light">{d.steps.accent}</span>
            </h2>
            <ol className="mt-8 space-y-4">
              {d.steps.items.map((s, i) => (
                <li key={s.title} className="flex gap-4 rounded-3xl bg-forest-2 p-5">
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-lime font-extrabold text-lime-ink">{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-bold">{s.title}</h3>
                    <p className="mt-1 text-cream/80">{s.body.replace('{paybill}', contacts.paybill)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside aria-labelledby="desk-title" className="self-start rounded-[2rem] bg-lime p-7 text-lime-ink sm:p-10">
            <Globe weight="duotone" size={36} aria-hidden />
            <h2 id="desk-title" className="mt-3 text-3xl font-extrabold tracking-tight">{d.desk.title}</h2>
            <p className="mt-2 text-lg">{d.desk.body}</p>
            <a href={telHref(deskPhone)} className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-lg font-bold text-cream transition hover:-translate-y-0.5">
              <Phone weight="duotone" size={20} aria-hidden /> {intlPhone(deskPhone)}
            </a>
            <p className="mt-2 text-sm font-semibold">{d.desk.line}</p>
            <p className="mt-6 flex items-start gap-2">
              <Clock weight="duotone" size={20} aria-hidden className="mt-0.5 shrink-0" />
              <span>
                {d.desk.hours} {contacts.hours.weekdays} · {d.desk.sat} {contacts.hours.saturday} <strong>{d.desk.eat}</strong>
              </span>
            </p>
          </aside>
        </div>
      </section>

      {homes && (
        <section aria-labelledby="home-title" className="bg-cream py-16 lg:py-20">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 id="home-title" className="text-3xl font-extrabold tracking-tight">{d.home.title}</h2>
              <p className="mt-2 max-w-2xl text-lg text-ink/80">
                {dataName(t, homes.title)}
                {homes.date && ` · ${formatNewsDate(homes.date, dateLocale(lang))}`}.{' '}
                <a href={homes.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-bold text-lime-ink underline underline-offset-4">
                  {sourceHost(homes.source)} <ArrowUpRight size={14} weight="bold" aria-hidden />
                </a>
              </p>
            </div>
            <Link to="/property" className="inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-forest px-6 font-bold text-cream transition hover:-translate-y-0.5 lg:self-auto">
              {d.home.cta} <ArrowRight weight="bold" size={18} aria-hidden />
            </Link>
          </div>
        </section>
      )}
    </>
  )
}
