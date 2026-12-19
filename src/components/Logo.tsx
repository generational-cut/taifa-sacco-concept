import { useState } from 'react'

const LOGO_SRC = '/taifa-logo.png'

/**
 * Taifa logo from public/taifa-logo.png. If the file is missing or fails to load,
 * it falls back to a simple mark and wordmark so the header never shows a broken image.
 */
export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const [failed, setFailed] = useState(false)
  const dark = tone === 'dark'

  if (!failed) {
    return (
      <span className={dark ? 'inline-flex rounded-xl bg-cream px-3 py-2' : 'inline-flex'}>
        <img
          src={LOGO_SRC}
          alt="Taifa Sacco logo"
          className="h-11 w-auto"
          onError={() => setFailed(true)}
        />
      </span>
    )
  }

  return (
    <span className="flex items-center gap-2.5" role="img" aria-label="Taifa Sacco logo">
      <svg viewBox="0 0 64 64" className="size-10 shrink-0" aria-hidden>
        <rect width="64" height="64" rx="14" fill={dark ? '#9BC53D' : '#0F2A16'} />
        <path d="M18 20h28v7H35.5v21h-7V27H18z" fill={dark ? '#0F2A16' : '#9BC53D'} />
      </svg>
      <span className="leading-tight" aria-hidden>
        <span className={`block text-lg font-extrabold tracking-tight ${dark ? 'text-cream' : 'text-forest'}`}>Taifa Sacco</span>
        <span className={`block text-xs font-medium ${dark ? 'text-cream/80' : 'text-ink/70'}`}>DT Sacco · Nyeri</span>
      </span>
    </span>
  )
}
