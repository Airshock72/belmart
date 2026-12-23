import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { isReducedMotion } from 'src/core/motion/reducedMotion.ts'

let lenis: Lenis | null = null

/** Smooth wheel scrolling, driven by the GSAP ticker so ScrollTrigger stays in step. Returns a cleanup. */
export const startSmoothScroll = (): (() => void) => {
  if (isReducedMotion()) return () => undefined

  const instance = new Lenis({ duration: 1 })
  const tick = (time: number) => instance.raf(time * 1000)
  lenis = instance
  instance.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  return () => {
    gsap.ticker.remove(tick)
    instance.destroy()
    lenis = null
  }
}

export const scrollToTarget = (target: HTMLElement | 0, isInstant = false): void => {
  if (lenis) {
    lenis.scrollTo(target, { immediate: isInstant, force: true })
    return
  }
  if (target === 0) window.scrollTo(0, 0)
  else target.scrollIntoView()
}

/** The page behind an open dialog must not scroll. */
export const lockScroll = (isLocked: boolean): void => {
  document.documentElement.classList.toggle('is-locked', isLocked)
  if (isLocked) lenis?.stop()
  else lenis?.start()
}
