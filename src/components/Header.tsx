import { List, X } from '@phosphor-icons/react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { useI18n } from '../i18n/context'
import { mainNav } from '../lib/nav'
import { LanguageToggle } from './LanguageToggle'
import { Logo } from './Logo'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex min-h-11 items-center rounded-md px-3 text-[0.95rem] font-semibold transition-colors ${
    isActive ? 'bg-leaf text-lime-ink' : 'text-ink hover:bg-leaf hover:text-lime-ink'
  }`

export function Header() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
        <Link to="/" onClick={close} className="shrink-0 rounded-md">
          <Logo />
        </Link>

        <nav aria-label={t.mainNav} className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {mainNav.map(({ key, to }) => (
              <li key={to}>
                <NavLink to={to} end={to === '/'} className={linkClass}>
                  {t.nav[key]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <Link
            to="/membership"
            className="hidden min-h-11 items-center rounded-full bg-lime px-5 font-bold text-lime-ink transition-colors hover:bg-lime-light sm:inline-flex"
          >
            {t.becomeMember}
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md text-ink hover:bg-leaf xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={26} aria-hidden /> : <List size={26} aria-hidden />}
            <span className="sr-only">{open ? t.closeMenu : t.menu}</span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label={t.mainNav}
        hidden={!open}
        className="max-h-[calc(100dvh-8rem)] overflow-y-auto border-t border-ink/10 bg-paper xl:hidden"
      >
        <ul className="mx-auto grid max-w-7xl gap-1 px-4 py-3 sm:grid-cols-2 sm:px-6">
          {mainNav.map(({ key, to }) => (
            <li key={to}>
              <NavLink to={to} end={to === '/'} onClick={close} className={(s) => `${linkClass(s)} w-full`}>
                {t.nav[key]}
              </NavLink>
            </li>
          ))}
          <li className="sm:col-span-2 sm:hidden">
            <Link
              to="/membership"
              onClick={close}
              className="mt-2 flex min-h-12 items-center justify-center rounded-full bg-lime px-5 font-bold text-lime-ink"
            >
              {t.becomeMember}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
