import { gsap } from 'gsap'

/** Slides the side shelves of a section out of the uprights while the section scrolls into view. */
export const animateSideShelves = (scope: HTMLElement): void => {
  gsap.utils.toArray<HTMLElement>('[data-side-shelf]', scope).forEach((shelf) => {
    const direction = shelf.dataset.sideShelf === 'left' ? -1 : 1
    gsap.from(shelf, {
      xPercent: 115 * direction,
      ease: 'power2.out',
      scrollTrigger: { trigger: shelf, start: 'top 95%', end: 'top 45%', scrub: 0.6 }
    })
  })
}
