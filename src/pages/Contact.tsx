import { ArrowRight, Clock, DeviceMobile, MapPin, NavigationArrow, Phone, Wallet } from '@phosphor-icons/react'
import { lazy, Suspense } from 'react'
import { Link } from 'react-router'
import { PageHero } from '../components/PageHero'
import { branches } from '../data/branches'
import { useI18n } from '../i18n/context'
import { addressLine, branchDirections, headOffice, headOfficePlace } from '../lib/branches'
import { contacts, telHref } from '../lib/site'

const HeadOfficeMap = lazy(() => import('../components/contact/HeadOfficeMap'))

export default function Contact() {
  const { t, lang } = useI18n()
  const c = t.contactPage
  // The new head office has no pin yet; the map shows the Nyeri branch in town.
  const nyeri = branches.find((b) => b.name === 'Nyeri')
  const pinned = nyeri && nyeri.lat != null && nyeri.lng != null ? { ...nyeri, lat: nyeri.lat, lng: nyeri.lng } : null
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
            <span className="grid size-12 place-items-center rounded-2xl bg-lime text-lime-ink"><MapPin weight="duotone" size={24} aria-hidden /></span>
            <h2 className="mt-4 text-2xl font-bold tracking-tight">{c.headOffice}</h2>
            <p className="mt-2 text-lg text-cream/85">{headOfficePlace(t.util.hqPlace, lang)}</p>
            {headOffice?.phone && (
              <a href={telHref(headOffice.phone)} className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-6 font-bold text-lime-ink transition hover:-translate-y-0.5">
                <Phone weight="duotone" size={18} aria-hidden /> {c.hqDirections}: {headOffice.phone}
              </a>
            )}
            <p className="mt-4 text-sm text-cream/75">
              {c.postal}: {contacts.poBox}
            </p>
            {pinned && (
              <div className="mt-6 border-t border-cream/15 pt-6">
                <h3 className="text-lg font-bold">{c.nyeriBranch}</h3>
                <address className="mt-1 not-italic text-cream/85">{[addressLine(pinned), pinned.town].filter(Boolean).join(', ')}</address>
                <div className="mt-4">
                  <Suspense fallback={<div className="h-64 rounded-2xl bg-forest-2 sm:h-80" />}>
                    <HeadOfficeMap lat={pinned.lat} lng={pinned.lng} label={`${c.nyeriBranch}: ${addressLine(pinned)}`} />
                  </Suspense>
                  {pinned.pinQuality !== 'exact' && <p className="mt-2 text-sm text-cream/75">{c.approx}</p>}
                </div>
              </div>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              {pinned && (
                <a href={branchDirections(pinned)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-6 font-bold text-lime-ink transition hover:-translate-y-0.5">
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
