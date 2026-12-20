/**
 * Taifa's 3D brand logo, cropped from the brand scene (public/brand/taifa-3d-logo.png).
 * The header uses the lettering without the tagline, which is unreadable at header size;
 * the footer shows the lettering with "Your Sacco for all Seasons!". Both sit on the scene's own
 * cream wall, as a rounded tile. The flat web logo stays at public/TAIFA-SACCO-LOGO-X-1.png.
 */
export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  if (tone === 'dark') {
    return (
      <img
        src="/brand/taifa-3d-lockup-400.webp"
        srcSet="/brand/taifa-3d-lockup-400.webp 400w, /brand/taifa-3d-lockup-800.webp 800w"
        sizes="180px"
        width={400}
        height={296}
        alt="Taifa Sacco logo"
        className="h-32 w-auto rounded-2xl"
      />
    )
  }
  return (
    <img
      // 400 px wide for a logo shown at about 100 px: sharp at 2x and up (19 KB).
      src="/brand/taifa-3d-mark-400.webp"
      width={400}
      height={255}
      alt="Taifa Sacco logo"
      className="h-12 w-auto rounded-lg sm:h-16"
    />
  )
}
