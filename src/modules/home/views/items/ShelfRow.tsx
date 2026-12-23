import type { CSSProperties } from 'react'
import { CheckIcon, PlusIcon } from 'lucide-react'
import { gsap } from 'gsap'
import ProductButton from 'src/core/components/ProductButton.tsx'
import ProductImage from 'src/core/components/ProductImage.tsx'
import { formatPrice } from 'src/core/helpers'
import { format } from 'src/core/i18n'
import { setQuantity } from 'src/core/list'
import { flyToBasket } from 'src/core/motion/productMotion.ts'
import type { Product } from 'src/data/products.ts'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useShoppingList from 'src/hooks/useShoppingList.ts'

interface ShelfRowProps {
  products: Array<Product>
  /** Which side the goods arrive from: 1 is the right, -1 the left, 0 no movement (first render). */
  direction: number
  /** Blurs the goods and takes them away from the keyboard and screen readers. */
  isHidden: boolean
}

const animateRow = ({ scope }: GsapScope) => {
  const direction = Number(scope.dataset.direction)
  const goods = gsap.utils.toArray<HTMLElement>('[data-good]', scope)
  const tags = gsap.utils.toArray<HTMLElement>('[data-tag]', scope)
  // The first shelf waits for the visitor and its goods drop from above. Later ones slide in at once.
  const timeline = gsap.timeline(direction ? {} : { scrollTrigger: { trigger: scope, start: 'top 72%', once: true } })
  if (direction) {
    timeline.from(goods, {
      x: direction * window.innerWidth * 0.7,
      rotation: direction * 16,
      duration: 1,
      ease: 'expo.out',
      stagger: { each: 0.05, from: direction > 0 ? 'start' : 'end' }
    })
  } else timeline.from(goods, { y: -260, opacity: 0, rotation: () => gsap.utils.random(-14, 14), duration: 0.9, ease: 'bounce.out', stagger: 0.08 })
  // Price tags hang from the shelf edge and swing into place.
  timeline.from(tags, { rotationX: -95, opacity: 0, transformPerspective: 700, transformOrigin: '50% 0%', duration: 1.1, ease: 'elastic.out(1, 0.55)', stagger: 0.06 }, 0.3)
}

const ShelfRow = ({ products, direction, isHidden }: ShelfRowProps) => {
  const { t, locale } = useLocale()
  const list = useShoppingList()
  const ref = useGsap<HTMLUListElement>(animateRow)

  return (
    <ul ref={ref} data-direction={direction} inert={isHidden} className={`shelf-row ${isHidden ? 'is-blurred' : ''}`}>
      {products.map((product) => {
        const { id, name, pack, price, scale } = product
        const isListed = id in list
        return (
          <li key={id} className='shelf-item'>
            <div data-good className={`good ${isListed ? 'is-listed' : ''}`} style={{ '--scale': scale } as CSSProperties}>
              <ProductButton product={product}><ProductImage id={id} /></ProductButton>
            </div>
            <div data-tag className='price-tag'>
              <h3>{name[locale]}</h3>
              <p className='text-sm text-tag-muted'>{pack[locale]}</p>
              <div className='mt-auto flex items-center justify-between pt-2'>
                <span className='price'>{formatPrice(price)}</span>
                <button
                  type='button'
                  aria-label={format(isListed ? t.shelves.remove : t.shelves.add, { name: name[locale] })}
                  onClick={({ currentTarget }) => {
                    setQuantity(id, isListed ? 0 : 1)
                    if (!isListed) flyToBasket(currentTarget.closest('li')?.querySelector('img'))
                  }}
                  className={`add-btn ${isListed ? 'is-listed' : ''}`}
                >
                  {isListed ? <CheckIcon size={18} strokeWidth={2.6} /> : <PlusIcon size={18} strokeWidth={2.6} />}
                </button>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export default ShelfRow
