import { ArrowRight, ArrowUpRight, Flag, Quotes, Binoculars } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { SectionHeading } from '../components/home/SectionHeading'
import { StatsBar } from '../components/home/StatsBar'
import { BrandPicture } from '../components/brand/BrandPicture'
import { PageHero } from '../components/PageHero'
import { useI18n } from '../i18n/context'
import { about } from '../data/about'
import { timeline } from '../lib/history'
import { formatNewsDate, sourceHost, dateLocale } from '../lib/news'
import { headOfficePlace } from '../lib/branches'
import { contacts } from '../lib/site'
import { dataName } from '../i18n/names'

export default function About() {
  const { t, lang } = useI18n()
  const a = t.aboutPage
  const milestones = timeline()

  return (
    <>
      <title>{`${t.pages.about.title} · Taifa Sacco`}</title>
      <PageHero
        eyebrow={a.eyebrow}
        title={a.title}
        accent={a.accent}
        lead={`${contacts.tagline}. ${contacts.promise}.`}
        figure={<BrandPicture eager className="rise mx-auto w-full max-w-md lg:max-w-lg" />}
      />

      <section aria-labelledby="story-title" className="bg-paper pt-20 pb-10 lg:pt-28 lg:pb-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <SectionHeading id="story-title" eyebrow={a.story.eyebrow} title={a.story.title} accent={a.story.accent} />
          <dl className="grid gap-4 sm:grid-cols-2 lg:mb-14 lg:self-end">
            {[
              [t.footer.headOffice, headOfficePlace(t.util.hqPlace, lang)],
              [a.story.regulated, contacts.regulator],
            ].map(([k, v]) => (
              <div key={k} className="rounded-3xl border border-ink/10 bg-cream p-6">
                <dt className="text-xs font-bold tracking-[0.14em] text-lime-ink uppercase">{k}</dt>
                <dd className="mt-2 text-lg font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <StatsBar />

      <section aria-labelledby="timeline-title" className="relative overflow-hidden bg-forest py-20 text-cream lg:py-28">
        <div aria-hidden className="absolute -right-40 -bottom-40 size-[34rem] rounded-full bg-forest-3/60 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading id="timeline-title" eyebrow={a.timeline.eyebrow} title={a.timeline.title} accent={a.timeline.accent} dark />
          <ol className="relative mx-auto max-w-3xl">
            <span aria-hidden className="absolute top-2 bottom-2 left-[13px] w-0.5 bg-lime/40" />
            {milestones.map((m) => {
              const date = m.date ? formatNewsDate(m.date, dateLocale(lang)) : m.year
              return (
                <li key={`${m.year}-${m.title}`} className="relative pb-10 pl-14 last:pb-0">
                  <span aria-hidden className="absolute top-1 left-0 grid size-7 place-items-center rounded-full border-2 border-lime bg-forest">
                    <span className="size-2.5 rounded-full bg-lime" />
                  </span>
                  <p className="accent text-4xl leading-none text-lime-light">{m.year}</p>
                  {m.date && m.date !== m.year && <p className="mt-1 text-sm text-cream/75">{date}</p>}
                  <h3 className="mt-2 text-xl font-bold tracking-tight">{m.title === 'founded' ? a.timeline.founded : dataName(t, m.title)}</h3>
                  {m.source && (
                    <a href={m.source} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-lime-light hover:text-lime">
                      {a.timeline.source}: {sourceHost(m.source)}
                      <ArrowUpRight size={14} weight="bold" aria-hidden />
                      <span className="sr-only">{a.timeline.newTab}</span>
                    </a>
                  )}
                </li>
              )
            })}
          </ol>
          {!milestones.some((m) => m.title !== 'founded' && !m.date) && (
            <p className="mx-auto mt-10 max-w-3xl rounded-2xl border border-cream/15 px-5 py-4 text-cream/85">{a.timeline.more}</p>
          )}
        </div>
      </section>

      <section aria-labelledby="mvv-title" className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading id="mvv-title" eyebrow={a.mvv.eyebrow} title={a.mvv.title} accent={a.mvv.accent} />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {[
              { icon: Flag, label: a.mvv.mission, text: about.mission },
              { icon: Binoculars, label: a.mvv.vision, text: about.vision },
            ].map(({ icon: I, label, text }) => (
              <article key={label} className="flex flex-col rounded-3xl border border-ink/10 bg-paper p-7 lg:p-9">
                <span className="grid size-12 place-items-center rounded-2xl bg-lime text-lime-ink">
                  <I weight="duotone" size={26} aria-hidden />
                </span>
                <h3 className="mt-5 text-xs font-bold tracking-[0.16em] text-lime-ink uppercase">{label}</h3>
                <p className="mt-3 text-2xl leading-snug font-semibold tracking-tight text-balance">
                  <Quotes weight="fill" size={20} aria-hidden className="mr-1.5 inline align-baseline text-lime" />
                  {text}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14">
            <h3 className="flex flex-wrap items-baseline gap-x-3 text-2xl font-bold tracking-tight">
              {a.mvv.values}
              <span className="accent text-3xl text-lime-ink">
                {a.mvv.valuesCalled} {about.valuesName}
              </span>
            </h3>
            <ul aria-label={`${a.mvv.values}: ${about.valuesName}`} className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {about.values.map((v) => (
                <li key={v.value} className="overflow-hidden rounded-3xl border border-ink/10 bg-paper">
                  <span aria-hidden className="grid aspect-[4/3] place-items-center bg-lime text-[clamp(3.5rem,8vw,5.5rem)] leading-none font-extrabold tracking-tight text-lime-ink">
                    {v.letter}
                  </span>
                  <span className="block px-4 py-4 text-base font-bold leading-tight sm:text-lg">
                    {dataName(t, v.value)}
                    {lang !== 'en' && (
                      <span lang="en" className="mt-1 block text-sm font-semibold text-ink/65">
                        {v.value}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-ink/70">
              {a.mvv.source}:{' '}
              <a href={about.source} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-semibold text-lime-ink underline underline-offset-2">
                {sourceHost(about.source)}/values <ArrowUpRight weight="bold" size={13} aria-hidden />
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 rounded-[2rem] bg-lime p-8 text-lime-ink sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">{a.leaders.title}</h2>
              <p className="mt-2 text-lg text-lime-ink">{a.leaders.body}</p>
            </div>
            <Link to="/leadership" className="inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-ink px-6 font-bold text-paper transition hover:-translate-y-0.5 lg:self-auto">
              {a.leaders.cta} <ArrowRight weight="bold" size={18} aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
