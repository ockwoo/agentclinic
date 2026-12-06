import { afterEach, describe, expect, it, vi } from 'vitest'
import { Footer } from './Footer.js'
import { Header } from './Header.js'
import { Layout } from './Layout.js'
import { Main } from './Main.js'

// Unit tests for the shared layout and its parts (phase 1 criteria 6 and 10 at the component level).
// The components are synchronous, so toString() returns the rendered HTML directly.

describe('Header', () => {
  it('renders the site name as a link to the home page', () => {
    const html = (<Header />).toString()

    expect(html).toBe('<header class="site-header"><a class="site-brand" href="/">AgentClinic</a></header>')
  })
})

describe('Main', () => {
  it('wraps its children in <main>', () => {
    const html = (
      <Main>
        <p>page content</p>
      </Main>
    ).toString()

    expect(html).toBe('<main class="site-main"><p>page content</p></main>')
  })
})

describe('Footer', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('shows a copyright notice with the current year', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2031-05-01T00:00:00Z'))

    const html = (<Footer />).toString()

    expect(html).toBe('<footer class="site-footer"><p>© 2031 AgentClinic</p></footer>')
  })
})

describe('Layout', () => {
  const html = (
    <Layout>
      <p>page content</p>
    </Layout>
  ).toString()
  const head = html.match(/<head>(.*)<\/head>/s)?.[1] ?? ''

  it('renders a complete HTML document', () => {
    expect(html).toMatch(/^<html lang="en"><head>.*<\/head><body>.*<\/body><\/html>$/s)
  })

  it('sets up the document head', () => {
    expect(head).toContain('<meta charset="utf-8"/>')
    expect(head).toContain('<title>AgentClinic</title>')
    expect(head).toContain('<link rel="stylesheet" href="/public/styles.css"/>')
  })

  it('lets the page scale to the device width without blocking zoom (criterion 10)', () => {
    expect(head).toContain('<meta name="viewport" content="width=device-width, initial-scale=1"/>')
    expect(head).not.toMatch(/user-scalable=no|maximum-scale/)
  })

  it('places header, main and footer in order, with children inside main', () => {
    const body = html.match(/<body>(.*)<\/body>/s)?.[1] ?? ''

    expect(body).toMatch(
      /^<header class="site-header">.*<\/header><main class="site-main"><p>page content<\/p><\/main><footer class="site-footer">.*<\/footer>$/s,
    )
  })
})
