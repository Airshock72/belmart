import type { ComponentType } from 'react'

export type Locale = 'ka' | 'en'

export type Localized = Record<Locale, string>

export interface RouteType {
  /** Relative to the locale root: '' is the home page, other paths hang off it. */
  path: string
  element: ComponentType
}
