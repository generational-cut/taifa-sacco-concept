import { ArrowRight, Bus, Cow, GraduationCap, Leaf, Plant, Storefront, type Icon } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { useI18n } from '../../i18n/context'
import { audiences, type AudienceKey } from '../../lib/home'
import { photos, type Photo } from '../../lib/photos'
import { SectionHeading } from './SectionHeading'

type Tile = { icon: Icon; photo?: Photo; position?: string; span?: string }

// Dairy and matatu tiles use icons: the Commons photos for them show identifiable people (rule 6).
const tiles: Record<AudienceKey, Tile> = {
  farmers: { icon: Plant, photo: photos.nyeriFarmland, position: 'object-[45%_center]', span: 'md:row-span-2' },
  tea: { icon: Leaf, photo: photos.teaKaratina, position: 'object-bottom' },
  dairy: { icon: Cow },
  schools: { icon: GraduationCap, photo: photos.bishopGatimu, position: 'object-[30%_center]' },
  matatus: { icon: Bus },
  business: { icon: Storefront, photo: photos.produceStall, position: 'object-[center_60%]', span: 'md:col-span-2 lg:col-span-3' },
}

const alts: Partial<Record<AudienceKey, string>> = {
  farmers: 'Maize fields near Nyeri with Mount Kenya on the horizon',
  tea: 'Rows of green tea leaves in Karatina',
  schools: 'The gate of Bishop Gatimu Ngandu Girls High School',
  business: 'A market stall stacked with tomatoes, peppers, apples and watermelons',
}

export function ServeMosaic() {
  const { t } = useI18n()
  return (
    <section aria-labelledby="serve-title" className="bg-paper py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading id="serve-title" eyebrow={t.home.serve.eyebrow} title={t.home.serve.title} accent={t.home.serve.accent} lead={t.home.serve.lead} />

        <ul className="grid auto-rows-[260px] gap-4 md:grid-cols-2 md:auto-rows-[250px] lg:grid-cols-3 lg:auto-rows-[290px]">
          {audiences.map(({ key, products }) => {
            const { icon: I, photo, position, span } = tiles[key]
            return (
              <li key={key} className={`group relative isolate flex items-end overflow-hidden rounded-3xl bg-gradient-to-br from-forest-3 to-forest text-cream ${span ?? ''}`}>
                {photo ? (
                  <img
                    src={photo.src}
                    srcSet={photo.srcSet}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    alt={alts[key] ?? ''}
                    loading="lazy"
                    className={`absolute inset-0 -z-20 size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 ${position ?? ''}`}
                  />
                ) : (
                  <I aria-hidden weight="duotone" className="absolute -top-6 -right-6 -z-20 size-56 text-lime/25 transition-transform duration-700 group-hover:rotate-6" />
                )}
                <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(11_14_9/0)_20%,rgb(11_14_9/0.72)_55%,rgb(11_14_9/0.96)_100%)]" />
                <div className="p-5 lg:p-6">
                  <h3 className="inline-flex items-center gap-2 rounded-full bg-lime px-3.5 py-2 text-sm font-bold text-lime-ink">
                    <I weight="duotone" size={18} aria-hidden />
                    {t.home.serve.audiences[key]}
                  </h3>
                  <p className="mt-3 text-[0.95rem] text-cream">
                    <span className="text-cream/80">{t.home.suggested}: </span>
                    {products.map((p) => p.name).join(' · ')}
                  </p>
                  <Link to="/products" className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-lime-light hover:text-lime">
                    {t.home.products.all}
                    <ArrowRight weight="bold" size={15} aria-hidden className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
