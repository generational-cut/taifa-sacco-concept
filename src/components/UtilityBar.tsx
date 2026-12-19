import { Clock, DeviceMobile, Phone } from '@phosphor-icons/react'
import { useI18n } from '../i18n/context'
import { contacts, telHref } from '../lib/site'

export function UtilityBar() {
  const { t } = useI18n()
  const { hours } = contacts

  return (
    <div className="bg-forest text-cream text-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-x-6 px-4 sm:px-6">
        <ul className="flex flex-wrap items-center gap-x-5">
          {contacts.phones.map((phone, i) => (
            <li key={phone} className={i > 0 ? 'hidden sm:block' : undefined}>
              <a href={telHref(phone)} className="inline-flex min-h-11 items-center gap-1.5 hover:text-lime-light">
                <Phone weight="duotone" aria-hidden className="size-4 text-lime" />
                <span className="sr-only">{t.util.call}: </span>
                {phone}
              </a>
            </li>
          ))}
          <li className="inline-flex min-h-11 items-center gap-1.5">
            <DeviceMobile weight="duotone" aria-hidden className="size-4 text-lime" />
            {t.util.paybill} <strong className="font-bold tracking-wide">{contacts.paybill}</strong>
          </li>
        </ul>
        <p className="hidden items-center gap-1.5 lg:inline-flex">
          <Clock weight="duotone" aria-hidden className="size-4 text-lime" />
          <span className="sr-only">{t.util.hours}: </span>
          {t.util.weekdays} {hours.weekdays} · {t.util.saturday} {hours.saturday} · {t.util.sunday}{' '}
          {hours.sunday === 'closed' ? t.util.closed : hours.sunday}
        </p>
      </div>
    </div>
  )
}
