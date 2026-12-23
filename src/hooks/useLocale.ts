import { useLocation } from 'react-router-dom'
import { type Dictionary, dictionaries } from 'src/core/i18n'
import { getLocaleFromPath, localizePath, stripLocale } from 'src/core/helpers'
import type { Locale } from 'src/core/types'

interface UseLocale {
  locale: Locale
  t: Dictionary
  /** Prefixes a path with the current locale. */
  to: (path: string) => string
  otherLocale: Locale
  /** The current page in the other language. */
  otherLocalePath: string
}

const useLocale = (): UseLocale => {
  const { pathname } = useLocation()
  const locale = getLocaleFromPath(pathname)
  const otherLocale: Locale = locale === 'ka' ? 'en' : 'ka'

  return {
    locale,
    t: dictionaries[locale],
    to: (path) => localizePath(path, locale),
    otherLocale,
    otherLocalePath: localizePath(stripLocale(pathname), otherLocale)
  }
}

export default useLocale
