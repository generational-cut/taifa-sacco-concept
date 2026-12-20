import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect, useMemo } from 'react'
import { CircleMarker, MapContainer, Marker, TileLayer, Tooltip, useMap } from 'react-leaflet'
import type { LatLng } from '../../lib/geo'
import { pinIcon } from './pin'
import { isHeadOffice, type PinnedBranch } from './types'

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
          <CircleMarker center={[you.lat, you.lng]} radius={9} pathOptions={{ color: '#0F2A16', weight: 3, fillColor: '#B7D86A', fillOpacity: 1 }}>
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
