import L from 'leaflet'

// Custom pin: forest body with a lime ring; head office inverted. No Leaflet default images.
export function pinIcon(hq: boolean, selected: boolean) {
  const body = hq ? '#94C54B' : '#0B0E09'
  const ring = hq ? '#0B0E09' : '#94C54B'
  const size = selected ? 1.3 : hq ? 1.12 : 1
  const w = Math.round(34 * size)
  const h = Math.round(44 * size)
  return L.divIcon({
    className: `taifa-pin${selected ? ' is-selected' : ''}`,
    iconSize: [w, h],
    iconAnchor: [w / 2, h - 2],
    tooltipAnchor: [0, -h + 6],
    html: `<svg viewBox="0 0 34 44" width="${w}" height="${h}" aria-hidden="true">
      <path d="M17 1.5C8.4 1.5 1.5 8.4 1.5 17c0 10.9 12.4 23.8 14.3 25.7a1.7 1.7 0 0 0 2.4 0C20.1 40.8 32.5 27.9 32.5 17 32.5 8.4 25.6 1.5 17 1.5z" fill="${body}" stroke="${ring}" stroke-width="2.5"/>
      <circle cx="17" cy="17" r="6.5" fill="${ring}"/>
    </svg>`,
  })
}
