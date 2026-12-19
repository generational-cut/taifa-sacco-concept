import { GovernanceChart } from '../components/leadership/GovernanceChart'
import { LeaderCard } from '../components/leadership/LeaderCard'
import { PageHero } from '../components/PageHero'
import { SectionHeading } from '../components/home/SectionHeading'
import { leaders } from '../data/leaders'
import { useI18n } from '../i18n/context'

export default function Leadership() {
  const { t } = useI18n()
  const l = t.leadershipPage
  const groups = [
    { key: 'board', label: l.people.board, list: leaders.filter((x) => x.group === 'board') },
    { key: 'management', label: l.people.management, list: leaders.filter((x) => x.group !== 'board') },
  ].filter((g) => g.list.length > 0)

  return (
    <>
      <title>{`${t.pages.leadership.title} · Taifa Sacco`}</title>
      <PageHero eyebrow={l.eyebrow} title={l.title} accent={l.accent} lead={l.lead} />

      <section aria-labelledby="chart-title" className="relative overflow-hidden bg-forest py-20 text-cream lg:py-28">
        <div aria-hidden className="absolute -top-40 -left-40 size-[34rem] rounded-full bg-forest-3/60 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading id="chart-title" eyebrow={l.chart.eyebrow} title={l.chart.title} accent={l.chart.accent} dark />
          <GovernanceChart />
        </div>
      </section>

      <section aria-labelledby="people-title" className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading id="people-title" eyebrow={l.people.eyebrow} title={l.people.title} accent={l.people.accent} lead={l.people.lead} />
          {groups.map((g) => (
            <section key={g.key} aria-labelledby={`group-${g.key}`} className="mt-12 first-of-type:mt-0">
              <h3 id={`group-${g.key}`} className="mb-5 flex items-center gap-3 text-sm font-bold tracking-[0.16em] text-lime-ink uppercase">
                {g.label}
                <span aria-hidden className="h-px flex-1 bg-ink/10" />
              </h3>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {g.list.map((leader) => (
                  <LeaderCard key={leader.name} leader={leader} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </>
  )
}
