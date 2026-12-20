import { ChatCircleDots } from '@phosphor-icons/react'
import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useI18n } from '../i18n/context'
import { BottomBar } from './BottomBar'
import { ChatContext } from './chat/state'
import { Footer } from './Footer'
import { MottoBand } from './MottoBand'
import { Header } from './Header'
import { UtilityBar } from './UtilityBar'

// The chat (panel and knowledge base) loads the first time someone opens it.
const ChatPanel = lazy(() => import('./chat/ChatPanel').then((m) => ({ default: m.ChatPanel })))

export function Layout() {
  const { t } = useI18n()
  const { pathname, hash } = useLocation()
  const [chatOpen, setChatOpen] = useState(false)
  const closeChat = useCallback(() => setChatOpen(false), [])
  const chat = useMemo(() => ({ open: () => setChatOpen(true) }), [])

  // New page: start at the top, or at the #section the link points to.
  // Pages load on demand, so a #target may appear a moment after the route changes: watch for it briefly.
  useEffect(() => {
    const id = hash ? decodeURIComponent(hash.slice(1)) : ''
    const found = id && document.getElementById(id)
    if (found) return found.scrollIntoView()
    window.scrollTo(0, 0)
    if (!id) return
    const main = document.getElementById('main')!
    const watch = new MutationObserver(() => {
      const target = document.getElementById(id)
      if (!target) return
      watch.disconnect()
      target.scrollIntoView()
    })
    watch.observe(main, { childList: true, subtree: true })
    const stop = window.setTimeout(() => watch.disconnect(), 4000)
    return () => {
      watch.disconnect()
      window.clearTimeout(stop)
    }
  }, [pathname, hash])

  return (
    <ChatContext value={chat}>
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
        <Suspense fallback={<div aria-busy="true" className="min-h-[70svh] bg-forest" />}>
          <Outlet />
        </Suspense>
      </main>
      <MottoBand />
      <Footer />
      <BottomBar />
      {!chatOpen && (
        <button
          type="button"
          onClick={chat.open}
          className="fixed right-6 bottom-6 z-40 hidden min-h-14 items-center gap-2 rounded-full bg-forest pr-6 pl-5 font-bold text-cream shadow-[0_18px_40px_-14px_rgb(11_14_9/0.6)] transition hover:-translate-y-0.5 md:inline-flex"
        >
          <ChatCircleDots weight="duotone" size={24} className="text-lime" aria-hidden />
          {t.chat.open}
        </button>
      )}
      {chatOpen && (
        <Suspense fallback={null}>
          <ChatPanel open onClose={closeChat} />
        </Suspense>
      )}
    </div>
    </ChatContext>
  )
}
