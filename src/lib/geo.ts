export type LatLng = { lat: number; lng: number }
/** A position from the browser, with its accuracy radius in metres. */
export type Position = LatLng & { accuracy: number }

/** Worse than this and the visitor is told their location is approximate. */
export const COARSE_METRES = 1000

/** Straight-line distance in km. */
export function haversineKm(a: LatLng, b: LatLng): number {
  const R = 6371
  const rad = (d: number) => (d * Math.PI) / 180
  const dLat = rad(b.lat - a.lat)
  const dLng = rad(b.lng - a.lng)
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(s))
}

export function nearest<T extends LatLng>(from: LatLng, places: T[]): { place: T; km: number } | null {
  let best: { place: T; km: number } | null = null
  for (const place of places) {
    const km = haversineKm(from, place)
    if (!best || km < best.km) best = { place, km }
  }
  return best
}

export const OSRM_URL = 'https://router.project-osrm.org/route/v1/driving'

/** Driving distance and time from the public OSRM server. Throws if it is down, slow or finds no route. */
export async function drivingRoute(from: LatLng, to: LatLng, timeoutMs = 8000): Promise<{ km: number; minutes: number }> {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), timeoutMs)
  try {
    const url = `${OSRM_URL}/${from.lng},${from.lat};${to.lng},${to.lat}?overview=false`
    const res = await fetch(url, { signal: ctrl.signal })
    if (!res.ok) throw new Error(`OSRM ${res.status}`)
    const body = (await res.json()) as { code?: string; routes?: { distance: number; duration: number }[] }
    const route = body.routes?.[0]
    if (body.code !== 'Ok' || !route) throw new Error(`OSRM ${body.code ?? 'no route'}`)
    return { km: route.distance / 1000, minutes: route.duration / 60 }
  } finally {
    clearTimeout(timer)
  }
}

export type LocationError = 'denied' | 'unavailable' | 'unsupported'

/** Asks the browser for the visitor's position. Only call this from a tap. */
export function getPosition(): Promise<Position> {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) return reject('unsupported' satisfies LocationError)
    navigator.geolocation.getCurrentPosition(
      (p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude, accuracy: p.coords.accuracy }),
      (err) => reject((err.code === err.PERMISSION_DENIED ? 'denied' : 'unavailable') satisfies LocationError),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 5 * 60_000 },
    )
  })
}

/** Google Maps directions to a point, or to a place search when the point is only the town centre; opens the app on phones. */
export const directionsUrl = (to: LatLng | string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${typeof to === 'string' ? encodeURIComponent(to) : `${to.lat},${to.lng}`}`

export const formatKm = (km: number) => (km < 10 ? km.toFixed(1) : String(Math.round(km)))
