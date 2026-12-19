/**
 * Taifa's own logo, from taifasacco.coop (original kept at public/TAIFA-SACCO-LOGO-X-1.png).
 * The header uses the wordmark without the tagline, which is unreadable at header size;
 * the footer shows the full logo with "Your Sacco for all Seasons!" on a cream tile,
 * because the black rings disappear on forest green.
 */
export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  if (tone === 'dark') {
    return (
      <span className="inline-flex rounded-2xl bg-cream px-4 py-3">
        <img
          src="/brand/taifa-logo-400.webp"
          srcSet="/brand/taifa-logo-400.webp 400w, /brand/taifa-logo-800.webp 800w"
          sizes="200px"
          width={400}
          height={192}
          alt="Taifa Sacco logo"
          className="h-24 w-auto"
        />
      </span>
    )
  }
  return (
    <img
      src="/brand/taifa-mark-96.webp"
      srcSet="/brand/taifa-mark-96.webp 1x, /brand/taifa-mark-192.webp 2x"
      width={232}
      height={96}
      alt="Taifa Sacco logo"
      className="h-11 w-auto sm:h-12"
    />
  )
}
