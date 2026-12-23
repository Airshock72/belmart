import type { Locale } from 'src/core/types'
import { type Dictionary, ka } from 'src/core/i18n/ka.ts'
import { en } from 'src/core/i18n/en.ts'

export type { Dictionary }

export const dictionaries: Record<Locale, Dictionary> = { ka, en }

/** Fills {placeholders}: format('{value} / 5', { value: 4.8 }) -> '4.8 / 5'. */
export const format = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => key in values ? String(values[key]) : match)
