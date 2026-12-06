import { describe, expect, it } from 'vitest'
import { app } from './app.js'

// Phase 1 completion criteria: specs/2026-12-06-hello-hono/validation.md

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
})

describe('GET /public/*', () => {
  it('serves the stylesheet as CSS (criterion 7)', async () => {
    const res = await app.request('/public/styles.css')

    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toMatch(/^text\/css/)
  })

  it('returns 404 for a missing file', async () => {
    const res = await app.request('/public/missing.css')

    expect(res.status).toBe(404)
  })
})
