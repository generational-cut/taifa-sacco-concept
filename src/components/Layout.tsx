import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useI18n } from '../i18n/context'
import { BottomBar } from './BottomBar'
import { Footer } from './Footer'
import { MottoBand } from './MottoBand'
import { Header } from './Header'
import { UtilityBar } from './UtilityBar'

export function Layout() {
  const { t } = useI18n()
  const { pathname } = useLocation()

  // New page: start at the top.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-lime focus:px-4 focus:py-3 focus:font-bold focus:text-lime-ink"
      >
        {t.skipToContent}
      </a>
      <UtilityBar />
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <MottoBand />
      <Footer />
      <BottomBar />
    </div>
  )
}
