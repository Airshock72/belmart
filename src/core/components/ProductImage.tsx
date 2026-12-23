import sizes from 'src/data/productSizes.json'

interface ProductImageProps {
  id: string
  /** Leave empty when the name stands next to the picture. */
  alt?: string
  isEager?: boolean
  /** The sharper file for the viewer. */
  isLarge?: boolean
  className?: string
}

const ProductImage = ({ id, alt = '', isEager = false, isLarge = false, className }: ProductImageProps) => {
  const [width, height] = (sizes as unknown as Record<string, [number, number]>)[id]

  return (
    <img
      src={`${import.meta.env.BASE_URL}products/${isLarge ? 'large/' : ''}${id}.webp`}
      alt={alt}
      width={width}
      height={height}
      loading={isEager ? 'eager' : 'lazy'}
      decoding='async'
      draggable={false}
      className={className}
    />
  )
}

export default ProductImage
