import { LOGO_PATH, LOGO_VIEWBOX } from 'src/core/components/logoPath.ts'

const BrandMark = ({ className }: { className?: string }) => (
  <svg viewBox={LOGO_VIEWBOX} aria-hidden='true' className={className}>
    <path d={LOGO_PATH} fill='currentColor' fillRule='evenodd' />
  </svg>
)

export default BrandMark
