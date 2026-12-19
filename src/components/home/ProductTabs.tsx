import {
  ArrowRight, Baby, Bank, Briefcase, Buildings, Car, Coins, CreditCard, FirstAidKit, GraduationCap, HandCoins,
  Heartbeat, Leaf, Lightning, Lock, Money, PiggyBank, ShieldCheck, Storefront, Sun, UsersThree, Cow, type Icon,
} from '@phosphor-icons/react'
import { useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router'
import { products } from '../../data/products'
import { useI18n } from '../../i18n/context'
import { productPhoto } from '../../lib/photos'
import { SectionHeading } from './SectionHeading'

const groups = ['savings', 'loans', 'insurance'] as const
type Group = (typeof groups)[number]

// Icon by keyword in the product name; anything unmatched gets the group's default.
const iconRules: [RegExp, Icon][] = [
  [/junior|piggy/i, Baby], [/eagle/i, Briefcase], [/school/i, GraduationCap], [/biashara|business|micro/i, Storefront],
  [/chama|joint/i, UsersThree], [/holiday/i, Sun], [/fixed/i, Lock], [/mshahara|salary/i, Money],
  [/institution/i, Buildings], [/development/i, Briefcase], [/malaika/i, HandCoins], [/emergency/i, Lightning],
  [/asset/i, Car], [/solar|green/i, Leaf], [/accident/i, FirstAidKit], [/livestock/i, Cow], [/motor/i, Car],
  [/premium/i, CreditCard], [/personal savings/i, PiggyBank],
]
const groupIcon: Record<Group, Icon> = { savings: Bank, loans: Coins, insurance: ShieldCheck }
const iconFor = (name: string, g: Group) => iconRules.find(([re]) => re.test(name))?.[1] ?? groupIcon[g] ?? Heartbeat

export function ProductTabs() {
  const { t } = useI18n()
  const [active, setActive] = useState<Group>('savings')
  const withPhotos = active === 'savings'
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  function onKey(e: KeyboardEvent, i: number) {
    const next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? groups.length - 1 : null
    if (next === null) return
    e.preventDefault()
    const j = (next + groups.length) % groups.length
    setActive(groups[j])
    tabRefs.current[j]?.focus()
  }

  return (
    <section aria-labelledby="products-title" className="bg-cream py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading id="products-title" eyebrow={t.home.products.eyebrow} title={t.home.products.title} accent={t.home.products.accent}>
          <div role="tablist" aria-label={t.home.products.tabsLabel} className="inline-flex flex-wrap gap-1 self-start rounded-[1.75rem] bg-ink/[0.07] p-1.5 lg:self-auto">
            {groups.map((g, i) => (
              <button
                key={g}
                ref={(el) => { tabRefs.current[i] = el }}
                id={`tab-${g}`}
                role="tab"
                type="button"
                aria-selected={active === g}
                aria-controls="product-panel"
                tabIndex={active === g ? 0 : -1}
                onClick={() => setActive(g)}
                onKeyDown={(e) => onKey(e, i)}
                className={`min-h-11 rounded-full px-5 text-[0.95rem] font-bold transition-colors ${
                  active === g ? 'bg-ink text-paper' : 'text-ink hover:bg-ink/10'
                }`}
              >
                {t.home.products.tabs[g]}
              </button>
            ))}
          </div>
        </SectionHeading>

        <ul
          id="product-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          tabIndex={0}
          className={
            withPhotos
              ? '-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4'
              : 'grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4'
          }
        >
          {products[active].map((name, i) => {
            const I = iconFor(name, active)
            const feature = i === 0
            if (withPhotos) return <PhotoCard key={name} name={name} icon={I} tag={t.home.products.tags[active]} cta={t.home.products.cardCta} feature={feature} />
            return (
              <li
                key={name}
                className={`group grid grid-cols-[auto_1fr] items-center gap-x-4 rounded-3xl border p-4 transition sm:flex sm:flex-col sm:items-stretch sm:gap-3 sm:p-6 duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_50px_-22px_rgb(14_19_13/0.3)] ${
                  feature ? 'border-ink bg-ink text-cream' : 'border-ink/10 bg-paper text-ink hover:border-lime'
                }`}
              >
                <span className={`row-span-3 grid size-13 place-items-center self-start rounded-2xl ${feature ? 'bg-lime text-ink' : 'bg-tint text-lime-ink'}`}>
                  <I weight="duotone" size={26} aria-hidden />
                </span>
                <span className={`text-xs font-bold tracking-[0.14em] uppercase ${feature ? 'text-lime-light' : 'text-ink/65'}`}>
                  {t.home.products.tags[active]}
                </span>
                <h3 className="text-lg font-bold tracking-tight sm:flex-1 sm:text-xl">{name}</h3>
                <Link
                  to="/products"
                  className={`-my-1 inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold ${feature ? 'text-lime-light' : 'text-lime-ink'}`}
                >
                  {t.home.products.cardCta}
                  <ArrowRight weight="bold" size={15} aria-hidden className="transition-transform group-hover:translate-x-1" />
                  <span className="sr-only">: {name}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

// Savings card: rounded 16:10 photo on top, then icon, label, title and link.
function PhotoCard({ name, icon: I, tag, cta, feature }: { name: string; icon: Icon; tag: string; cta: string; feature: boolean }) {
  const p = productPhoto(name)
  return (
    <li
      className={`group relative flex w-[78%] shrink-0 snap-start flex-col rounded-3xl border p-2.5 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_50px_-22px_rgb(14_19_13/0.3)] sm:w-auto ${
        feature ? 'border-ink bg-ink text-cream' : 'border-ink/10 bg-paper text-ink hover:border-lime'
      }`}
    >
      <div className={`relative aspect-[16/10] overflow-hidden rounded-2xl ${feature ? 'bg-forest-2' : 'bg-tint'}`}>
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
              <ellipse cx="160" cy="128" rx="150" ry="42" fill="none" stroke={feature ? '#B3D33A' : '#2F4A0C'} strokeOpacity="0.22" strokeWidth="2" />
              <ellipse cx="160" cy="128" rx="104" ry="28" fill="none" stroke="#B3D33A" strokeWidth="2.5" />
              <ellipse cx="160" cy="128" rx="58" ry="15" fill="none" stroke={feature ? '#B3D33A' : '#2F4A0C'} strokeOpacity="0.3" strokeWidth="2" />
            </svg>
            <I weight="duotone" size={56} className={`relative -mt-6 ${feature ? 'text-lime' : 'text-lime-ink'}`} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 px-2.5 pt-4 pb-1.5">
        <span className={`flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase ${feature ? 'text-lime-light' : 'text-ink/65'}`}>
          <span className={`grid size-8 place-items-center rounded-xl ${feature ? 'bg-lime text-ink' : 'bg-tint text-lime-ink'}`}>
            <I weight="duotone" size={18} aria-hidden />
          </span>
          {tag}
        </span>
        <h3 className="flex-1 text-lg font-bold tracking-tight sm:text-xl">{name}</h3>
        <Link to="/products" className={`-my-1 inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold ${feature ? 'text-lime-light' : 'text-lime-ink'}`}>
          {cta}
          <ArrowRight weight="bold" size={15} aria-hidden className="transition-transform group-hover:translate-x-1" />
          <span className="sr-only">: {name}</span>
        </Link>
      </div>
    </li>
  )
}
