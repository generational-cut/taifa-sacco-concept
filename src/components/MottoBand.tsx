import { useI18n } from '../i18n/context'
import { contacts } from '../lib/site'

/** Lime band with Taifa's motto and promise, scrolling slowly (static with reduced motion). */
export function MottoBand() {
  const { t, lang } = useI18n()
  const motto = lang === 'en' ? `${contacts.tagline}!` : `${t.pages.home.title} ${t.pages.home.accent}!`
  const promise = lang === 'en' ? `${contacts.promise}.` : `${t.home.heroTitle.lead} ${t.home.heroTitle.accent}`
  const items = [motto, promise, motto, promise]

  const row = (
    <span className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((text, i) => (
        <span key={i} className="flex items-center gap-8">
          <span className={i % 2 === 0 ? 'text-[clamp(1.5rem,3vw,2.5rem)] font-extrabold tracking-[-0.03em]' : 'accent text-[clamp(1.6rem,3.2vw,2.7rem)]'}>
            {text}
          </span>
          {/* The logo's rings as a separator */}
          <svg viewBox="0 0 48 20" className="h-5 w-12 shrink-0" aria-hidden>
            <ellipse cx="24" cy="10" rx="22" ry="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <ellipse cx="24" cy="10" rx="13" ry="4.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        </span>
      ))}
    </span>
  )

  return (
    <section aria-label={motto} className="overflow-hidden border-y-4 border-ink bg-lime py-5 text-lime-ink">
      <p className="sr-only">
        {motto} {promise}
      </p>
      <div aria-hidden className="marquee flex w-max whitespace-nowrap">
        {row}
        {row}
      </div>
    </section>
  )
}
