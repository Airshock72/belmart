import type { Localized } from '../core/types/index.ts'

export interface Store {
  id: string
  name: Localized
  address: Localized
  phone: string
  latitude: number
  longitude: number
  opens: string
  closes: string
  woltSlug: string
  /** Which side of the map pin has room for the name. */
  labelSide: 'left' | 'right' | 'top' | 'bottom'
}

const HOURS = { opens: '10:00', closes: '22:00' }

/** Source: the public Wolt page of each store, December 2026. Mirtskhulava's street number is from bia.ge. */
export const stores: Array<Store> = [
  { id: 'vake', name: { ka: 'ვაკე', en: 'Vake' }, address: { ka: 'ფალიაშვილის ქ. 72', en: '72 Paliashvili St' }, phone: '+995598745729', latitude: 41.7089477, longitude: 44.7605871, ...HOURS, woltSlug: 'belmart-vake', labelSide: 'bottom' },
  { id: 'dolidze', name: { ka: 'დოლიძე', en: 'Dolidze' }, address: { ka: 'დოლიძის ქ. 11', en: '11 Dolidze St' }, phone: '+995511122298', latitude: 41.71698661, longitude: 44.77363315, ...HOURS, woltSlug: 'belmart-dolidze', labelSide: 'right' },
  { id: 'tsintsadze', name: { ka: 'ცინცაძე', en: 'Tsintsadze' }, address: { ka: 'ცინცაძის ქ. 8', en: '8 Tsintsadze St' }, phone: '+995555473681', latitude: 41.7223111, longitude: 44.77093601, ...HOURS, woltSlug: 'belmart-tsintsadze', labelSide: 'left' },
  { id: 'nutsubidze', name: { ka: 'ნუცუბიძე', en: 'Nutsubidze' }, address: { ka: 'შალვა ნუცუბიძის ქ. 125', en: '125 Shalva Nutsubidze St' }, phone: '+995599289276', latitude: 41.7272692, longitude: 44.73331, opens: '10:00', closes: '21:30', woltSlug: 'belmart-nutsubidze', labelSide: 'top' },
  { id: 'vazha-pshavela', name: { ka: 'ვაჟა-ფშაველა', en: 'Vazha-Pshavela' }, address: { ka: 'ვაჟა-ფშაველას გამზ. 91', en: '91 Vazha-Pshavela Ave' }, phone: '+995595523779', latitude: 41.72327541, longitude: 44.72065501, ...HOURS, woltSlug: 'belmart-vazha-pshavela', labelSide: 'bottom' },
  { id: 'tsereteli', name: { ka: 'წერეთელი', en: 'Tsereteli' }, address: { ka: 'აკაკი წერეთლის გამზ. 82', en: '82 Akaki Tsereteli Ave' }, phone: '+995579232422', latitude: 41.73441367, longitude: 44.78331671, ...HOURS, woltSlug: 'belmart', labelSide: 'right' },
  { id: 'mirtskhulava', name: { ka: 'მირცხულავა', en: 'Mirtskhulava' }, address: { ka: 'მირცხულავას ქ. 9', en: '9 Mirtskhulava St' }, phone: '+995598997487', latitude: 41.7451875, longitude: 44.7734375, ...HOURS, woltSlug: 'belmart-mirtskhulava', labelSide: 'right' },
  { id: 'lubliana', name: { ka: 'ლუბლიანა', en: 'Lubliana' }, address: { ka: 'ლუბლიანას ქ. 3ა', en: '3a Lubliana St' }, phone: '+995558123266', latitude: 41.767215, longitude: 44.7751788, ...HOURS, woltSlug: 'belmart-lubliana', labelSide: 'left' },
  { id: 'ortachala', name: { ka: 'ორთაჭალა', en: 'Ortachala' }, address: { ka: 'დიმიტრი გულიას ქ. 4/2', en: '4/2 Dimitri Gulia St' }, phone: '+995597899779', latitude: 41.67507564, longitude: 44.83011324, ...HOURS, woltSlug: 'belmart-ortachala', labelSide: 'left' }
]

export const getWoltUrl = ({ woltSlug }: Store) => `https://wolt.com/en/geo/tbilisi/venue/${woltSlug}`
export const getDirectionsUrl = ({ latitude, longitude }: Store) => `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`
export const formatPhone = (phone: string) => phone.replace(/^(\+995)(\d{3})(\d{2})(\d{2})(\d{2})$/, '$1 $2 $3 $4 $5')
