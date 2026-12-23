import { gsap } from 'gsap'
import AnimatedTitle from 'src/core/components/AnimatedTitle.tsx'
import ExternalLink from 'src/core/components/ExternalLink.tsx'
import SideShelf from 'src/core/components/SideShelf.tsx'
import { animateSideShelves } from 'src/core/motion/sideShelves.ts'
import { business } from 'src/data/business.ts'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'
import useLocale from 'src/hooks/useLocale.ts'

const animateOrder = ({ scope }: GsapScope) => {
  animateSideShelves(scope)
  // The photo opens like a shop shutter.
  gsap.fromTo('.order-photo', { clipPath: 'inset(46% 22% 46% 22% round 20px)' }, {
    clipPath: 'inset(0% 0% 0% 0% round 20px)',
    ease: 'none',
    scrollTrigger: { trigger: '.order-photo', start: 'top 92%', end: 'top 32%', scrub: 0.5 }
  })
  gsap.from('[data-order]', { y: 60, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12, scrollTrigger: { trigger: '[data-order]', start: 'top 92%', once: true } })
  gsap.fromTo('[data-photo]', { yPercent: -7 }, {
    yPercent: 7,
    ease: 'none',
    scrollTrigger: { trigger: '[data-photo]', start: 'top bottom', end: 'bottom top', scrub: true }
  })
}

const OrderSection = () => {
  const { t } = useLocale()
  const ref = useGsap<HTMLElement>(animateOrder)
  const base = import.meta.env.BASE_URL

  return (
    <section ref={ref} aria-labelledby='order-title' className='section-y relative'>
      <SideShelf side='left' top='18%' products={['honey-raspberry', 'peanut-paste']} />
      <SideShelf side='right' top='46%' products={['nemoloko-banana', 'butter']} />
      <SideShelf side='left' top='66%' products={['kvass', 'curd']} />

      <div className='container-page'>
        <div className='order-photo'>
          <img
            data-photo
            src={`${base}images/range-1200.webp`}
            srcSet={`${base}images/range-640.webp 640w, ${base}images/range-1200.webp 1200w`}
            sizes='(min-width: 1280px) 1200px, 100vw'
            width={1200}
            height={675}
            loading='lazy'
            alt={t.order.photo}
          />
        </div>
        <div className='mt-10 grid items-start gap-8 md:grid-cols-[1fr_auto] md:gap-16'>
          <div>
            <AnimatedTitle id='order-title'>{t.order.title}</AnimatedTitle>
            <p data-order className='mt-4 max-w-lg text-lead text-ink-muted'>{t.order.lead}</p>
            <div data-order className='mt-7'><ExternalLink href={business.woltUrl} className='btn btn-solid'>{t.order.cta}</ExternalLink></div>
          </div>
          <p data-order className='rating'>
            <strong>9.6–9.8</strong>
            <span>{t.order.rating}</span>
          </p>
        </div>
      </div>
    </section>
  )
}

export default OrderSection
