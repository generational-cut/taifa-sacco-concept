import { useEffect, useRef, useState } from 'react'

export const brandAlt = 'Taifa Sacco 3D logo: Your Sacco for all Seasons'

/**
 * The 3D brand scene (public/brand/taifa-3d-logo*). 800 px WebP on phones, full size above 640 px.
 * Zooms in gently the first time it scrolls into view, with a slight scroll parallax where the browser
 * supports scroll-driven animations. Both are off under prefers-reduced-motion (see .brand-zoom in index.css).
 */
export function BrandPicture({ className = '', eager = false }: { className?: string; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setSeen(true)
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`overflow-hidden rounded-[2rem] bg-cream shadow-[0_30px_60px_-25px_rgb(11_14_9/0.45),0_12px_24px_-12px_rgb(11_14_9/0.25)] ${className}`}
    >
      <picture>
        <source media="(max-width: 639px)" srcSet="/brand/taifa-3d-logo-800.webp" type="image/webp" />
        <source srcSet="/brand/taifa-3d-logo.webp" type="image/webp" />
        <img
          src="/brand/taifa-3d-logo.png"
          alt={brandAlt}
          width={1264}
          height={1264}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className={`brand-zoom aspect-square size-full object-cover ${seen ? 'is-seen' : ''}`}
        />
      </picture>
    </div>
  )
}
