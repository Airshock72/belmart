import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from 'src/App.tsx'

/** Used by build/prerender.ts to write the page HTML into the built files. */
export const render = (path: string): string => {
  const base = import.meta.env.BASE_URL
  return renderToString(
    <StaticRouter basename={base} location={base.replace(/\/$/, '') + path}>
      <App />
    </StaticRouter>
  )
}
