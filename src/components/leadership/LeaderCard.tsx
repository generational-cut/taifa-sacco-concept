import { SealWarning } from '@phosphor-icons/react'
import type { Leader } from '../../data/types'
import { useI18n } from '../../i18n/context'
import { initials, needsConfirming, splitRole } from '../../lib/people'

/** Monogram card: initials, never a photo (rule 6). */
export function LeaderCard({ leader }: { leader: Leader }) {
  const { t } = useI18n()
  const p = t.leadershipPage.people
  const { title, note } = splitRole(leader.role)
  const confirm = needsConfirming(leader.role)

  return (
    <article className="group overflow-hidden rounded-3xl border border-ink/10 bg-paper transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_50px_-22px_rgb(14_19_13/0.3)]">
      <div className="relative grid aspect-[2/1] place-items-center sm:aspect-[16/10] overflow-hidden bg-gradient-to-br from-tint to-[#D6E3B4]">
        <svg aria-hidden viewBox="0 0 400 200" className="absolute -bottom-16 w-[150%] max-w-none opacity-50">
          <ellipse cx="200" cy="100" rx="190" ry="60" fill="none" stroke="#2F4A0C" strokeOpacity="0.25" strokeWidth="2" />
          <ellipse cx="200" cy="100" rx="130" ry="40" fill="none" stroke="#B3D33A" strokeWidth="2.5" />
        </svg>
        <span
          role="img"
          aria-label={`${p.monogram} ${leader.name}`}
          className="accent relative text-[5.5rem] leading-none text-lime-ink transition-transform duration-500 group-hover:scale-105"
        >
          {initials(leader.name)}
        </span>
      </div>
      <div className="p-6">
        <p className="text-xs font-bold tracking-[0.14em] text-lime-ink uppercase">{title}</p>
        <h3 data-leader-name className="mt-2 text-xl font-bold tracking-tight">
          {leader.name}
        </h3>
        {note && <p className="mt-1 text-sm text-ink/75">({note})</p>}
        {confirm && (
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gold/40 px-3 py-1 text-xs font-bold text-ink">
            <SealWarning weight="duotone" size={15} aria-hidden />
            {p.confirm}
          </p>
        )}
        <p className="mt-4 border-t border-ink/10 pt-3 text-xs text-ink/70">
          {p.source}: {leader.source}
        </p>
      </div>
    </article>
  )
}
