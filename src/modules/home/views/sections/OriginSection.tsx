import { type CSSProperties, useState } from 'react'
import { gsap } from 'gsap'
import AnimatedTitle from 'src/core/components/AnimatedTitle.tsx'
import ProductButton from 'src/core/components/ProductButton.tsx'
import ProductImage from 'src/core/components/ProductImage.tsx'
import { BELARUS } from 'src/data/geo.ts'
import { getProduct } from 'src/data/products.ts'
import { hop } from 'src/core/motion/productMotion.ts'
import { MAP_ONLY_PRODUCT, type Town, towns } from 'src/data/towns.ts'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'
import useLocale from 'src/hooks/useLocale.ts'

/** Every road leaves the map here, to the south-east, and runs off the right edge of the window. */
const EXIT = { x: 1700, y: 1010 }

const getRoad = ({ x, y }: Town) => `M${x} ${y}C${x + 160} ${y + 240} ${900} ${EXIT.y - 60} ${EXIT.x} ${EXIT.y}`

const animateOrigin = ({ scope }: GsapScope) => {
  // The border is drawn first, then the land fills with light.
  gsap.timeline({ scrollTrigger: { trigger: '[data-map]', start: 'top 72%', once: true } })
    .fromTo('.country', { strokeDashoffset: 1, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' })
    .to('.country', { fillOpacity: 1, duration: 0.6, ease: 'power2.out' }, 0.8)
  gsap.from('[data-origin-copy]', { x: -80, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, scrollTrigger: { trigger: scope, start: 'top 55%', once: true } })
  gsap.from('[data-road]', {
    strokeDashoffset: 1,
    stagger: 0.08,
    ease: 'none',
    scrollTrigger: { trigger: '[data-map]', start: 'top 60%', end: 'bottom 85%', scrub: 0.6 }
  })
  gsap.from(gsap.utils.toArray('[data-town]', scope), {
    y: -160,
    opacity: 0,
    duration: 0.9,
    delay: 0.8,
    ease: 'bounce.out',
    stagger: 0.09,
    scrollTrigger: { trigger: '[data-map]', start: 'top 72%', once: true }
  })
}

const getName = (id: string) => getProduct(id)?.name ?? MAP_ONLY_PRODUCT.name

const OriginSection = () => {
  const { t, locale } = useLocale()
  const [activeId, setActiveId] = useState('minsk')
  const active = towns.find(({ id }) => id === activeId) ?? towns[0]
  const activeProduct = getProduct(active.productId)
  const ref = useGsap<HTMLElement>(animateOrigin)

  return (
    <section ref={ref} id='origin' aria-labelledby='origin-title' className='origin'>
      <div className='container-page origin-grid'>
        <div className='origin-copy'>
          <AnimatedTitle id='origin-title'>{t.origin.title}</AnimatedTitle>
          <p data-origin-copy className='mt-5 max-w-md text-lead'>{t.origin.lead}</p>

          <div data-origin-copy aria-live='polite' className='origin-card'>
            {activeProduct
              ? <ProductButton key={active.id} product={activeProduct}><ProductImage id={active.productId} className='origin-card-image' /></ProductButton>
              : <ProductImage key={active.id} id={active.productId} className='origin-card-image' />}
            <div>
              <p className='text-2xl font-extrabold'>{active.name[locale]}</p>
              <p className='mt-1'>{getName(active.productId)[locale]}</p>
            </div>
          </div>
        </div>

        <div data-map role='group' aria-label={t.origin.map} className='origin-map'>
          <svg viewBox={`0 0 ${BELARUS.width} ${BELARUS.height}`} aria-hidden='true'>
            <path d={BELARUS.path} pathLength='1' className='country' />
            {towns.map(town => (
              <path key={town.id} data-road d={getRoad(town)} pathLength='1' className={`road ${town.id === activeId ? 'is-active' : ''}`} />
            ))}
          </svg>
          {towns.map(({ id, name, x, y, productId }) => (
            <button
              key={id}
              type='button'
              data-town
              aria-pressed={id === activeId}
              onClick={() => setActiveId(id)}
              onPointerEnter={({ currentTarget, pointerType }) => {
                if (pointerType !== 'mouse') return
                setActiveId(id)
                hop(currentTarget.querySelector('.town-goods'))
              }}
              className={`town town-${id}`}
              style={{ left: `${x / BELARUS.width * 100}%`, top: `${y / BELARUS.height * 100}%` } as CSSProperties}
            >
              <span className='town-goods'><ProductImage id={productId} className='town-image' /></span>
              <span className='town-dot' />
              <span className='town-name'>{name[locale]}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OriginSection
