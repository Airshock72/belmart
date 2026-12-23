import { type RefObject, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

/** Event listeners are not part of a GSAP context, so an animation that adds them returns a cleanup. */
export type GsapCleanup = () => void

export interface GsapScope {
  scope: HTMLElement
  isDesktop: boolean
}

/**
 * Runs GSAP animations scoped to the returned ref and reverts them on unmount.
 * gsap.matchMedia() is a gsap.context() that also re-runs when a condition changes.
 * With prefers-reduced-motion nothing runs, so content stays in its final, visible state.
 *
 * `animate` must be a stable reference: declare it at module level. It may return a GsapCleanup.
 */
const useGsap = <T extends HTMLElement>(animate: (context: GsapScope) => unknown): RefObject<T | null> => {
  const ref = useRef<T>(null)

  useLayoutEffect(() => {
    const scope = ref.current
    if (!scope) return

    const media = gsap.matchMedia(scope)
    media.add(
      {
        isDesktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        isMobile: '(max-width: 767.98px) and (prefers-reduced-motion: no-preference)'
      },
      ({ conditions }) => animate({ scope, isDesktop: Boolean(conditions?.isDesktop) })
    )

    return () => media.revert()
  }, [animate])

  return ref
}

export default useGsap
