import {
  ArrowRight, Baby, Bank, Briefcase, Buildings, Car, Coins, CreditCard, FirstAidKit, GraduationCap, HandCoins,
  Heartbeat, Leaf, Lightning, Lock, Money, PiggyBank, ShieldCheck, Storefront, Sun, UsersThree, Cow, type Icon,
} from '@phosphor-icons/react'
import { useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router'
import { products } from '../../data/products'
import { useI18n } from '../../i18n/context'
import { SectionHeading } from './SectionHeading'

const groups = ['savings', 'loans', 'insurance'] as const
type Group = (typeof groups)[number]

// Icon by keyword in the product name; anything unmatched gets the group's default.
const iconRules: [RegExp, Icon][] = [
  [/junior|piggy/i, Baby], [/eagle|school/i, GraduationCap], [/biashara|business|micro/i, Storefront],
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

        <ul id="product-panel" role="tabpanel" aria-labelledby={`tab-${active}`} tabIndex={0} className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {products[active].map((name, i) => {
            const I = iconFor(name, active)
            const feature = i === 0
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
