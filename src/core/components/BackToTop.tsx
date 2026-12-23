import { useEffect, useRef, useState } from 'react'
import { scrollToTarget } from 'src/core/motion/smoothScroll.ts'
import useLocale from 'src/hooks/useLocale.ts'

const BOTTLE = 'M19 4h10v7c0 3 7 7 7 15v26a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6V26c0-8 7-12 7-15z'
/** The milk surface travels from the bottom of the bottle to its neck, in viewBox units. */
const EMPTY_Y = 58
const FULL_Y = 13

/** A milk bottle that fills as the page is scrolled. */
const BackToTop = () => {
  const { t } = useLocale()
  const [isShown, setIsShown] = useState(false)
  const milkRef = useRef<SVGGElement>(null)

  useEffect(() => {
    const update = () => {
      const length = document.documentElement.scrollHeight - window.innerHeight
      const progress = length > 0 ? Math.min(1, Math.max(0, window.scrollY / length)) : 0
      setIsShown(window.scrollY > window.innerHeight * 0.6)
      milkRef.current?.setAttribute('transform', `translate(0 ${EMPTY_Y - (EMPTY_Y - FULL_Y) * progress})`)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const onClick = () => {
    // The button hides at the top, so keyboard focus moves there as well.
    document.getElementById('main')?.focus({ preventScroll: true })
    scrollToTarget(0)
  }

  return (
    <button type='button' aria-label={t.backToTop} title={t.backToTop} onClick={onClick} className={`back-to-top ${isShown ? 'is-shown' : ''}`}>
      <svg viewBox='0 0 48 62' aria-hidden='true'>
        <clipPath id='bottle'><path d={BOTTLE} /></clipPath>
        <path d={BOTTLE} className='bottle-glass' />
        <g clipPath='url(#bottle)'>
          <g ref={milkRef} transform={`translate(0 ${EMPTY_Y})`}>
            <path d='M-24 2q6-4 12 0t12 0 12 0 12 0 12 0 12 0 12 0v60H-24z' className='bottle-milk' />
          </g>
        </g>
        <path d={BOTTLE} className='bottle-outline' />
        <rect x='17' y='1' width='14' height='5' rx='2' className='bottle-cap' />
      </svg>
    </button>
  )
}

export default BackToTop
