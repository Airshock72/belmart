import { useEffect, useRef } from 'react'

/** The two slotted posts that hold the shelves, at the edges of the window. A light runs down them with the scroll. */
const Uprights = () => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const update = () => {
      const length = document.documentElement.scrollHeight - window.innerHeight
      ref.current?.style.setProperty('--progress', String(length > 0 ? window.scrollY / length : 0))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden='true' className='uprights'>
      <span className='upright upright-left' />
      <span className='upright upright-right' />
    </div>
  )
}

export default Uprights
