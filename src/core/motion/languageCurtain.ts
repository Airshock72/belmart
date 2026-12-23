import { gsap } from 'gsap'
import { isReducedMotion } from 'src/core/motion/reducedMotion.ts'

export const CURTAIN_ID = 'language-curtain'

let running: gsap.core.Timeline | null = null

/** Two shelves close from the sides, the word flips to the new language, and they open again. */
export const playLanguageCurtain = (onCovered: () => void): void => {
  const curtain = document.getElementById(CURTAIN_ID)
  if (!curtain || isReducedMotion()) {
    onCovered()
    return
  }
  if (running?.isActive()) return

  const find = gsap.utils.selector(curtain)
  running = gsap.timeline({ onComplete: () => { gsap.set(curtain, { clearProps: 'visibility' }) } })
    .set(curtain, { visibility: 'visible' })
    .fromTo(find('[data-panel]'), { xPercent: index => index ? 101 : -101 }, { xPercent: 0, duration: 0.6, ease: 'expo.inOut' })
    .fromTo(find('.led'), { scaleY: 0 }, { scaleY: 1, duration: 0.2, ease: 'power2.out' }, '-=0.08')
    .fromTo(find('[data-word="from"]'), { rotationX: 0, opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out' }, 0.3)
    .add(onCovered)
    .to(find('[data-word="from"]'), { rotationX: 90, opacity: 0, duration: 0.24, ease: 'power2.in' }, '+=0.08')
    .fromTo(find('[data-word="to"]'), { rotationX: -90, opacity: 0 }, { rotationX: 0, opacity: 1, duration: 0.5, ease: 'back.out(2.2)' })
    .to(find('[data-word="to"]'), { opacity: 0, scale: 1.3, duration: 0.25, ease: 'power2.in' }, '+=0.12')
    .to(find('.led'), { scaleY: 0, duration: 0.15 }, '<')
    .to(find('[data-panel]'), { xPercent: index => index ? 101 : -101, duration: 0.7, ease: 'expo.inOut' }, '<0.05')
    .set(find('[data-word]'), { clearProps: 'all' })
}
