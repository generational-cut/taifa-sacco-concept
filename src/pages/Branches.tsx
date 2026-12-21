import { CaretRight, Crosshair, MagnifyingGlass, MapTrifold, Phone } from '@phosphor-icons/react'
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { BranchCard, OpenBadge } from '../components/branches/BranchCard'
import { branchPhone, callsHeadOffice, isApprox, isHeadOffice, isPinned, placeLine, type PinnedBranch, type RouteState } from '../components/branches/types'
import { branches } from '../data/branches'
import type { Branch } from '../data/types'
import { useI18n } from '../i18n/context'
import { fill } from '../lib/fmt'
import { COARSE_METRES, drivingRoute, formatKm, getPosition, haversineKm, nearest, type LatLng, type LocationError, type Position } from '../lib/geo'
import { nairobiNow, openStatus, weekSchedule } from '../lib/hours'
import { contacts, telHref } from '../lib/site'
import { dataName } from '../i18n/names'

const pinned = branches.filter(isPinned)
const schedule = weekSchedule(contacts.hours)

/** Current Nairobi day and minute, refreshed every minute. */
function useNairobiNow() {
  const [now, setNow] = useState(() => nairobiNow())
  useEffect(() => {
    const id = window.setInterval(() => setNow(nairobiNow()), 60_000)
    return () => window.clearInterval(id)
  }, [])
  return now
}

type NearestState = { status: 'idle' } | { status: 'locating' } | { status: 'found'; branch: Branch; km: number } | { status: 'error'; reason: LocationError }

// Leaflet (about 45 KB gzipped) loads only when the map is wanted: it nears the screen, a branch is picked,
// or "Nearest branch" is pressed. The list, search and call buttons work before it arrives.
const BranchMap = lazy(() => import('../components/branches/BranchMap'))

export default function Branches() {
  const { t } = useI18n()
  const p = t.branchesPage
  const now = useNairobiNow()
  const status = openStatus(schedule, now)

  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Branch | null>(null)
  const [you, setYou] = useState<Position | null>(null)
  const [routes, setRoutes] = useState<Record<string, RouteState>>({})
  const [near, setNear] = useState<NearestState>({ status: 'idle' })
  const mapRef = useRef<HTMLDivElement>(null)
  const [wantMap, setWantMap] = useState(() => !('IntersectionObserver' in window))
  useEffect(() => {
    const el = mapRef.current
    if (wantMap || !el) return
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setWantMap(true), { rootMargin: '300px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [wantMap])
  const [params, setParams] = useSearchParams()

  const counties = useMemo(() => {
    const groups = new Map<string, Branch[]>()
    for (const b of branches) {
      const key = b.county || p.countyUnknown
      groups.set(key, [...(groups.get(key) ?? []), b])
    }
    return [...groups.entries()]
      .map(([county, list]) => [county, list.sort((a, b) => Number(isHeadOffice(b)) - Number(isHeadOffice(a)) || a.name.localeCompare(b.name))] as const)
      .sort((a, b) => (a[0] === p.countyUnknown ? 1 : b[0] === p.countyUnknown ? -1 : b[1].length - a[1].length))
  }, [p.countyUnknown])

  const q = query.trim().toLowerCase()
  const filtered = counties
    .map(([county, list]) => [county, list.filter((b) => !q || [b.name, b.town, b.county, b.building, b.street, county].some((s) => s.toLowerCase().includes(q)))] as const)
    .filter(([, list]) => list.length > 0)

  const countyNames = counties.filter(([c]) => c !== p.countyUnknown).map(([c]) => c)
  const countyList = countyNames.length > 1 ? `${countyNames.slice(0, -1).join(', ')} ${p.and} ${countyNames.at(-1)}` : countyNames[0]

  // Location is asked for only after a tap, and remembered for the visit.
  const ensurePosition = useCallback(async (): Promise<Position | LocationError> => {
    if (you) return you
    try {
      const pos = await getPosition()
      setYou(pos)
      return pos
    } catch (e) {
      return e as LocationError
    }
  }, [you])

  const measure = useCallback(
    async (b: PinnedBranch, known?: LatLng) => {
      setRoutes((r) => ({ ...r, [b.name]: { status: known || you ? 'measuring' : 'locating' } }))
      const pos = known ?? (await ensurePosition())
      if (typeof pos === 'string') {
        setRoutes((r) => ({ ...r, [b.name]: { status: 'error', reason: pos } }))
        return
      }
      setRoutes((r) => ({ ...r, [b.name]: { status: 'measuring' } }))
      try {
        const { km, minutes } = await drivingRoute(pos, b)
        setRoutes((r) => ({ ...r, [b.name]: { status: 'drive', km, minutes } }))
      } catch {
        // OSRM down or unreachable: fall back to a straight-line distance.
        setRoutes((r) => ({ ...r, [b.name]: { status: 'straight', km: haversineKm(pos, b) } }))
      }
    },
    [ensurePosition, you],
  )

  const select = useCallback((b: Branch, scroll = false) => {
    setSelected(b)
    setWantMap(true)
    if (scroll && !window.matchMedia('(min-width: 1024px)').matches) {
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      mapRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
    }
  }, [])

  const findNearest = useCallback(async () => {
    setNear({ status: 'locating' })
    const pos = await ensurePosition()
    if (typeof pos === 'string') return setNear({ status: 'error', reason: pos })
    const hit = nearest(pos, pinned)
    if (!hit) return setNear({ status: 'idle' })
    setNear({ status: 'found', branch: hit.place, km: hit.km })
    select(hit.place, true)
    void measure(hit.place, pos)
  }, [ensurePosition, measure, select])

  // /branches?nearest=1 (from the phone action bar) runs the nearest-branch search once.
  const ranNearest = useRef(false)
  useEffect(() => {
    if (params.get('nearest') !== '1' || ranNearest.current) return
    ranNearest.current = true
    setParams({}, { replace: true })
    void findNearest()
  }, [params, setParams, findNearest])

  // /branches?branch=Karatina (from Ask Taifa) opens that branch's card.
  useEffect(() => {
    const name = params.get('branch')
    if (!name) return
    const b = branches.find((x) => x.name === name)
    setParams({}, { replace: true })
    if (!b) return
    // After the map has laid out. Not cancelled on cleanup: clearing the param re-runs this effect.
    requestAnimationFrame(() => select(b, true))
  }, [params, setParams, select])

  const selectedPinned = selected && isPinned(selected) ? selected : null
  const coarse = Boolean(you && you.accuracy > COARSE_METRES)

  return (
    <>
      <title>{`${t.pages.branches.title} · Taifa Sacco`}</title>

      <section className="relative overflow-hidden bg-gradient-to-br from-forest via-forest-2 to-forest-3 text-cream">
        <div aria-hidden className="absolute -right-32 -bottom-48 size-[30rem] rounded-full border-[3px] border-lime/25" />
        <div aria-hidden className="absolute -right-10 -bottom-28 size-[18rem] rounded-full border-[3px] border-lime/40" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] text-lime-light uppercase">
            <span aria-hidden className="size-2 rounded-full bg-red" />
            {p.eyebrow}
          </p>
          <h1 className="mt-4 text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.02] font-extrabold tracking-[-0.035em]">
            {t.pages.branches.title} <span className="accent text-[1.06em] text-lime-light">{p.accent}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-cream/85">{fill(p.lead, { n: branches.length, counties: countyList })}</p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={findNearest}
              disabled={near.status === 'locating'}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-6 font-bold text-lime-ink shadow-[0_10px_24px_-8px_rgb(148_197_75/0.7)] transition hover:-translate-y-0.5 hover:bg-lime-light disabled:opacity-70"
            >
              <Crosshair weight="duotone" size={20} aria-hidden />
              {p.nearest}
            </button>
            <OpenBadge status={status} today={now.day} />
          </div>
          <p role="status" aria-live="polite" className="mt-4 max-w-2xl text-cream/90 empty:hidden">
            {near.status === 'locating' && p.locating}
            {near.status === 'found' &&
              fill(isApprox(near.branch) ? p.nearestFoundTown : p.nearestFound, { name: near.branch.name, town: near.branch.town, km: formatKm(near.km) })}
            {near.status === 'found' && coarse && ` ${p.coarse}`}
            {near.status === 'error' && (near.reason === 'denied' ? p.denied : p.unavailable)}
          </p>
        </div>
      </section>

      <section className="bg-paper py-8 lg:py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
          {/* Map and card: after the list on phones, right-hand side on desktop. */}
          <div ref={mapRef} data-branch-map className="order-2 scroll-mt-28">
            {/* isolate: keeps Leaflet's z-indexes below the sticky header. */}
            <div className="relative isolate">
              <div className={`${selected ? 'h-[38svh] min-h-64' : 'h-[58svh] min-h-80'} overflow-hidden rounded-3xl border border-ink/10 shadow-[0_30px_60px_-30px_rgb(14_19_13/0.35)] transition-[height] duration-300 lg:h-[46rem]`}>
                {wantMap ? (
                  <Suspense fallback={<MapWaiting label={p.mapLoading} />}>
                    <BranchMap branches={pinned} selected={selectedPinned} onSelect={(b) => select(b)} you={you} youLabel={p.you} label={p.mapLabel} />
                  </Suspense>
                ) : (
                  <MapWaiting label={p.showMap} onShow={() => setWantMap(true)} />
                )}
              </div>
              {selected && (
                <div className="mt-4 lg:absolute lg:top-4 lg:right-4 lg:z-[1000] lg:mt-0 lg:max-h-[calc(100%-2rem)] lg:w-[25rem] lg:overflow-y-auto lg:rounded-3xl">
                  <BranchCard
                    branch={selected}
                    status={status}
                    today={now.day}
                    route={routes[selected.name]}
                    coarse={coarse}
                    onMeasure={() => selectedPinned && measure(selectedPinned)}
                    onClose={() => setSelected(null)}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="order-1 lg:h-[46rem] lg:overflow-y-auto lg:pr-2">
            <label htmlFor="branch-search" className="text-sm font-bold">
              {p.searchLabel}
            </label>
            <div className="mt-2 flex min-h-13 items-center gap-3 rounded-full border-[1.5px] border-ink/15 bg-paper px-5 focus-within:border-lime-ink">
              <MagnifyingGlass size={20} aria-hidden className="shrink-0 text-ink/60" />
              <input
                id="branch-search"
                type="search"
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={p.searchPlaceholder}
                className="min-h-12 w-full bg-transparent text-base outline-none placeholder:text-ink/55"
              />
            </div>

            <p role="status" className="sr-only">
              {q ? p.count(filtered.reduce((n, [, list]) => n + list.length, 0)) : ''}
            </p>
            <div className="mt-6 space-y-7">
              {filtered.length === 0 && (
                <p className="rounded-2xl bg-cream p-5">
                  {fill(p.noResults, { q: query.trim(), phone: contacts.phones[0] })}
                </p>
              )}
              {filtered.map(([county, list]) => (
                <section key={county} aria-labelledby={`county-${county.replace(/\W+/g, '-')}`}>
                  <h2 id={`county-${county.replace(/\W+/g, '-')}`} className="mb-3 flex items-baseline justify-between text-sm font-bold tracking-[0.14em] text-lime-ink uppercase">
                    {county}
                    <span className="text-xs font-semibold tracking-normal text-ink/65 normal-case">{p.count(list.length)}</span>
                  </h2>
                  <ul className="space-y-2">
                    {list.map((b) => {
                      const on = selected?.name === b.name
                      const hq = isHeadOffice(b)
                      const phone = branchPhone(b)
                      const where = placeLine(b, (s) => dataName(t, s)) || (b.town !== b.name ? b.town : '')
                      const reach = callsHeadOffice(b) ? p.card.callHeadOffice : phone
                      const sub = hq ? [p.card.headOffice, phone] : isPinned(b) ? [where, reach] : [where, p.card.callForDirections]
                      return (
                        <li key={b.name} className={`flex items-stretch overflow-hidden rounded-2xl border transition ${on ? 'border-forest bg-forest text-cream' : hq ? 'border-ink/10 bg-leaf' : 'border-ink/10 bg-paper hover:border-lime-ink'}`}>
                          <button type="button" aria-pressed={on} onClick={() => select(b, true)} className="flex min-h-16 flex-1 items-center gap-3 px-4 py-3 text-left">
                            <span className="flex-1">
                              <span className="block font-bold">{b.name}</span>
                              <span className={`block text-sm ${on ? 'text-cream/80' : 'text-ink/70'}`}>
                                {sub.filter(Boolean).join(' · ')}
                              </span>
                            </span>
                            <CaretRight size={16} weight="bold" aria-hidden className={on ? 'text-lime' : 'text-ink/40'} />
                          </button>
                          <a
                            href={telHref(phone)}
                            className={`grid w-14 shrink-0 place-items-center border-l ${on ? 'border-cream/15 text-lime hover:bg-forest-3' : 'border-ink/10 text-lime-ink hover:bg-leaf'}`}
                          >
                            <Phone weight="duotone" size={20} aria-hidden />
                            <span className="sr-only">
                              {callsHeadOffice(b) ? `${p.card.callHeadOffice} (${b.name})` : `${p.card.call} ${b.name}`}, {phone}
                            </span>
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

/** Holds the map's place until Leaflet arrives; a button loads it straight away. */
function MapWaiting({ label, onShow }: { label: string; onShow?: () => void }) {
  return (
    <div className="grid size-full place-items-center bg-tint">
      {onShow ? (
        <button type="button" onClick={onShow} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 font-bold text-cream transition hover:bg-forest-3">
          <MapTrifold weight="duotone" size={20} aria-hidden /> {label}
        </button>
      ) : (
        <p role="status" className="inline-flex items-center gap-2 font-semibold text-ink/75">
          <MapTrifold weight="duotone" size={20} aria-hidden /> {label}
        </p>
      )}
    </div>
  )
}
