import { gsap } from 'gsap'
import { isReducedMotion } from 'src/core/motion/reducedMotion.ts'

/** A light push: the product hops on the shelf and settles. */
export const hop = (image: Element | null | undefined): void => {
  if (!image || isReducedMotion()) return
  gsap.timeline({ defaults: { overwrite: 'auto' } })
    .to(image, { y: -20, rotation: gsap.utils.random([-5, 5]), scale: 1.05, duration: 0.2, ease: 'power2.out' })
    .to(image, { y: 0, rotation: 0, scale: 1, duration: 0.75, ease: 'bounce.out' })
}

/** A copy of the picture flies in an arc to the basket in the header. */
export const flyToBasket = (image: HTMLImageElement | null | undefined): void => {
  const basket = document.getElementById('basket-button')
  if (!image || !basket || isReducedMotion()) return

  const from = image.getBoundingClientRect()
  const to = basket.getBoundingClientRect()
  const copy = image.cloneNode() as HTMLImageElement
  copy.alt = ''
  copy.className = 'flying-product'
  document.body.append(copy)
  gsap.set(copy, { left: from.left, top: from.top, width: from.width, height: from.height })

  gsap.timeline()
    .to(copy, { x: to.left + to.width / 2 - from.left - from.width / 2, duration: 0.8, ease: 'power1.in' }, 0)
    .to(copy, { y: to.top + to.height / 2 - from.top - from.height / 2, duration: 0.8, ease: 'back.in(1.1)' }, 0)
    .to(copy, { scale: 0.12, rotation: 200, duration: 0.8, ease: 'power2.in' }, 0)
    .add(() => copy.remove(), 0.8)
    .fromTo(basket, { scale: 1 }, { scale: 1.35, rotation: -14, duration: 0.12, ease: 'power2.out' }, 0.78)
    .to(basket, { scale: 1, rotation: 0, duration: 0.7, ease: 'elastic.out(1.2, 0.4)', clearProps: 'transform' })
}
