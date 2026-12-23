import { gsap } from 'gsap'
import type { GsapScope } from 'src/hooks/useGsap.ts'

/** The neon sign over the door flickers on when the footer comes into view. */
export const animateSign = ({ scope }: GsapScope): void => {
  gsap.timeline({ scrollTrigger: { trigger: scope, start: 'top 65%', once: true } })
    .fromTo('[data-sign]', { opacity: 0.12 }, { opacity: 1, duration: 0.07, stagger: 0.18 })
    .to('[data-sign]', { opacity: 0.25, duration: 0.05, stagger: 0.18 }, 0.12)
    .to('[data-sign]', { opacity: 1, duration: 0.5, stagger: 0.18, ease: 'power2.out' }, 0.24)
}
