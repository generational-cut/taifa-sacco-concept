import type { ReactNode } from 'react'
import { useI18n } from '../i18n/context'

type Props = { title: string; accent?: string; children?: ReactNode }

/** Page heading band and body. Every page has exactly one <h1>, here. */
export function PageShell({ title, accent, children }: Props) {
  const { t } = useI18n()
  return (
    <>
      <title>{`${accent ? `${title} ${accent}` : title} · Taifa Sacco`}</title>
      <section className="bg-gradient-to-br from-forest via-forest-2 to-forest-3 text-cream">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            {title}
            {accent && (
              <>
                {' '}
                <span className="accent text-lime-light">{accent}</span>
              </>
            )}
          </h1>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {children ?? <p className="text-lg text-ink/80">{t.pages.comingSoon}</p>}
      </div>
    </>
  )
}
