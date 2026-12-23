import type { CSSProperties } from 'react'
import { hop } from 'src/core/motion/productMotion.ts'
import ProductImage from 'src/core/components/ProductImage.tsx'
import type { Product } from 'src/data/products.ts'

interface NeighbourShelfProps {
  side: 'left' | 'right'
  product: Product
  label: string
  isBlurred: boolean
  onClick: () => void
}

/** The next department, half out of the window. Pressing it moves the shelf along. */
const NeighbourShelf = ({ side, product, label, isBlurred, onClick }: NeighbourShelfProps) => (
  <button type='button' aria-label={label} title={label} onClick={onClick} onPointerEnter={({ currentTarget }) => hop(currentTarget.querySelector('img'))} className={`neighbour neighbour-${side} ${isBlurred ? 'is-blurred' : ''}`}>
    <span className='good' style={{ '--scale': product.scale } as CSSProperties}><ProductImage id={product.id} /></span>
  </button>
)

export default NeighbourShelf
