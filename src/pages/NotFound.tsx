import { ArrowRight, ChatCircleDots } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { useChat } from '../components/chat/state'
import { PageHero } from '../components/PageHero'
import { useI18n } from '../i18n/context'
import { mainNav } from '../lib/nav'

export default function NotFound() {
  const { t } = useI18n()
  const chat = useChat()
  const n = t.pages.notFound
  return (
    <>
      <title>{`${n.title} · Taifa Sacco`}</title>
      <meta name="robots" content="noindex" />
      <PageHero eyebrow={`404 · ${n.title}`} title={n.heading} accent={n.accent} lead={n.body} />
      <section className="bg-cream py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {mainNav.map(({ key, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="flex min-h-14 items-center justify-between rounded-2xl border border-ink/10 bg-paper px-5 font-bold transition hover:border-lime hover:bg-leaf"
                >
                  {t.nav[key]} <ArrowRight weight="bold" size={18} aria-hidden className="text-lime-ink" />
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={chat.open}
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 font-bold text-cream transition hover:-translate-y-0.5"
          >
            <ChatCircleDots weight="duotone" size={20} className="text-lime" aria-hidden /> {n.ask}
          </button>
        </div>
      </section>
    </>
  )
}
