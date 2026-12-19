import { contacts } from '../lib/site'

// Text wordmark only: the real Taifa logo is not used in this concept.
export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 64 64" className="size-10 shrink-0" aria-hidden>
        <rect width="64" height="64" rx="14" fill={dark ? '#9BC53D' : '#0F2A16'} />
        <path d="M18 20h28v7H35.5v21h-7V27H18z" fill={dark ? '#0F2A16' : '#9BC53D'} />
      </svg>
      <span className="leading-tight">
        <span className={`block text-lg font-extrabold tracking-tight ${dark ? 'text-cream' : 'text-forest'}`}>Taifa Sacco</span>
        <span className={`block text-xs font-medium ${dark ? 'text-cream/80' : 'text-ink/70'}`}>
          <span className="sr-only">{contacts.name}. </span>
          <span aria-hidden>DT Sacco · Nyeri</span>
        </span>
      </span>
    </span>
  )
}
