import type { ReactNode } from 'react'
import type { Photo } from '../lib/photos'

type Props = {
  eyebrow: string
  title: string
  accent: string
  lead?: string
  photo?: Photo
  photoAlt?: string
  photoPosition?: string
  children?: ReactNode
  /** Optional picture beside the text on wide screens, below it on phones. */
  figure?: ReactNode
}

/** Inner-page hero: forest gradient (or a photo fading to forest), eyebrow, h1 with one serif accent. */
export function PageHero({ eyebrow, title, accent, lead, photo, photoAlt = '', photoPosition = 'object-center', children, figure }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-forest via-forest-2 to-forest-3 text-cream">
      {photo ? (
        <>
          <img
            src={photo.src}
            srcSet={photo.srcSet}
            sizes="100vw"
            alt={photoAlt}
            fetchPriority="high"
            className={`absolute inset-0 -z-20 size-full object-cover ${photoPosition}`}
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(11_14_9/0.35)_0%,rgb(11_14_9/0.88)_45%,#0F2A16_80%)] lg:bg-[linear-gradient(90deg,#0F2A16_0%,rgb(11_14_9/0.92)_42%,rgb(11_14_9/0.3)_75%,rgb(11_14_9/0.1)_100%)]"
          />
        </>
      ) : (
        <>
          <div aria-hidden className="absolute -right-32 -bottom-48 -z-10 size-[30rem] rounded-full border-[3px] border-lime/25" />
          <div aria-hidden className="absolute -right-10 -bottom-28 -z-10 size-[18rem] rounded-full border-[3px] border-lime/40" />
        </>
      )}
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 ${photo ? 'pt-[26svh] pb-14 lg:py-28' : 'py-14 lg:py-20'} ${
          figure ? 'grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14' : ''
        }`}
      >
        <div className="rise max-w-2xl">
          <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] text-lime-light uppercase">
            <span aria-hidden className="size-2 rounded-full bg-red" />
            {eyebrow}
          </p>
          <h1 className="mt-4 text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.02] font-extrabold tracking-[-0.035em] text-balance">
            {title} <span className="accent text-[1.06em] text-lime-light">{accent}</span>
          </h1>
          {lead && <p className="mt-5 text-lg text-cream/85">{lead}</p>}
          {children}
        </div>
        {figure}
      </div>
    </section>
  )
}
