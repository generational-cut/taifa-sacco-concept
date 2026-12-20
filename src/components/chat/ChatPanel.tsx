import { ArrowRight, ChatCircleDots, PaperPlaneRight, ShieldWarning, X } from '@phosphor-icons/react'
import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { en } from '../../i18n/en'
import { sw } from '../../i18n/sw'
import { useI18n } from '../../i18n/context'
import { answer, type Reply } from '../../lib/assistant'

type Message = { from: 'you'; text: string } | ({ from: 'bot' } & Reply)

/**
 * "Ask Taifa": slide-up chat panel. Answers come from src/lib/assistant (src/data only). Nothing typed here
 * is sent anywhere or stored beyond this page visit.
 */
export function ChatPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, lang } = useI18n()
  const c = t.chat
  const titleId = useId()
  const [messages, setMessages] = useState<Message[]>([])
  const [draft, setDraft] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLOListElement>(null)
  const opener = useRef<Element | null>(null)

  useEffect(() => {
    if (!open) return
    opener.current = document.activeElement
    input.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      ;(opener.current as HTMLElement | null)?.focus?.()
    }
  }, [open, onClose])

  useEffect(() => {
    list.current?.lastElementChild?.scrollIntoView({ block: 'nearest' })
  }, [messages])

  function ask(text: string) {
    const q = text.trim()
    if (!q) return
    setMessages((m) => [...m, { from: 'you', text: q }, { from: 'bot', ...answer(q, lang === 'sw' ? 'sw' : 'en') }])
    setDraft('')
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    ask(draft)
  }

  if (!open) return null

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      className="chat-up fixed inset-x-0 bottom-0 z-50 flex h-[85dvh] flex-col overflow-hidden rounded-t-[1.75rem] bg-paper shadow-[0_-20px_60px_-20px_rgb(11_14_9/0.5)] md:inset-x-auto md:right-6 md:bottom-6 md:h-[min(40rem,calc(100dvh-3rem))] md:w-[26rem] md:rounded-[1.75rem]"
    >
      <header className="flex items-start gap-3 bg-forest px-5 py-4 text-cream">
        <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-lime text-lime-ink">
          <ChatCircleDots weight="duotone" size={22} aria-hidden />
        </span>
        <div className="flex-1">
          <h2 id={titleId} className="text-lg font-bold">{c.title}</h2>
          <p className="text-xs text-cream/75">{c.subtitle}</p>
        </div>
        <button type="button" onClick={onClose} aria-label={c.close} className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-forest-3">
          <X weight="bold" size={20} aria-hidden />
        </button>
      </header>

      <ol ref={list} aria-live="polite" aria-label={c.title} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        <li className="max-w-[88%] rounded-2xl rounded-tl-md bg-leaf px-4 py-3 text-ink">
          <span className="sr-only">{c.bot}: </span>
          {c.replies.greet}
        </li>
        {messages.map((m, i) =>
          m.from === 'you' ? (
            <li key={i} className="ml-auto max-w-[88%] rounded-2xl rounded-tr-md bg-forest px-4 py-3 text-cream">
              <span className="sr-only">{c.you}: </span>
              {m.text}
            </li>
          ) : (
            <li
              key={i}
              data-reply
              data-warning={m.warning || undefined}
              className={`max-w-[88%] rounded-2xl rounded-tl-md px-4 py-3 text-ink ${m.warning ? 'border-2 border-red bg-gold/40' : 'bg-leaf'}`}
            >
              <span className="sr-only">{c.bot}: </span>
              {m.warning && <ShieldWarning weight="duotone" size={22} aria-hidden className="mb-1 text-ink" />}
              {m.text}
              {m.links.length > 0 && (
                <span className="mt-2 flex flex-wrap gap-2">
                  {m.links.map((l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      onClick={onClose}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-paper px-4 text-sm font-bold text-lime-ink hover:bg-cream"
                    >
                      {(m.lang === 'sw' ? sw : en).chat.links[l.key]} <ArrowRight weight="bold" size={14} aria-hidden />
                    </Link>
                  ))}
                </span>
              )}
            </li>
          ),
        )}
      </ol>

      {messages.length === 0 && (
        <ul aria-label={c.title} className="flex gap-2 overflow-x-auto px-4 pb-3 [scrollbar-width:none]">
          {c.suggestions.map((s) => (
            <li key={s} className="shrink-0">
              <button type="button" onClick={() => ask(s)} className="min-h-11 rounded-full border border-ink/15 bg-cream px-4 text-sm font-semibold hover:border-lime">
                {s}
              </button>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={submit} className="border-t border-ink/10 bg-cream px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="flex items-center gap-2">
          <label htmlFor={`${titleId}-q`} className="sr-only">{c.label}</label>
          <input
            ref={input}
            id={`${titleId}-q`}
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={c.placeholder}
            autoComplete="off"
            maxLength={300}
            className="min-h-12 flex-1 rounded-full border border-ink/20 bg-paper px-4 text-base outline-none focus:border-lime-ink"
          />
          <button type="submit" aria-label={c.send} className="grid size-12 shrink-0 place-items-center rounded-full bg-lime text-lime-ink hover:bg-lime-light">
            <PaperPlaneRight weight="duotone" size={22} aria-hidden />
          </button>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-ink/75">
          <ShieldWarning weight="duotone" size={14} aria-hidden /> {c.privacy}
        </p>
      </form>
    </section>
  )
}
