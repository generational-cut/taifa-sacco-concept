// Merges exact branch pins from branch-pins.csv into src/data/branches.ts.
//
//   1. Stand at the branch door (or find it on OpenStreetMap) and fill lat,lng in branch-pins.csv.
//      building, street and landmark are optional; a filled cell replaces the value in branches.ts.
//   2. npm run pins
//
// Rows with lat and lng filled get pinQuality "exact". Rows left empty are not touched.
// Run with Node 23.6 or later (TypeScript runs natively).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export type PinRow = { name: string; lat: string; lng: string; building: string; street: string; landmark: string }
type BranchRecord = Record<string, unknown> & { name: string }

const COLUMNS = ['name', 'lat', 'lng', 'building', 'street', 'landmark'] as const

/** Parses CSV with quoted fields ("Nyeri–Nyahururu Road, near X"). */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let quoted = false
  const endRow = () => {
    row.push(cell)
    rows.push(row)
    row = []
    cell = ''
  }
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"'
        i++
      } else if (ch === '"') quoted = false
      else cell += ch
    } else if (ch === '"') quoted = true
    else if (ch === ',') {
      row.push(cell)
      cell = ''
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++
      endRow()
    } else cell += ch
  }
  if (cell || row.length) endRow()
  return rows.filter((r) => r.some((c) => c.trim()))
}

export function readRows(text: string): PinRow[] {
  const [header, ...rows] = parseCsv(text)
  const at = COLUMNS.map((c) => header.findIndex((h) => h.trim().toLowerCase() === c))
  if (at.some((i) => i < 0)) throw new Error(`branch-pins.csv needs the columns ${COLUMNS.join(',')}`)
  return rows.map((r) => Object.fromEntries(COLUMNS.map((c, k) => [c, (r[at[k]] ?? '').trim()])) as PinRow)
}

/** Kenya, with a margin: catches swapped or mistyped coordinates. */
const inKenya = (lat: number, lng: number) => lat > -5 && lat < 5.5 && lng > 33.5 && lng < 42.5

/** Returns the updated list and one line per change. Throws on an unknown name or a bad coordinate. */
export function mergePins<T extends BranchRecord>(branches: T[], rows: PinRow[]): { branches: T[]; changes: string[] } {
  const changes: string[] = []
  const byName = new Map(rows.map((r) => [r.name, r]))
  for (const r of rows) {
    if (!branches.some((b) => b.name === r.name)) throw new Error(`branch-pins.csv: no branch called "${r.name}"`)
  }
  const out = branches.map((b) => {
    const r = byName.get(b.name)
    if (!r) return b
    const next: BranchRecord = { ...b }
    for (const k of ['building', 'street', 'landmark'] as const) if (r[k]) next[k] = r[k]
    if (r.lat || r.lng) {
      const lat = Number(r.lat)
      const lng = Number(r.lng)
      if (!r.lat || !r.lng || !Number.isFinite(lat) || !Number.isFinite(lng) || !inKenya(lat, lng)) {
        throw new Error(`branch-pins.csv: "${b.name}" needs both lat and lng inside Kenya (got ${r.lat || '?'}, ${r.lng || '?'})`)
      }
      next.lat = lat
      next.lng = lng
      next.pinQuality = 'exact'
    }
    if (JSON.stringify(next) !== JSON.stringify(b)) changes.push(`${b.name}: ${next.pinQuality === 'exact' && r.lat ? `pin ${next.lat}, ${next.lng} (exact)` : 'address'}`)
    return next as T
  })
  return { branches: out, changes }
}

/** Splits branches.ts into its header and the JSON array. */
export function splitDataFile(source: string): { head: string; list: BranchRecord[] } {
  const eq = source.indexOf('= [', source.indexOf('export const branches'))
  const start = eq < 0 ? -1 : eq + 2
  const end = source.lastIndexOf(']')
  if (start < 0 || end < start) throw new Error('src/data/branches.ts: could not find the branches array')
  return { head: source.slice(0, start), list: JSON.parse(source.slice(start, end + 1)) as BranchRecord[] }
}

function main() {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
  const csvPath = path.join(root, 'branch-pins.csv')
  const dataPath = path.join(root, 'src/data/branches.ts')
  const { head, list } = splitDataFile(fs.readFileSync(dataPath, 'utf8'))
  const { branches, changes } = mergePins(list, readRows(fs.readFileSync(csvPath, 'utf8')))
  if (!changes.length) {
    console.log('No filled rows in branch-pins.csv: nothing to merge.')
    return
  }
  fs.writeFileSync(dataPath, `${head}${JSON.stringify(branches, null, 2)};\n`)
  console.log(`Updated src/data/branches.ts:\n  ${changes.join('\n  ')}`)
  const left = branches.filter((b) => b.pinQuality !== 'exact').map((b) => b.name)
  if (left.length) console.log(`Still on town pins: ${left.join(', ')}`)
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) main()
