// Home only: start fetching the hero photo before React renders (LCP). Paths match
// photos.mountKenya in src/lib/photos.ts (photo-credits.ts id "mount-kenya").
if (location.pathname === '/') {
  var l = document.createElement('link')
  l.rel = 'preload'
  l.as = 'image'
  l.imageSrcset = '/photos/mount-kenya-960.webp 960w, /photos/mount-kenya-1536.webp 1536w'
  l.imageSizes = '100vw'
  l.fetchPriority = 'high'
  document.head.appendChild(l)
}
