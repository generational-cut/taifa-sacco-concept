import { Bank, Briefcase, ChalkboardTeacher, Eye, Storefront, UserCircle, UsersThree, type Icon } from '@phosphor-icons/react'
import { stats } from '../../data/stats'
import { useI18n } from '../../i18n/context'
import { leaderWithRole } from '../../lib/people'

type NodeKey = 'members' | 'delegates' | 'board' | 'supervisory' | 'ceo' | 'management' | 'centres'

const icons: Record<NodeKey, Icon> = {
  members: UsersThree,
  delegates: ChalkboardTeacher,
  board: Bank,
  supervisory: Eye,
  ceo: UserCircle,
  management: Briefcase,
  centres: Storefront,
}

// Top to bottom. The third tier holds two bodies side by side.
const tiers: NodeKey[][] = [['members'], ['delegates'], ['board', 'supervisory'], ['ceo'], ['management'], ['centres']]

const stat = (label: string) => stats.find((s) => s.label === label)?.value

function Node({ k, chip }: { k: NodeKey; chip?: string }) {
  const { t } = useI18n()
  const c = t.leadershipPage.chart[k]
  const I = icons[k]
  return (
    <div className="relative z-10 w-full rounded-2xl border border-cream/10 bg-paper p-4 text-ink shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)] sm:p-5">
      <div className="flex items-start gap-3">
        <span className="hidden size-11 shrink-0 place-items-center rounded-xl bg-leaf text-lime-ink sm:grid">
          <I weight="duotone" size={24} aria-hidden />
        </span>
        <div className="min-w-0">
          <h3 className="leading-tight font-bold">{c.title}</h3>
          <p className="mt-1 text-sm text-ink/70">{c.body}</p>
          {chip && <p className="mt-2 inline-block rounded-full bg-lime px-2.5 py-1 text-xs font-bold text-lime-ink">{chip}</p>}
        </div>
      </div>
    </div>
  )
}

export function GovernanceChart() {
  const { t } = useI18n()
  const c = t.leadershipPage.chart
  const chair = leaderWithRole(/^chair/i)
  const ceo = leaderWithRole(/^chief executive/i)
  const members = stat('Active members')
  const centres = stat('Service centres')

  // Chips only repeat values from src/data.
  const chips: Partial<Record<NodeKey, string>> = {
    members: members && `${members} ${t.statLabels['Active members'].toLowerCase()}`,
    board: chair && `${c.chair}: ${chair.name}`,
    supervisory: c.unnamed,
    ceo: ceo?.name,
    centres: centres && `${centres} ${t.statLabels['Service centres'].toLowerCase()}`,
  }

  const line = 'absolute left-1/2 w-0.5 -translate-x-1/2 bg-lime'

  return (
    <ol aria-label={c.label} className="mx-auto max-w-2xl">
      {tiers.map((tier, i) => {
        const last = i === tiers.length - 1
        const nextIsPair = !last && tiers[i + 1].length > 1
        return (
          <li key={tier.join('-')} className={`relative ${last ? '' : 'pb-12'}`}>
            {tier.length === 1 ? (
              <div className="mx-auto max-w-md">
                <Node k={tier[0]} chip={chips[tier[0]]} />
              </div>
            ) : (
              <ul className="relative grid grid-cols-2 gap-3 sm:gap-6">
                {/* Bars joining the pair to the lines above and below. */}
                <span aria-hidden className="absolute -top-6 right-1/4 left-1/4 h-0.5 bg-lime" />
                <span aria-hidden className="absolute -bottom-6 right-1/4 left-1/4 h-0.5 bg-lime" />
                {tier.map((k) => (
                  <li key={k} className="relative flex">
                    <span aria-hidden className={`${line} -top-6 h-6`} />
                    <span aria-hidden className={`${line} -bottom-6 h-6`} />
                    <Node k={k} chip={chips[k]} />
                  </li>
                ))}
              </ul>
            )}
            {!last && (
              <span
                aria-hidden
                className={`${line} ${tier.length > 1 ? 'bottom-0 h-6' : nextIsPair ? 'bottom-6 h-6' : 'bottom-0 h-12'}`}
              />
            )}
          </li>
        )
      })}
    </ol>
  )
}
