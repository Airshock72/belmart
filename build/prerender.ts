// Usage: node build/prerender.ts <mode>. Runs after "vite build", see package.json.
// Writes the page HTML, head tags, sitemap.xml and robots.txt for every language into dist/.
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build, loadEnv } from 'vite'
import { localizePath } from '../src/core/helpers/index.ts'
import { getPageSeo, getStructuredData, LOCALES } from '../src/core/seo/index.ts'

const OUT = 'node_modules/.tmp/prerender'
const ROOT = '<div id="root"></div>'
const mode = process.argv[2] ?? 'production'
const siteUrl = loadEnv(mode, process.cwd()).VITE_SITE_URL?.replace(/\/$/, '') ?? ''

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

await build({ mode, logLevel: 'warn', build: { ssr: 'src/prerender.tsx', outDir: OUT, emptyOutDir: true, copyPublicDir: false } })
const { render } = await import(pathToFileURL(resolve(OUT, 'prerender.js')).href) as { render: (path: string) => string }

const template = readFileSync('dist/index.html', 'utf8')
if (!template.includes(ROOT)) throw new Error('No empty #root in dist/index.html')

const alternates = [...LOCALES.map(locale => [locale, localizePath('/', locale)]), ['x-default', '/']]
  .map(([language, path]) => ({ language, href: siteUrl + path }))

LOCALES.forEach((locale) => {
  const path = localizePath('/', locale)
  const { title, description } = getPageSeo(locale)
  const setMeta = (html: string, key: string, content: string) => {
    const tag = new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*`)
    if (!tag.test(html)) throw new Error(`No ${key} tag in index.html`)
    return html.replace(tag, (_, start: string) => start + escape(content))
  }

  let html = template
    .replace(/<html lang="[^"]*"/, `<html lang="${locale}"`)
    .replace(/<title>[^<]*/, () => `<title>${escape(title)}`)
    .replace(ROOT, () => `<div id="root">${render(path)}</div>`)
  html = setMeta(html, 'description', description)
  html = setMeta(html, 'og:title', title)
  html = setMeta(html, 'og:description', description)
  html = setMeta(html, 'og:locale', locale === 'ka' ? 'ka_GE' : 'en_US')

  if (siteUrl) {
    // "<" is escaped, so no text can close the script element.
    const data = JSON.stringify(getStructuredData(siteUrl, locale)).replace(/</g, '\\u003c')
    const links = [
      `<link rel="canonical" href="${siteUrl}${path}" />`,
      ...alternates.map(({ language, href }) => `<link rel="alternate" hreflang="${language}" href="${href}" />`),
      `<meta property="og:url" content="${siteUrl}${path}" />`
    ]
    html = html
      .replace(/(id="structured-data">)/, (start: string) => start + data)
      .replace('</head>', () => `  ${links.join('\n    ')}\n  </head>`)
  }
  writeFileSync(path === '/' ? 'dist/index.html' : `dist${path}.html`, html)
})

// GitHub Pages serves this for unknown addresses. It has no page HTML, so the app renders from scratch.
writeFileSync('dist/404.html', template.replace('content="index, follow"', 'content="noindex"'))
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n${siteUrl && `\nSitemap: ${siteUrl}/sitemap.xml\n`}`)

if (siteUrl) {
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LOCALES.map(locale => `  <url>
    <loc>${siteUrl}${localizePath('/', locale)}</loc>
${alternates.map(({ language, href }) => `    <xhtml:link rel="alternate" hreflang="${language}" href="${href}" />`).join('\n')}
  </url>`).join('\n')}
</urlset>
`)
} else console.warn('VITE_SITE_URL is empty: no sitemap, canonical or structured data in the built files.')

console.info(`Prerendered ${LOCALES.length} pages`)
