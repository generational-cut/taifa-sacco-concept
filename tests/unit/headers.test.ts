import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// Cloudflare serves these from public/_headers (copied into dist/); wrangler.jsonc keeps SPA routing.
const headers = readFileSync(new URL('../../public/_headers', import.meta.url), 'utf8')
const wrangler = readFileSync(new URL('../../wrangler.jsonc', import.meta.url), 'utf8')

describe('Cloudflare config', () => {
  it('applies every security header to /*', () => {
    expect(headers).toMatch(/^\/\*$/m)
    for (const h of ['Strict-Transport-Security', 'Content-Security-Policy', 'X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy', 'X-Content-Type-Options'])
      expect(headers, h).toMatch(new RegExp(`^  ${h}: \\S`, 'm'))
  })
  it('lets the map tiles and OSRM through the CSP, and nothing else outside', () => {
    expect(headers).toContain("img-src 'self' data: https://tile.openstreetmap.org https://*.tile.openstreetmap.org;")
    expect(headers).toContain("connect-src 'self' https://router.project-osrm.org;")
    expect(headers).toContain("script-src 'self';")
  })
  it('keeps single-page-app routing and no preview URLs', () => {
    expect(wrangler).toMatch(/"not_found_handling":\s*"single-page-application"/)
    expect(wrangler).toMatch(/"preview_urls":\s*false/)
    expect(wrangler).toMatch(/"directory":\s*"\.\/dist"/)
  })
})
