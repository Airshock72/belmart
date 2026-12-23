import type { Localized } from '../core/types/index.ts'

export const business = {
  name: 'Belmart',
  localName: 'ბელმარტი',
  email: 'info@belmart.ge',
  facebookUrl: 'https://www.facebook.com/belmartstore/',
  instagramUrl: 'https://www.instagram.com/belmart_market/',
  woltUrl: 'https://wolt.com/en/geo/tbilisi/brand/belmart',
  /** Shown in the footer. Set to false once Belmart adopts the site. */
  isDemo: true
} as const

export const developer = {
  name: { ka: 'გელა ლომიძე', en: 'Gela Lomidze' } satisfies Localized,
  linkedinUrl: 'https://www.linkedin.com/in/gela-lomidze-b11b44206/'
} as const
