import type { CSSProperties } from 'react'
import { MapPinIcon } from 'lucide-react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { Link } from 'react-router-dom'
import ExternalLink from 'src/core/components/ExternalLink.tsx'
import ProductButton from 'src/core/components/ProductButton.tsx'
import ProductImage from 'src/core/components/ProductImage.tsx'
import { business } from 'src/data/business.ts'
import { getProduct } from 'src/data/products.ts'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'
import useLocale from 'src/hooks/useLocale.ts'
import { animateEndlessShelf } from 'src/modules/home/animateEndlessShelf.ts'

/** Enough goods to fill a very wide window with some to spare: the endless shelf needs both. */
const SHELF = [
  'maasdam', 'nemoloko-coconut', 'bites-beef', 'honey-propolis', 'belarusochka-blueberry', 'trout-fillet', 'bread-sunflower', 'peanut-paste',
  'sausage-brest', 'sour-cream', 'milk', 'condensed', 'kvass', 'belarusochka-strawberry', 'ryazhenka', 'juice-apricot', 'tea-rose',
  'crispbread-cranberry', 'bread-rye', 'gouda-round', 'juice-cranberry', 'curd', 'truffle'
].flatMap(id => getProduct(id) ?? [])

/** The shelf light flickers on while goods slide in from both sides of the window. */
const animateGoods = ({ scope }: GsapScope) => {
  const goods = gsap.utils.toArray<HTMLElement>('[data-good]', scope)
  const middle = (goods.length - 1) / 2

  gsap.timeline()
    .fromTo('.led', { opacity: 0 }, { opacity: 1, duration: 0.05 }, 0.1)
    .to('.led', { opacity: 0.15, duration: 0.05 }, 0.2)
    .to('.led', { opacity: 1, duration: 0.6, ease: 'power2.out' }, 0.34)
    .from(goods, {
      x: index => (index - middle) * 90 + Math.sign(index - middle) * 260,
      duration: 1.3,
      ease: 'expo.out',
      stagger: { each: 0.03, from: 'center' }
    }, 0.1)
    .from(goods, { filter: 'brightness(0.25)', duration: 0.7, clearProps: 'filter', ease: 'power2.out' }, 0.34)
}

const animateShelf = (context: GsapScope) => {
  animateGoods(context)
  return animateEndlessShelf(context)
}

const animateCopy = ({ scope }: GsapScope) => {
  const split = SplitText.create('h1', { type: 'words' })
  gsap.timeline({ onComplete: () => split.revert() })
    .from(split.words, { y: 110, rotation: 9, opacity: 0, transformOrigin: '0% 100%', duration: 1, ease: 'back.out(1.6)', stagger: 0.1 }, 0.15)
    .from('[data-copy]', { x: 60, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12, clearProps: 'transform,opacity' }, 0.55)
  gsap.to(scope, { y: -50, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: scope, start: 'top 80px', end: 'bottom top', scrub: true } })
}

const HeroCopy = () => {
  const { t, to } = useLocale()
  const ref = useGsap<HTMLDivElement>(animateCopy)

  return (
    <div ref={ref} className='container-page hero-copy'>
      <h1 className='text-hero'>{t.hero.title}</h1>
      <div>
        <p data-copy className='text-lead text-ink-muted'>{t.hero.lead}</p>
        <div data-copy className='mt-7 flex flex-wrap gap-3'>
          <Link to={to('/#stores')} className='btn btn-solid'><MapPinIcon size={18} />{t.hero.stores}</Link>
          <ExternalLink href={business.woltUrl} className='btn btn-outline'>{t.hero.order}</ExternalLink>
        </div>
      </div>
    </div>
  )
}

const HeroSection = () => {
  const { t, locale } = useLocale()
  const ref = useGsap<HTMLDivElement>(animateShelf)

  return (
    <section className='hero'>
      {/* SplitText rewrites the heading, so each language gets its own copy block. */}
      <HeroCopy key={locale} />

      <div ref={ref} className='hero-shelf'>
        <div data-belt role='group' aria-label={t.hero.shelf} className='hero-row'>
          {SHELF.map(product => (
            <div key={product.id} data-slot className='shrink-0'>
              <div data-good className='good' style={{ '--scale': product.scale } as CSSProperties}>
                <ProductButton product={product}><ProductImage id={product.id} isEager /></ProductButton>
              </div>
            </div>
          ))}
        </div>
        <span className='led' aria-hidden='true' />
      </div>
    </section>
  )
}

export default HeroSection
