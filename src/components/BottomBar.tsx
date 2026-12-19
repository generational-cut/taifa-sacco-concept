import { ChatCircleDots, Check, Copy, MapPin, Phone } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { useI18n } from '../i18n/context'
import { contacts, telHref } from '../lib/site'

const item =
  'flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 px-1 text-[0.72rem] font-semibold leading-tight text-cream hover:bg-forest-3'

/** Fixed action bar shown on phones only. */
export function BottomBar() {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copyPaybill() {
    try {
      await navigator.clipboard.writeText(contacts.paybill)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard blocked: the number is already printed in the utility bar.
    }
  }

  return (
    <nav
      aria-label={t.quickActions}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-forest-3 bg-forest pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="flex">
        <li className="flex flex-1">
          <a href={telHref(contacts.phones[0])} className={item}>
            <Phone weight="duotone" size={22} className="text-lime" aria-hidden />
            {t.actions.call}
          </a>
        </li>
        <li className="flex flex-1">
          <button type="button" onClick={copyPaybill} className={item}>
            {copied ? (
              <Check weight="bold" size={22} className="text-lime" aria-hidden />
            ) : (
              <Copy weight="duotone" size={22} className="text-lime" aria-hidden />
            )}
            {copied ? t.actions.copied : t.actions.copyPaybill}
            <span className="sr-only"> {contacts.paybill}</span>
          </button>
        </li>
        <li className="flex flex-1">
          <Link to="/branches?nearest=1" className={item}>
            <MapPin weight="duotone" size={22} className="text-lime" aria-hidden />
            {t.actions.nearest}
          </Link>
        </li>
        <li className="flex flex-1">
          {/* The Ask Taifa chat panel arrives in Prompt 8; until then this goes to Contact. */}
          <Link to="/contact" className={item}>
            <ChatCircleDots weight="duotone" size={22} className="text-lime" aria-hidden />
            {t.actions.ask}
          </Link>
        </li>
      </ul>
      <p role="status" aria-live="polite" className="sr-only">
        {copied ? t.actions.copiedAnnounce : ''}
      </p>
    </nav>
  )
}
