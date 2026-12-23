// Relative imports only: the build scripts load this file too, where the src/ alias does not exist.
import { business } from '../../data/business.ts'
import { stores } from '../../data/stores.ts'
import { localizePath } from '../helpers/index.ts'
import { en } from '../i18n/en.ts'
import { ka } from '../i18n/ka.ts'
import type { Locale } from '../types/index.ts'

const dictionaries = { ka, en }

export const LOCALES: Array<Locale> = ['ka', 'en']

export const getPageSeo = (locale: Locale) => dictionaries[locale].seo

/** Only confirmed facts belong here. Ratings stay out: search engines reject self-published ratings. */
export const getStructuredData = (siteUrl: string, locale: Locale): object => {
  const organizationId = `${siteUrl}/#organization`
  const pageUrl = siteUrl + localizePath('/', locale)

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: business.name,
        alternateName: business.localName,
        description: dictionaries[locale].seo.description,
        url: pageUrl,
        logo: `${siteUrl}/apple-touch-icon.png`,
        image: `${siteUrl}/images/og-image.jpg`,
        email: business.email,
        sameAs: [business.facebookUrl, business.instagramUrl, business.woltUrl]
      },
      { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: business.name, url: `${siteUrl}/`, inLanguage: LOCALES },
      ...stores.map(({ id, name, address, phone, latitude, longitude, opens, closes }) => ({
        '@type': 'GroceryStore',
        '@id': `${siteUrl}/#${id}`,
        name: `${locale === 'ka' ? business.localName : business.name} ${name[locale]}`,
        parentOrganization: { '@id': organizationId },
        url: `${pageUrl}#stores`,
        image: `${siteUrl}/images/og-image.jpg`,
        telephone: phone,
        address: { '@type': 'PostalAddress', streetAddress: address[locale], addressLocality: locale === 'ka' ? 'თბილისი' : 'Tbilisi', addressCountry: 'GE' },
        geo: { '@type': 'GeoCoordinates', latitude, longitude },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens,
          closes
        }
      }))
    ]
  }
}
