import type { Localized } from '../core/types/index.ts'

export interface Town {
  id: string
  name: Localized
  productId: string
  /** Position on the BELARUS map from geo.ts. */
  x: number
  y: number
}

/** Each product carries its town in its brand name. Bellakt is the exception: its dairy is in Vawkavysk. */
export const towns: Array<Town> = [
  { id: 'polotsk', name: { ka: 'პოლოცკი', en: 'Polotsk' }, productId: 'crispbread-rye', x: 588, y: 118 },
  { id: 'hlybokaye', name: { ka: 'გლუბოკოე', en: 'Hlybokaye' }, productId: 'condensed-boiled', x: 474, y: 180 },
  { id: 'minsk', name: { ka: 'მინსკი', en: 'Minsk' }, productId: 'milk', x: 460, y: 398 },
  { id: 'mahilyow', name: { ka: 'მოგილიოვი', en: 'Mahilyow' }, productId: 'icecream-leva', x: 750, y: 398 },
  { id: 'babruysk', name: { ka: 'ბობრუისკი', en: 'Babruysk' }, productId: 'zefir', x: 634, y: 532 },
  { id: 'rahachow', name: { ka: 'როგაჩევი', en: 'Rahachow' }, productId: 'condensed', x: 721, y: 542 },
  { id: 'vawkavysk', name: { ka: 'ვოლკოვისკი', en: 'Vawkavysk' }, productId: 'ryazhenka', x: 135, y: 529 },
  { id: 'brest', name: { ka: 'ბრესტი', en: 'Brest' }, productId: 'bread-sunflower', x: 59, y: 716 }
]

/** On the map but not on a shelf. */
export const MAP_ONLY_PRODUCT = { id: 'condensed-boiled', name: { ka: 'მოხარშული შესქელებული რძე „გლუბოკოე“', en: 'Glubokoe boiled condensed milk' } satisfies Localized }
