import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getLocaleFromPath, localizePath, stripLocale } from 'src/core/helpers'
import { getStructuredData } from 'src/core/seo'

interface SeoParams {
  title: string
  description: string
  noIndex?: boolean
}

const SITE_URL = (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/$/, '')

const upsert = (selector: string, tag: 'meta' | 'link', attributes: Record<string, string>) => {
  const element = document.head.querySelector(selector) ?? document.head.appendChild(document.createElement(tag))
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value))
}

/** Keeps the tags from index.html in sync with the current page and language. */
const useSeo = ({ title, description, noIndex = false }: SeoParams): void => {
  const { pathname } = useLocation()

  useEffect(() => {
    const locale = getLocaleFromPath(pathname)
    // Some hosts add a trailing slash. It is still the same page.
    const page = stripLocale(pathname.replace(/(.)\/$/, '$1'))
    const url = SITE_URL + localizePath(page, locale)

    document.title = title

    upsert('meta[name="description"]', 'meta', { name: 'description', content: description })
    upsert('meta[name="robots"]', 'meta', { name: 'robots', content: noIndex ? 'noindex' : 'index, follow' })
    upsert('meta[property="og:title"]', 'meta', { property: 'og:title', content: title })
    upsert('meta[property="og:description"]', 'meta', { property: 'og:description', content: description })
    upsert('meta[property="og:url"]', 'meta', { property: 'og:url', content: url })
    upsert('meta[property="og:image"]', 'meta', { property: 'og:image', content: `${SITE_URL}/images/og-image.jpg` })
    upsert('meta[property="og:locale"]', 'meta', { property: 'og:locale', content: locale === 'ka' ? 'ka_GE' : 'en_US' })
    upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: url })
    upsert('link[hreflang="ka"]', 'link', { rel: 'alternate', hreflang: 'ka', href: SITE_URL + localizePath(page, 'ka') })
    upsert('link[hreflang="en"]', 'link', { rel: 'alternate', hreflang: 'en', href: SITE_URL + localizePath(page, 'en') })
    upsert('link[hreflang="x-default"]', 'link', { rel: 'alternate', hreflang: 'x-default', href: SITE_URL + localizePath(page, 'ka') })

    const script = document.getElementById('structured-data')
    if (script) script.textContent = JSON.stringify(getStructuredData(SITE_URL, locale))
  }, [pathname, title, description, noIndex])
}

export default useSeo
