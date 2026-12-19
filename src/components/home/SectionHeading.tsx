import type { ReactNode } from 'react'

type Props = { id: string; eyebrow: string; title: string; accent: string; lead?: ReactNode; dark?: boolean; children?: ReactNode }

/** Eyebrow, h2 with one Instrument Serif accent phrase, optional lead and an aside (tabs, links). */
export function SectionHeading({ id, eyebrow, title, accent, lead, dark, children }: Props) {
  return (
    <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <p className={`flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] uppercase ${dark ? 'text-lime-light' : 'text-lime-ink'}`}>
          <span aria-hidden className={`size-2 rounded-full ${dark ? 'bg-lime' : 'bg-lime-ink'}`} />
          {eyebrow}
        </p>
        <h2 id={id} className="mt-4 text-[clamp(2.1rem,4.6vw,3.6rem)] leading-[1.05] font-bold tracking-tight text-balance">
          {title} <span className={`accent text-[1.08em] ${dark ? 'text-lime-light' : 'text-lime-ink'}`}>{accent}</span>
        </h2>
        {lead && <p className={`mt-5 max-w-xl text-lg ${dark ? 'text-cream/80' : 'text-ink/75'}`}>{lead}</p>}
      </div>
      {children}
    </div>
  )
}
