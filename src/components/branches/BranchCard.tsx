import { ArrowSquareOut, Clock, MapTrifold, NavigationArrow, Phone, SealWarning, Target, X } from '@phosphor-icons/react'
import type { Branch } from '../../data/types'
import { useI18n } from '../../i18n/context'
import { fill } from '../../lib/fmt'
import { formatKm } from '../../lib/geo'
import { hhmm, type OpenStatus } from '../../lib/hours'
import { headOfficePlace } from '../../lib/branches'
import { contacts, telHref } from '../../lib/site'
import { branchDirections, branchPhone, callsHeadOffice, isApprox, isHeadOffice, isPinned, placeLine, type RouteState } from './types'
import { dataName } from '../../i18n/names'

type Props = {
  branch: Branch
  status: OpenStatus
  today: number
  route: RouteState | undefined
  /** The visitor's location is coarser than COARSE_METRES. */
  coarse?: boolean
  onMeasure: () => void
  onClose: () => void
}

export function OpenBadge({ status, today, compact }: { status: OpenStatus; today: number; compact?: boolean }) {
  const { t } = useI18n()
  const c = t.branchesPage.card
  if (status.state === 'unknown') return <span className="text-sm text-ink/70">{c.unknownHours}</span>
  const open = status.state === 'open'
  const detail =
    status.state === 'open'
      ? fill(c.closes, { t: hhmm(status.closes) })
      : status.opens
        ? fill(c.opens, { day: status.opens.day === today ? c.today : t.branchesPage.days[status.opens.day], t: hhmm(status.opens.at) })
        : ''
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full font-bold ${compact ? 'text-xs' : 'px-3 py-1.5 text-sm'} ${
        compact ? 'text-ink' : open ? 'bg-lime text-lime-ink' : 'bg-cream text-ink'
      }`}
    >
      <span aria-hidden className={`size-2 rounded-full ${open ? (compact ? 'bg-lime-ink' : 'bg-forest') : 'bg-red'}`} />
      {open ? c.openNow : c.closed}
      {!compact && detail && <span className="-ml-1 font-semibold">· {detail}</span>}
    </span>
  )
}

export function BranchCard({ branch, status, today, route, coarse, onMeasure, onClose }: Props) {
  const { t, lang } = useI18n()
  const c = t.branchesPage.card
  const hq = isHeadOffice(branch)
  const pinned = isPinned(branch)
  const { hours } = contacts
  const busy = route?.status === 'locating' || route?.status === 'measuring'
  const approx = pinned && isApprox(branch)
  const phone = branchPhone(branch)
  const place = hq
    ? headOfficePlace(t.util.hqPlace, lang)
    : [...new Set([placeLine(branch, (s) => dataName(t, s)), branch.town, branch.county].filter(Boolean))].join(', ')

  return (
    <article
      aria-labelledby="branch-card-title"
      className="relative rounded-3xl border border-ink/10 bg-paper p-6 shadow-[0_30px_60px_-20px_rgb(14_19_13/0.35)]"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-3 right-3 grid size-11 place-items-center rounded-full text-ink/70 hover:bg-ink/5 hover:text-ink"
      >
        <X size={20} weight="bold" aria-hidden />
        <span className="sr-only">{c.close}</span>
      </button>

      <h2 id="branch-card-title" className="pr-10 text-2xl font-bold tracking-tight">
        {branch.name}
      </h2>
      <p className="mt-1 text-ink/75">{place}</p>
      {branch.confirmAddress && (
        <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-gold/40 px-3 py-1 text-xs font-bold text-ink">
          <SealWarning weight="duotone" size={15} aria-hidden />
          {c.confirmAddress}
        </p>
      )}
      {hq && branch.addressSource?.startsWith('http') && (
        <p className="mt-1 text-xs text-ink/70">
          {c.source}:{' '}
          <a href={branch.addressSource} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            {new URL(branch.addressSource).hostname.replace(/^www\./, '')}
          </a>
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <OpenBadge status={status} today={today} />
        {approx && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-3 py-1.5 text-sm font-bold">
            <Target weight="duotone" size={16} className="text-lime-ink" aria-hidden />
            {c.approxBadge}
          </span>
        )}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
        <a href={telHref(phone)} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest sm:col-span-2 px-5 font-bold text-cream transition hover:bg-forest-3">
          <Phone weight="duotone" size={20} aria-hidden />
          {callsHeadOffice(branch) ? c.callHeadOffice : approx ? c.callBranch : c.call} <span className="whitespace-nowrap">{phone}</span>
        </a>
        {callsHeadOffice(branch) && <p className="text-xs text-ink/70 sm:col-span-2">{c.mainLine}</p>}
        {pinned ? (
          <>
            <button
              type="button"
              onClick={onMeasure}
              disabled={busy}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-[1.5px] border-ink/15 px-3 text-sm font-bold transition hover:border-lime-ink disabled:opacity-60"
            >
              <NavigationArrow weight="duotone" size={18} aria-hidden />
              {c.distance}
            </button>
            <a
              href={branchDirections(branch)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-lime px-3 text-sm font-bold text-lime-ink transition hover:bg-lime-light"
            >
              <MapTrifold weight="duotone" size={18} aria-hidden />
              {c.directions}
              <ArrowSquareOut size={14} weight="bold" aria-hidden />
              <span className="sr-only">{c.newTab}</span>
            </a>
          </>
        ) : (
          <p className="rounded-2xl bg-leaf sm:col-span-2 px-4 py-3 text-sm font-semibold text-lime-ink">{c.callForDirections}</p>
        )}
      </div>

      <div aria-live="polite" className="empty:hidden">
        {route && <RouteLine route={route} town={approx ? branch.town : null} />}
        {coarse && route && route.status !== 'error' && <p className="mt-2 rounded-2xl bg-gold/40 px-4 py-3 text-sm font-semibold">{t.branchesPage.coarse}</p>}
      </div>

      <div className="mt-5 rounded-2xl bg-cream p-4 text-sm">
        <p className="mb-2 flex items-center gap-2 font-bold">
          <Clock weight="duotone" size={18} className="text-lime-ink" aria-hidden />
          {c.hours}
        </p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
          <dt className="text-ink/70">{t.util.weekdays}</dt>
          <dd className="font-semibold">{hours.weekdays}</dd>
          <dt className="text-ink/70">{t.util.saturday}</dt>
          <dd className="font-semibold">{hours.saturday}</dd>
          <dt className="text-ink/70">{t.util.sunday}</dt>
          <dd className="font-semibold">{hours.sunday === 'closed' ? t.util.closed : hours.sunday}</dd>
        </dl>
        <p className="mt-2 text-ink/70">{c.hoursNote}</p>
      </div>

      {pinned && (
        <p className="mt-3 text-xs text-ink/70">
          {approx && fill(c.approxNote, { town: branch.town })} {c.privacy}
        </p>
      )}
    </article>
  )
}

/** town: the branch has only a town-centre pin, so distances are to the town centre. */
function RouteLine({ route, town }: { route: RouteState; town: string | null }) {
  const { t } = useI18n()
  const p = t.branchesPage
  const box = 'mt-3 rounded-2xl px-4 py-3 text-sm'
  switch (route.status) {
    case 'locating':
      return <p className={`${box} bg-leaf text-lime-ink`}>{p.locating}</p>
    case 'measuring':
      return <p className={`${box} bg-leaf text-lime-ink`}>{p.card.measuring}</p>
    case 'drive': {
      const mins = Math.max(1, Math.round(route.minutes))
      return (
        <p className={`${box} bg-forest font-bold text-cream`}>
          {fill(town ? p.card.driveTown : p.card.drive, { km: formatKm(route.km), town: town ?? '', time: p.duration(Math.floor(mins / 60), mins % 60) })}
        </p>
      )
    }
    case 'straight':
      return <p className={`${box} bg-cream font-semibold`}>{fill(town ? p.card.straightTown : p.card.straight, { km: formatKm(route.km), town: town ?? '' })}</p>
    case 'error':
      return <p className={`${box} bg-cream`}>{route.reason === 'denied' ? p.denied : p.unavailable}</p>
  }
}
