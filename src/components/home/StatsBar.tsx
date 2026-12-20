import { stats } from '../../data/stats'
import { useI18n } from '../../i18n/context'

export function StatsBar() {
  const { t } = useI18n()
  const odd = stats.length % 2 === 1
  return (
    <section aria-labelledby="stats-title" className="bg-lime text-lime-ink">
      <h2 id="stats-title" className="sr-only">{t.home.statsHeading}</h2>
      {/* 1px gaps over an ink tint draw the dividers. */}
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-ink/15 lg:grid-cols-5">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col-reverse justify-end bg-lime px-4 py-7 sm:px-6 lg:py-10 ${
              odd && i === stats.length - 1 ? 'col-span-2 lg:col-span-1' : ''
            }`}
          >
            <dt className="mt-2 text-sm font-semibold text-lime-ink">
              {t.statLabels[s.label] ?? s.label}
              {s.source && (
                <span className="mt-1 block text-xs font-medium">
                  {t.home.source}: {s.source}
                </span>
              )}
            </dt>
            <dd className="text-[clamp(1.9rem,3vw,2.75rem)] leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
