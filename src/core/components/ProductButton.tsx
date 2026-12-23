import type { ReactNode } from 'react'
import { format } from 'src/core/i18n'
import { hop } from 'src/core/motion/productMotion.ts'
import { setViewed } from 'src/core/viewer'
import type { Product } from 'src/data/products.ts'
import useLocale from 'src/hooks/useLocale.ts'

interface ProductButtonProps {
  product: Product
  /** The picture. It hops when the pointer arrives and grows into the viewer on click. */
  children: ReactNode
  className?: string
}

const ProductButton = ({ product, children, className = '' }: ProductButtonProps) => {
  const { t, locale } = useLocale()

  return (
    <button
      type='button'
      aria-haspopup='dialog'
      aria-label={format(t.viewer.open, { name: product.name[locale] })}
      onPointerEnter={({ currentTarget, pointerType }) => pointerType === 'mouse' && hop(currentTarget.querySelector('img'))}
      onClick={({ currentTarget }) => setViewed({ id: product.id, from: currentTarget.querySelector('img')?.getBoundingClientRect() ?? null })}
      className={`product-button ${className}`}
    >
      {children}
    </button>
  )
}

export default ProductButton
