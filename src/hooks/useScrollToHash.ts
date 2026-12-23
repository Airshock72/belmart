import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToTarget } from 'src/core/motion/smoothScroll.ts'

/** Scrolls to the hash target. Switching the language keeps the position. */
const useScrollToHash = (): void => {
  const { hash, key } = useLocation()
  const isFirstRender = useRef(true)

  useEffect(() => {
    const isFirst = isFirstRender.current
    isFirstRender.current = false
    if (!hash) return

    const scroll = () => {
      const target = document.getElementById(hash.slice(1))
      if (target) scrollToTarget(target, isFirst)
    }
    // Web fonts change the text height above the target, so the first jump waits for them.
    if (isFirst) document.fonts.ready.then(scroll)
    else scroll()
  }, [hash, key])
}

export default useScrollToHash
