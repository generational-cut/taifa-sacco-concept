import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect, useMemo } from 'react'
import { CircleMarker, MapContainer, Marker, TileLayer, Tooltip, useMap } from 'react-leaflet'
import type { LatLng } from '../../lib/geo'
import { isHeadOffice, type PinnedBranch } from './types'

// Custom pin: forest body with a lime ring; head office inverted. No Leaflet default images.
function pinIcon(hq: boolean, selected: boolean) {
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

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Moves the map to the selected branch, leaving room for the card on wide screens. */
function FocusOn({ target }: { target: PinnedBranch | null }) {
  const map = useMap()
  useEffect(() => {
    if (!target) return
    map.invalidateSize({ pan: false }) // the map box gets shorter on phones when a card opens
    const zoom = Math.max(map.getZoom(), 12)
    let center = L.latLng(target.lat, target.lng)
    if (window.matchMedia('(min-width: 1024px)').matches) {
      center = map.unproject(map.project(center, zoom).add([190, 0]), zoom)
    }
    if (reducedMotion()) map.setView(center, zoom)
    else map.flyTo(center, zoom, { duration: 0.8 })
  }, [target, map])
  return null
}

type Props = {
  branches: PinnedBranch[]
  selected: PinnedBranch | null
  onSelect: (b: PinnedBranch) => void
  you: LatLng | null
  youLabel: string
  label: string
}

export default function BranchMap({ branches, selected, onSelect, you, youLabel, label }: Props) {
  const bounds = useMemo(() => L.latLngBounds(branches.map((b) => [b.lat, b.lng])), [branches])

  return (
    <div role="region" aria-label={label} className="size-full">
      <MapContainer
        bounds={bounds}
        boundsOptions={{ padding: [36, 36] }}
        scrollWheelZoom={false}
        className="size-full"
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          maxZoom={19}
        />
        {branches.map((b) => {
          const isSel = selected?.name === b.name
          return (
            <Marker
              key={b.name}
              position={[b.lat, b.lng]}
              icon={pinIcon(isHeadOffice(b), isSel)}
              title={b.name}
              zIndexOffset={isSel ? 1000 : isHeadOffice(b) ? 500 : 0}
              eventHandlers={{ click: () => onSelect(b) }}
            >
              <Tooltip direction="top" className="taifa-tip">
                {b.name}
              </Tooltip>
            </Marker>
          )
        })}
        {you && (
          <CircleMarker center={[you.lat, you.lng]} radius={9} pathOptions={{ color: '#0B0E09', weight: 3, fillColor: '#B7D86A', fillOpacity: 1 }}>
            <Tooltip direction="top" permanent className="taifa-tip">
              {youLabel}
            </Tooltip>
          </CircleMarker>
        )}
        <FocusOn target={selected} />
      </MapContainer>
    </div>
  )
}
