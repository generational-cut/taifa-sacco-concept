import { ArrowRight, Phone } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { branches } from '../../data/branches'
import { useI18n } from '../../i18n/context'
import { telHref } from '../../lib/site'
import { SectionHeading } from './SectionHeading'

const pinned = branches.filter((b) => b.lat !== null && b.lng !== null) as (typeof branches[number] & { lat: number; lng: number })[]
const unpinned = branches.filter((b) => b.lat === null || b.lng === null)

// Plain equirectangular projection: fine this close to the equator.
// Extra room left and right so town labels are not clipped.
const pad = 0.12
const padX = 0.42
const minLng = Math.min(...pinned.map((b) => b.lng)) - padX
const maxLng = Math.max(...pinned.map((b) => b.lng)) + padX
const minLat = Math.min(...pinned.map((b) => b.lat)) - pad
const maxLat = Math.max(...pinned.map((b) => b.lat)) + pad
const W = 100 * (maxLng - minLng)
const H = 100 * (maxLat - minLat)
const x = (lng: number) => 100 * (lng - minLng)
const y = (lat: number) => 100 * (maxLat - lat)

const counties = Object.entries(
  branches.reduce<Record<string, number>>((acc, b) => {
    if (b.county) acc[b.county] = (acc[b.county] ?? 0) + 1
    return acc
  }, {}),
).sort((a, b) => b[1] - a[1])

// Labels that would sit on a neighbouring pin go to the left instead.
const labelLeft = (town: string) => town === 'Nyahururu'

// The new head office has no pin yet, so Nyeri town (the Nyeri branch) carries the highlight.
const isHq = (name: string) => name === 'Nyeri'

export function BranchTeaser() {
  const { t } = useI18n()
  const b = t.home.branches
  const names = counties.map(([c]) => c)
  const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} ${b.and} ${names.at(-1)}` : names[0]

  return (
    <section aria-labelledby="branches-title" className="bg-paper py-20 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading id="branches-title" eyebrow={b.eyebrow} title={b.title} accent={b.accent} lead={`${b.lead} ${list}.`} />
          <ul className="flex flex-wrap gap-2">
            {counties.map(([county, n]) => (
              <li key={county} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/10 bg-cream px-4 font-semibold">
                {county}
                <span className="grid min-w-7 place-items-center rounded-full bg-forest px-1.5 text-sm text-cream">{n}</span>
              </li>
            ))}
          </ul>
          {unpinned.length > 0 && (
            <ul className="mt-6 space-y-2 text-ink/80">
              {unpinned.map((u) => (
                <li key={u.name}>
                  <strong className="text-ink">{u.name}</strong>: {b.noPin}{' '}
                  <a href={telHref(u.phone)} className="inline-flex min-h-11 items-center gap-1 font-semibold text-lime-ink underline underline-offset-4">
                    <Phone weight="duotone" size={16} aria-hidden /> {u.phone}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <Link
            to="/branches?nearest=1"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-bold text-paper transition hover:-translate-y-0.5 hover:bg-forest"
          >
            {b.cta} <ArrowRight weight="bold" size={18} aria-hidden />
          </Link>
        </div>

        <figure className="relative overflow-hidden rounded-[1.75rem] bg-forest p-6 shadow-[0_30px_60px_-20px_rgb(14_19_13/0.35)] sm:p-8">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={b.mapLabel} className="mx-auto max-h-[34rem] w-full">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M10 0H0V10" fill="none" stroke="#F4F2E9" strokeOpacity="0.07" strokeWidth="0.4" />
              </pattern>
            </defs>
            <rect width={W} height={H} fill="url(#grid)" />
            {pinned.map((p) => {
              const hq = isHq(p.name)
              return (
                <g key={p.name} transform={`translate(${x(p.lng)} ${y(p.lat)})`}>
                  <title>{`${p.name}, ${p.county}`}</title>
                  {hq && <circle r="6" fill="#94C54B" fillOpacity="0.18" />}
                  <circle r={hq ? 2.8 : 1.9} fill={hq ? '#94C54B' : '#F4F2E9'} stroke="#0B0E09" strokeWidth="0.6" />
                  {(hq || p.name === 'Nairobi' || p.name === 'Nanyuki' || p.name === 'Nyahururu') && (
                    <text x={labelLeft(p.town) ? -4 : 4} y="1.8" className="text-[6.5px] lg:text-[4px]" fill="#F4F2E9" fontWeight="600" textAnchor={labelLeft(p.town) ? 'end' : 'start'}>
                      {p.town}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>
          <figcaption className="mt-4 text-sm text-cream/75">{b.approx}</figcaption>
        </figure>
      </div>
    </section>
  )
}
