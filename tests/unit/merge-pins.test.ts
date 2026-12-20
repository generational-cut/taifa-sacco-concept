import { describe, expect, it } from 'vitest'
import { mergePins, parseCsv, readRows, splitDataFile } from '../../scripts/merge-pins'

const list = [
  { name: 'Karatina', lat: -0.48, lng: 37.13, building: '', street: '', landmark: '', pinQuality: 'town' },
  { name: 'Nairobi', lat: -1.28, lng: 36.82, building: 'Aghro House', street: 'Moi Avenue', landmark: '', pinQuality: 'town' },
]

describe('merge-pins', () => {
  it('parses quoted CSV cells', () => {
    expect(parseCsv('a,b\n"x, y","say ""hi"""\n')).toEqual([['a', 'b'], ['x, y', 'say "hi"']])
  })

  it('sets exact pins from filled rows and leaves empty rows alone', () => {
    const rows = readRows('name,lat,lng,building,street,landmark\nKaratina,-0.4851,37.1302,,Kenyatta Road,"opposite the market"\nNairobi,,,,,\n')
    const { branches, changes } = mergePins(list, rows)
    expect(branches[0]).toMatchObject({ lat: -0.4851, lng: 37.1302, pinQuality: 'exact', street: 'Kenyatta Road', landmark: 'opposite the market' })
    expect(branches[1]).toEqual(list[1])
    expect(changes).toEqual(['Karatina: pin -0.4851, 37.1302 (exact)'])
  })

  it('refuses unknown names, half-filled rows and points outside Kenya', () => {
    const row = (name: string, lat: string, lng: string) => [{ name, lat, lng, building: '', street: '', landmark: '' }]
    expect(() => mergePins(list, row('Kisumu', '-0.1', '34.7'))).toThrow(/no branch called/)
    expect(() => mergePins(list, row('Karatina', '-0.48', ''))).toThrow(/both lat and lng/)
    expect(() => mergePins(list, row('Karatina', '37.13', '-0.48'))).toThrow(/inside Kenya/)
  })

  it('reads the real data file', async () => {
    const fs = await import('node:fs')
    const { head, list: data } = splitDataFile(fs.readFileSync('src/data/branches.ts', 'utf8'))
    expect(head).toMatch(/export const branches: import\('\.\/types'\)\.Branch\[\] = $/)
    expect(data.length).toBeGreaterThan(10)
  })
})
