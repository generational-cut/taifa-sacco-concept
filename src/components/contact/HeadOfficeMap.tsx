import 'leaflet/dist/leaflet.css'
import { MapContainer, Marker, TileLayer } from 'react-leaflet'
import { pinIcon } from '../branches/pin'

/** Small static map of the head office (lazy-loaded with Leaflet). */
export default function HeadOfficeMap({ lat, lng, label }: { lat: number; lng: number; label: string }) {
  return (
    <MapContainer center={[lat, lng]} zoom={15} scrollWheelZoom={false} className="isolate h-64 w-full rounded-2xl sm:h-80" aria-label={label}>
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={[lat, lng]} icon={pinIcon(true, true)} title={label} />
    </MapContainer>
  )
}
