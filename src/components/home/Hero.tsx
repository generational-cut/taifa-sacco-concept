import { ArrowRight, Bank, DeviceMobile, Gift, MapPin, Plant, Storefront, Student, SunHorizon, UsersThree, type Icon } from '@phosphor-icons/react'
import { useState } from 'react'
import { Link } from 'react-router'
import { stats } from '../../data/stats'
import { useI18n } from '../../i18n/context'
import { seasons, type SeasonKey } from '../../lib/home'
import { photos } from '../../lib/photos'
import { contacts } from '../../lib/site'

const seasonIcons: Record<SeasonKey, Icon> = {
  planting: Plant,
  school: Student,
  harvest: SunHorizon,
  business: Storefront,
  festive: Gift,
}

/** "Seasons change, our commitment doesn't" -> ["Seasons change.", "Our commitment doesn't."] */
function splitPromise(promise: string): [string, string] {
  const [first, ...rest] = promise.split(',')
  const second = rest.join(',').trim()
  return [`${first.trim()}.`, `${second.charAt(0).toUpperCase()}${second.slice(1)}.`]
}

const stat = (label: string) => stats.find((s) => s.label === label)

export function Hero() {
  const { t, lang } = useI18n()
  const [active, setActive] = useState<SeasonKey>('planting')
  const season = seasons.find((s) => s.key === active)!
  const SeasonIcon = seasonIcons[active]

  const founded = stat('Founded')?.value
  const members = stat('Active members')
  const centres = stat('Service centres')

  // English uses the promise straight from src/data; Kiswahili uses its translation.
  const [lead, accent] = lang === 'en' && contacts.promise.includes(',') ? splitPromise(contacts.promise) : [t.home.heroTitle.lead, t.home.heroTitle.accent]

  const floats = [
    members && { icon: UsersThree, value: members.value, label: t.statLabels[members.label] ?? members.label },
    { icon: DeviceMobile, value: `${t.util.paybill} ${contacts.paybill}`, label: t.home.paybillHint },
    centres && { icon: Bank, value: centres.value, label: t.statLabels[centres.label] ?? centres.label },
  ].filter(Boolean) as { icon: Icon; value: string; label: string }[]

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-6.75rem)] overflow-hidden bg-forest text-cream"
    >
      <img
        src={photos.mountKenya.src}
        srcSet={photos.mountKenya.srcSet}
        sizes="100vw"
        alt="The rocky peaks of Mount Kenya glowing gold at sunrise above the clouds"
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover object-[22%_35%] lg:object-[30%_50%]"
      />
      {/* Phone: photo on top fading into forest. Desktop: forest from the right, the peak stays clear on the left. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(15_42_22/0.1)_0%,rgb(15_42_22/0.5)_18%,rgb(15_42_22/0.9)_32%,#0F2A16_48%)] lg:bg-[linear-gradient(270deg,#0F2A16_0%,rgb(15_42_22/0.94)_40%,rgb(15_42_22/0.35)_65%,rgb(15_42_22/0.1)_100%)]"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-end px-4 pt-[30svh] pb-14 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-12 lg:py-16">
        {/* Stat cards over the peak (desktop) */}
        <ul className="hidden self-end lg:flex lg:flex-col lg:items-start lg:gap-3">
          {floats.map(({ icon: I, value, label }, i) => (
            <li
              key={label}
              className="bob flex items-center gap-3 rounded-2xl border border-cream/15 bg-forest/70 px-4 py-3 shadow-2xl backdrop-blur-md"
              style={{ animationDelay: `${i * -2}s`, marginLeft: `${[0, 3, 1][i] ?? 0}rem` }}
            >
              <span className="grid size-10 place-items-center rounded-xl bg-lime text-ink">
                <I weight="duotone" size={22} aria-hidden />
              </span>
              <span>
                <span className="block text-base font-bold">{value}</span>
                <span className="block text-sm text-cream/80">{label}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="rise max-w-2xl lg:col-start-2 lg:justify-self-end">
          {founded && (
            <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] text-lime-light uppercase">
              <span aria-hidden className="size-2 rounded-full bg-lime" />
              {t.home.since} {founded}
            </p>
          )}
          <h1 id="hero-title" className="mt-5 text-[clamp(2.5rem,5vw,4.5rem)] leading-[1] font-extrabold tracking-[-0.035em] text-balance">
            {lead} <span className="accent text-[1.06em] text-lime-light">{accent}</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-cream/85">{t.home.lead}</p>

          <div role="group" aria-label={t.home.seasonsLabel} className="mt-7 flex flex-wrap gap-2">
            {seasons.map(({ key }) => {
              const I = seasonIcons[key]
              const on = key === active
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(key)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${
                    on ? 'border-lime bg-lime text-ink' : 'border-cream/30 text-cream hover:border-cream/60 hover:bg-cream/10'
                  }`}
                >
                  <I weight={on ? 'fill' : 'duotone'} size={17} aria-hidden />
                  {t.home.seasons[key].label}
                </button>
              )
            })}
          </div>

          <div aria-live="polite" className="mt-4 flex gap-4 rounded-2xl bg-paper p-5 text-ink shadow-2xl">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-tint text-lime-ink">
              <SeasonIcon weight="duotone" size={26} aria-hidden />
            </span>
            <div>
              <p className="font-bold">{t.home.seasons[active].title}</p>
              <p className="mt-1 text-sm text-ink/70">{t.home.suggested}:</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {season.products.map((p) => (
                  <li key={p.name}>
                    <Link to="/products" className="inline-flex min-h-9 items-center rounded-full bg-tint px-3 text-sm font-semibold text-lime-ink hover:bg-lime-light">
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/membership"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-6 font-bold text-ink shadow-[0_10px_24px_-8px_rgb(155_197_61/0.7)] transition hover:-translate-y-0.5 hover:bg-lime-light"
            >
              {t.becomeMember} <ArrowRight weight="bold" size={18} aria-hidden />
            </Link>
            <Link
              to="/branches"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] border-cream/70 px-6 font-bold text-cream transition hover:bg-cream hover:text-forest"
            >
              <MapPin weight="duotone" size={18} aria-hidden /> {t.home.findBranch}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
