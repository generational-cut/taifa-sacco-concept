import { ArrowRight, Clock, DeviceMobile, MapPin, NavigationArrow, Phone, Wallet } from '@phosphor-icons/react'
import { lazy, Suspense } from 'react'
import { Link } from 'react-router'
import { PageHero } from '../components/PageHero'
import { branches } from '../data/branches'
import { useI18n } from '../i18n/context'
import { directionsUrl } from '../lib/geo'
import { contacts, telHref } from '../lib/site'

const HeadOfficeMap = lazy(() => import('../components/contact/HeadOfficeMap'))

export default function Contact() {
  const { t } = useI18n()
  const c = t.contactPage
  const hq = branches.find((b) => /head office/i.test(b.name))
  const pinned = hq && hq.lat != null && hq.lng != null ? { lat: hq.lat, lng: hq.lng } : null
  const card = 'rounded-3xl border border-ink/10 bg-paper p-6'
  const tile = 'grid size-12 place-items-center rounded-2xl bg-leaf text-lime-ink'

  return (
    <>
      <title>{`${t.pages.contact.title} · Taifa Sacco`}</title>
      <PageHero eyebrow={c.eyebrow} title={c.title} accent={c.accent} lead={c.lead} />
      <section className="bg-cream py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <article className={card}>
              <span className={tile}><Phone weight="duotone" size={24} aria-hidden /></span>
              <h2 className="mt-4 text-lg font-bold">{c.call}</h2>
              <ul className="mt-2 space-y-1">
                {contacts.phones.map((p) => (
                  <li key={p}><a href={telHref(p)} className="inline-flex min-h-11 items-center text-xl font-bold text-lime-ink underline-offset-4 hover:underline">{p}</a></li>
                ))}
              </ul>
            </article>
            <article className={card}>
              <span className={tile}><Wallet weight="duotone" size={24} aria-hidden /></span>
              <h2 className="mt-4 text-lg font-bold">{c.pay}</h2>
              <p className="mt-2 text-ink/75">{c.paybill}</p>
              <p className="text-3xl font-extrabold tracking-tight">{contacts.paybill}</p>
            </article>
            <article className={card}>
              <span className={tile}><DeviceMobile weight="duotone" size={24} aria-hidden /></span>
              <h2 className="mt-4 text-lg font-bold">{c.ussd}</h2>
              <a href={`tel:${encodeURIComponent(contacts.ussd)}`} className="mt-2 inline-flex min-h-11 items-center text-3xl font-extrabold tracking-tight text-lime-ink">{contacts.ussd}</a>
            </article>
            <article className={card}>
              <span className={tile}><Clock weight="duotone" size={24} aria-hidden /></span>
              <h2 className="mt-4 text-lg font-bold">{c.hours}</h2>
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                <dt className="text-ink/70">{c.days.weekdays}</dt><dd className="font-semibold">{contacts.hours.weekdays}</dd>
                <dt className="text-ink/70">{c.days.saturday}</dt><dd className="font-semibold">{contacts.hours.saturday}</dd>
                <dt className="text-ink/70">{c.days.sunday}</dt><dd className="font-semibold">{contacts.hours.sunday === 'closed' ? c.closed : contacts.hours.sunday}</dd>
              </dl>
            </article>
          </div>
          <article className="rounded-3xl bg-ink p-6 text-cream sm:p-8">
            <span className="grid size-12 place-items-center rounded-2xl bg-lime text-ink"><MapPin weight="duotone" size={24} aria-hidden /></span>
            <h2 className="mt-4 text-2xl font-bold tracking-tight">{c.headOffice}</h2>
            <address className="mt-2 text-lg not-italic text-cream/85">{contacts.headOffice}<br />{contacts.poBox}</address>
            {pinned && (
              <div className="mt-5">
                <Suspense fallback={<div className="h-64 rounded-2xl bg-forest-2 sm:h-80" />}>
                  <HeadOfficeMap lat={pinned.lat} lng={pinned.lng} label={`${c.headOffice}: ${contacts.headOffice}`} />
                </Suspense>
                {hq?.pin === 'approximate' && <p className="mt-2 text-sm text-cream/75">{c.approx}</p>}
              </div>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              {pinned && (
                <a href={directionsUrl(pinned)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-6 font-bold text-ink transition hover:-translate-y-0.5">
                  <NavigationArrow weight="duotone" size={18} aria-hidden /> {c.directions}
                </a>
              )}
              <Link to="/branches" className="inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] border-cream/70 px-6 font-bold text-cream transition hover:bg-cream hover:text-ink">
                {c.allBranches} <ArrowRight weight="bold" size={18} aria-hidden />
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}
