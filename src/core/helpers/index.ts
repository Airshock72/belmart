import type { Locale } from 'src/core/types'

const EN_PREFIX = '/en'

export const getLocaleFromPath = (pathname: string): Locale =>
  pathname === EN_PREFIX || pathname.startsWith(`${EN_PREFIX}/`) ? 'en' : 'ka'

/** Removes the locale prefix: '/en/page' -> '/page', '/en' -> '/'. */
export const stripLocale = (pathname: string): string =>
  getLocaleFromPath(pathname) === 'en' ? pathname.slice(EN_PREFIX.length) || '/' : pathname

/** Adds the locale prefix to a locale-less path such as '/', '/#contact' or '/page'. */
export const localizePath = (path: string, locale: Locale): string => {
  if (locale === 'ka') return path
  return path === '/' || path.startsWith('/#') ? `${EN_PREFIX}${path.slice(1)}` : `${EN_PREFIX}${path}`
}

/** 5200 -> '52.00 ₾' */
export const formatPrice = (tetri: number): string => `${(tetri / 100).toFixed(2)} ₾`

/** '21:30' -> 1290 */
export const toMinutes = (time: string): number => {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

/** Distance between two points in kilometres (haversine). */
export const getDistance = (a: { latitude: number, longitude: number }, b: { latitude: number, longitude: number }): number => {
  const toRadians = (degrees: number) => degrees * Math.PI / 180
  const dLat = toRadians(b.latitude - a.latitude)
  const dLon = toRadians(b.longitude - a.longitude)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRadians(a.latitude)) * Math.cos(toRadians(b.latitude)) * Math.sin(dLon / 2) ** 2
  return 2 * 6371 * Math.asin(Math.sqrt(h))
}
