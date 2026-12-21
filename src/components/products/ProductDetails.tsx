import { ArrowRight, ArrowUpRight, X, type Icon } from '@phosphor-icons/react'
import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router'
import { productDetails } from '../../data/product-details'
import { useI18n } from '../../i18n/context'
import { sourceHost } from '../../lib/news'
import { dataName } from '../../i18n/names'

/** The one-line description, or "Ask at any branch" when Taifa publishes none. */
function useProductLine(name: string): string {
  const { t } = useI18n()
  return productDetails[name]?.description || t.home.products.details.ask
}

export function ProductLine({ name, className }: { name: string; className: string }) {
  return <p className={className}>{useProductLine(name)}</p>
}

/**
 * "See details →": opens a panel with the description, who it is for, the source, and
 * "Confirmed at your branch" for rates and fees. A native <dialog> traps focus, closes on Escape
 * and hands focus back to this button.
 */
export function DetailsButton({ name, icon: I, className }: { name: string; icon: Icon; className: string }) {
  const { t } = useI18n()
  const d = t.home.products.details
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const info = productDetails[name]

  useEffect(() => {
    if (open && ref.current && !ref.current.open) ref.current.showModal()
  }, [open])

  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)} className={className}>
        {t.home.products.cardCta}
        <ArrowRight weight="bold" size={15} aria-hidden className="transition-transform group-hover:translate-x-1" />
        <span className="sr-only">: {dataName(t, name)}</span>
      </button>
      {open && (
        <dialog
          ref={ref}
          aria-labelledby={titleId}
          onClose={() => setOpen(false)}
          // A click on the backdrop lands on the dialog itself.
          onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
          className="chat-up m-0 mt-auto w-full max-w-none rounded-t-[2rem] bg-paper p-0 text-ink backdrop:bg-ink/60 sm:m-auto sm:max-w-lg sm:rounded-[2rem]"
        >
          <div className="relative p-6 sm:p-8">
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="absolute top-4 right-4 grid size-11 place-items-center rounded-full text-ink/70 hover:bg-ink/5 hover:text-ink"
            >
              <X size={20} weight="bold" aria-hidden />
              <span className="sr-only">{d.close}</span>
            </button>
            <span className="grid size-12 place-items-center rounded-2xl bg-lime text-lime-ink">
              <I weight="duotone" size={26} aria-hidden />
            </span>
            <h2 id={titleId} className="mt-4 pr-10 text-2xl font-bold tracking-tight">
              {dataName(t, name)}
            </h2>
            <p className="mt-2 text-lg text-ink/80">{info?.description || d.ask}</p>

            <dl className="mt-6 space-y-4 border-t border-ink/10 pt-5">
              <div>
                <dt className="text-xs font-bold tracking-[0.14em] text-lime-ink uppercase">{d.who}</dt>
                <dd className="mt-1 font-semibold">{info?.who || d.ask}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-[0.14em] text-lime-ink uppercase">{d.rates}</dt>
                <dd className="mt-1 font-semibold">{d.pending}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-[0.14em] text-lime-ink uppercase">{d.source}</dt>
                <dd className="mt-1 text-sm">
                  {info?.source ? (
                    <a href={info.source} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-semibold text-lime-ink underline underline-offset-2">
                      {sourceHost(info.source)}
                      {new URL(info.source).pathname.replace(/\/$/, '')}
                      <ArrowUpRight weight="bold" size={13} aria-hidden />
                    </a>
                  ) : (
                    <span className="text-ink/70">{d.noSource}</span>
                  )}
                </dd>
              </div>
            </dl>

            <Link to="/branches" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 font-bold text-cream transition hover:bg-forest-3">
              {d.branch} <ArrowRight weight="bold" size={16} aria-hidden />
            </Link>
          </div>
        </dialog>
      )}
    </>
  )
}
