import { describe, expect, it } from 'vitest'
import { app } from './app.js'

// Phase 1 completion criteria: specs/2026-12-06-hello-hono/validation.md

// Breakpoints agreed in specs/tech-stack.md ("반응형 디자인")
const BREAKPOINTS = ['40rem', '64rem']

async function mediaQueries(): Promise<string[]> {
  const css = await (await app.request('/public/styles.css')).text()
  return css.match(/@media[^{]+/g) ?? []
}

describe('GET /', () => {
  it('returns the home page as HTML (criterion 3)', async () => {
    const res = await app.request('/')

    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toMatch(/^text\/html/)

    const body = await res.text()
    expect(body).toContain('<h1>AgentClinic</h1>')
    expect(body).toContain('AgentClinic is open for business')
  })

  it('renders inside the shared layout (criterion 6)', async () => {
    const body = await (await app.request('/')).text()

    expect(body.startsWith('<!DOCTYPE html>')).toBe(true)
    expect(body).toMatch(/<head>.*<link rel="stylesheet" href="\/public\/styles\.css"\/?>.*<\/head>/s)
    expect(body).toMatch(/<header[\s>].*<main[\s>].*<\/main>.*<footer[\s>]/s)
    expect(body).toMatch(/<main[\s>].*<h1>AgentClinic<\/h1>.*<\/main>/s)
  })

  it('lets the page scale to the device width (criterion 10)', async () => {
    const body = await (await app.request('/')).text()

    expect(body).toMatch(
      /<head>.*<meta name="viewport" content="width=device-width, initial-scale=1"\/?>.*<\/head>/s,
    )
  })
})

describe('GET /public/*', () => {
  it('serves the stylesheet as CSS (criterion 7)', async () => {
    const res = await app.request('/public/styles.css')

    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toMatch(/^text\/css/)
  })

  it('styles mobile first, adding wider layouts with min-width queries (criterion 10)', async () => {
    const queries = await mediaQueries()

    expect(queries.some((query) => query.includes('min-width'))).toBe(true)
    expect(queries.filter((query) => query.includes('max-width'))).toEqual([])
  })

  it('uses only the agreed breakpoints (criterion 10)', async () => {
    const breakpoints = (await mediaQueries()).flatMap((query) =>
      [...query.matchAll(/min-width:\s*([^)\s]+)/g)].map((match) => match[1]),
    )

    expect(breakpoints.filter((breakpoint) => !BREAKPOINTS.includes(breakpoint))).toEqual([])
  })

  it('returns 404 for a missing file', async () => {
    const res = await app.request('/public/missing.css')

    expect(res.status).toBe(404)
  })
})
