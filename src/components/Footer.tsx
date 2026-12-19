import { FacebookLogo, XLogo } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { useI18n } from '../i18n/context'
import { footerNav } from '../lib/nav'
import { photos } from '../lib/photos'
import { contacts, telHref } from '../lib/site'
import { Logo } from './Logo'

const heading = 'mb-3 text-sm font-bold uppercase tracking-wider text-lime-light'
const link = 'inline-flex min-h-11 items-center hover:text-lime-light underline-offset-4 hover:underline'

export function Footer() {
  const { t } = useI18n()
  const { hours } = contacts

  return (
    <footer className="bg-forest pb-[calc(3.5rem+env(safe-area-inset-bottom))] text-cream md:pb-0">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <Logo tone="dark" />
          <p className="text-lg">
            {contacts.tagline}. <span className="accent text-xl text-lime-light">{contacts.promise}.</span>
          </p>
        </div>

        <nav aria-label={t.footerNav} className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {footerNav.map((col) => (
            <div key={col.heading}>
              <h2 className={heading}>{t.footer[col.heading]}</h2>
              <ul>
                {col.links.map(({ key, to }) => (
                  <li key={to}>
                    <Link to={to} className={link}>
                      {t.nav[key]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className={heading}>{t.footer.visit}</h2>
            <address className="space-y-1 not-italic">
              <p className="font-semibold">{t.footer.headOffice}</p>
              <p>{contacts.headOffice}</p>
              <p>{contacts.poBox}</p>
            </address>
            <p className="mt-3 text-sm text-cream/85">
              {t.util.weekdays} {hours.weekdays}
              <br />
              {t.util.saturday} {hours.saturday}
              <br />
              {t.util.sunday} {hours.sunday === 'closed' ? t.util.closed : hours.sunday}
            </p>
            <Link to="/branches" className={`${link} font-semibold`}>
              {t.footer.allBranches} →
            </Link>
          </div>

          <div>
            <h2 className={heading}>{t.footer.touch}</h2>
            <ul>
              {contacts.phones.map((phone) => (
                <li key={phone}>
                  <a href={telHref(phone)} className={link}>
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-2">
              {t.util.paybill} <strong>{contacts.paybill}</strong>
            </p>
            <p className="mt-1">
              {t.footer.ussd} <strong>{contacts.ussd}</strong>
            </p>
            <ul className="mt-3 flex gap-2">
              {contacts.social.facebook && (
                <li>
                  <a href={contacts.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex size-11 items-center justify-center rounded-full bg-forest-3 hover:bg-forest-2">
                    <FacebookLogo weight="duotone" size={22} aria-hidden />
                    <span className="sr-only">Facebook</span>
                  </a>
                </li>
              )}
              {contacts.social.x && (
                <li>
                  <a href={contacts.social.x} target="_blank" rel="noopener noreferrer" className="inline-flex size-11 items-center justify-center rounded-full bg-forest-3 hover:bg-forest-2">
                    <XLogo weight="duotone" size={22} aria-hidden />
                    <span className="sr-only">X</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </nav>

        <div className="mt-12 border-t border-cream/15 pt-6 text-sm text-cream/85">
          <p>
            © {contacts.name} · {contacts.regulator}
          </p>
          <p className="mt-2 max-w-3xl">{t.footer.concept}</p>
          <p className="mt-3 max-w-4xl text-xs leading-relaxed text-cream/75">
            {t.footer.photos}{' '}
            {Object.values(photos).map((p, i, all) => (
              <span key={p.page}>
                <a href={p.page} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-lime-light">
                  {p.credit}
                </a>{' '}
                ({p.license}){i < all.length - 1 ? '; ' : '.'}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  )
}
