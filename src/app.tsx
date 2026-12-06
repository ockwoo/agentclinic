import { serveStatic } from '@hono/node-server/serve-static'
import { Hono } from 'hono'
import { jsxRenderer } from 'hono/jsx-renderer'
import { Layout } from './components/Layout.js'
import { Home } from './pages/Home.js'

export const app = new Hono()

app.use('/public/*', serveStatic({ root: './' }))
app.use(jsxRenderer(({ children }) => <Layout>{children}</Layout>))

app.get('/', (c) => c.render(<Home />))
