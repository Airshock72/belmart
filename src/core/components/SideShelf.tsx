import type { CSSProperties } from 'react'
import ProductImage from 'src/core/components/ProductImage.tsx'

interface SideShelfProps {
  side: 'left' | 'right'
  products: Array<string>
  /** Distance from the top of the section. */
  top: string
}

/**
 * A short shelf fixed to the upright, in the margin next to the content. Only wide windows have room for it.
 * The section's GSAP animation slides it in: look for [data-side-shelf].
 */
const SideShelf = ({ side, products, top }: SideShelfProps) => (
  <div aria-hidden='true' data-side-shelf={side} className={`side-shelf side-shelf-${side}`} style={{ top } as CSSProperties}>
    <div className='side-shelf-goods'>
      {products.map(id => <ProductImage key={id} id={id} />)}
    </div>
    <span className='led' />
  </div>
)

export default SideShelf
