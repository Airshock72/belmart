import BrandMark from 'src/core/components/BrandMark.tsx'
import ExternalLink from 'src/core/components/ExternalLink.tsx'
import { FacebookIcon, InstagramIcon, LinkedinIcon } from 'src/core/components/SocialIcons.tsx'
import { business, developer } from 'src/data/business.ts'
import useGsap from 'src/hooks/useGsap.ts'
import useLocale from 'src/hooks/useLocale.ts'
import { animateSign } from 'src/modules/footer/animateSign.ts'

const AppFooter = () => {
  const { t, locale } = useLocale()
  const ref = useGsap<HTMLElement>(animateSign)

  return (
    <footer ref={ref} className='site-footer'>
      <div className='container-page relative grid gap-12 pt-20 pb-10 md:grid-cols-[1fr_auto] md:pt-28'>
        <div className='flex items-center gap-5 md:gap-8'>
          <span data-sign className='neon-sign'><BrandMark className='h-24 md:h-44' /></span>
          <p data-sign className='neon-word'>{locale === 'ka' ? business.localName : business.name}</p>
        </div>

        <div className='md:self-end'>
          <h2 className='text-lg text-white'>{t.footer.contact}</h2>
          <a href={`mailto:${business.email}`} className='footer-link mt-2'>{business.email}</a>
          <div className='mt-1 flex gap-6'>
            <ExternalLink href={business.facebookUrl} className='footer-link'><FacebookIcon className='size-4.5' />Facebook</ExternalLink>
            <ExternalLink href={business.instagramUrl} className='footer-link'><InstagramIcon className='size-4.5' />Instagram</ExternalLink>
          </div>
        </div>
      </div>

      <div className='container-page relative flex flex-col gap-3 border-t border-white/12 pt-6 pr-24! pb-8 text-sm text-white/65 md:flex-row md:items-center md:justify-between md:gap-10'>
        <div>
          {business.isDemo && <p>{t.footer.demo}</p>}
          <p className='mt-1'>{t.footer.mapData}</p>
        </div>
        <p className='flex shrink-0 items-center gap-2'>
          {t.footer.madeBy}
          <ExternalLink href={developer.linkedinUrl} className='footer-link font-bold text-white!'>
            {developer.name[locale]}<LinkedinIcon className='size-4.5' />
          </ExternalLink>
        </p>
      </div>
    </footer>
  )
}

export default AppFooter
