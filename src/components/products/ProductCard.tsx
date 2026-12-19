import { ArrowRight, type Icon } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { productPhoto } from '../../lib/photos'

// Savings card: rounded 16:10 photo on top, then icon, label, title and link.
export function PhotoCard({
  name, icon: I, tag, cta, feature, to = '/products', width = 'w-[78%] shrink-0 snap-start sm:w-auto',
}: { name: string; icon: Icon; tag: string; cta: string; feature: boolean; to?: string; width?: string }) {
  const p = productPhoto(name)
  return (
    <li
      className={`group relative flex ${width} flex-col rounded-3xl border p-2.5 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_50px_-22px_rgb(14_19_13/0.3)] ${
        feature ? 'border-ink bg-ink text-cream' : 'border-ink/10 bg-paper text-ink hover:border-lime'
      }`}
    >
      <div className={`relative aspect-[16/10] overflow-hidden rounded-2xl ${feature ? 'bg-forest-2' : 'bg-leaf'}`}>
        {p ? (
          <img
            src={p.src}
            srcSet={p.srcSet}
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 78vw"
            alt={p.alt}
            loading="lazy"
            width={p.width}
            height={p.height}
            className="size-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
          />
        ) : (
          <div aria-hidden className="grid size-full place-items-center">
            <svg viewBox="0 0 320 200" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice">
              <ellipse cx="160" cy="128" rx="150" ry="42" fill="none" stroke={feature ? '#94C54B' : '#2F4A0C'} strokeOpacity="0.22" strokeWidth="2" />
              <ellipse cx="160" cy="128" rx="104" ry="28" fill="none" stroke="#94C54B" strokeWidth="2.5" />
              <ellipse cx="160" cy="128" rx="58" ry="15" fill="none" stroke={feature ? '#94C54B' : '#2F4A0C'} strokeOpacity="0.3" strokeWidth="2" />
            </svg>
            <I weight="duotone" size={56} className={`relative -mt-6 ${feature ? 'text-lime' : 'text-lime-ink'}`} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 px-2.5 pt-4 pb-1.5">
        <span className={`flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase ${feature ? 'text-lime-light' : 'text-ink/65'}`}>
          <span className={`grid size-8 place-items-center rounded-xl ${feature ? 'bg-lime text-ink' : 'bg-leaf text-lime-ink'}`}>
            <I weight="duotone" size={18} aria-hidden />
          </span>
          {tag}
        </span>
        <h3 className="flex-1 text-lg font-bold tracking-tight sm:text-xl">{name}</h3>
        <Link to={to} className={`-my-1 inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold ${feature ? 'text-lime-light' : 'text-lime-ink'}`}>
          {cta}
          <ArrowRight weight="bold" size={15} aria-hidden className="transition-transform group-hover:translate-x-1" />
          <span className="sr-only">: {name}</span>
        </Link>
      </div>
    </li>
  )
}

// Plain card for loans, insurance and channels: icon tile, label, name, link.
export function ProductCard({
  name, icon: I, tag, cta, to, dark = false,
}: { name: string; icon: Icon; tag: string; cta: string; to: string; dark?: boolean }) {
  return (
    <li
      className={`group relative flex flex-col gap-3 rounded-3xl border p-6 transition duration-300 hover:-translate-y-1 ${
        dark ? 'border-cream/12 bg-forest-2 text-cream hover:border-lime/60' : 'border-ink/10 bg-paper text-ink hover:border-lime hover:shadow-[0_26px_50px_-22px_rgb(14_19_13/0.3)]'
      }`}
    >
      <span className={`grid size-12 place-items-center rounded-2xl ${dark ? 'bg-lime text-ink' : 'bg-leaf text-lime-ink'}`}>
        <I weight="duotone" size={26} aria-hidden />
      </span>
      <span className={`text-xs font-bold tracking-[0.14em] uppercase ${dark ? 'text-lime-light' : 'text-ink/65'}`}>{tag}</span>
      <h3 className="flex-1 text-lg font-bold tracking-tight sm:text-xl">{name}</h3>
      <Link to={to} className={`-my-1 inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold ${dark ? 'text-lime-light' : 'text-lime-ink'}`}>
        {cta}
        <ArrowRight weight="bold" size={15} aria-hidden className="transition-transform group-hover:translate-x-1" />
        <span className="sr-only">: {name}</span>
      </Link>
    </li>
  )
}
