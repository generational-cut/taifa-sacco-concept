import { ChatCircleDots } from '@phosphor-icons/react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useI18n } from '../i18n/context'
import { BottomBar } from './BottomBar'
import { ChatPanel } from './chat/ChatPanel'
import { ChatContext } from './chat/state'
import { Footer } from './Footer'
import { MottoBand } from './MottoBand'
import { Header } from './Header'
import { UtilityBar } from './UtilityBar'

export function Layout() {
  const { t } = useI18n()
  const { pathname, hash } = useLocation()
  const [chatOpen, setChatOpen] = useState(false)
  const closeChat = useCallback(() => setChatOpen(false), [])
  const chat = useMemo(() => ({ open: () => setChatOpen(true) }), [])

  // New page: start at the top, or at the #section the link points to.
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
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
        <Outlet />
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
      <ChatPanel open={chatOpen} onClose={closeChat} />
    </div>
    </ChatContext>
  )
}
