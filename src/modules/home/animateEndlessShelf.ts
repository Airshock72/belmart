import { gsap } from 'gsap'
import { Observer } from 'gsap/Observer'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { GsapCleanup, GsapScope } from 'src/hooks/useGsap.ts'

gsap.registerPlugin(Observer)

/** Pixels per frame at 60 fps, while nobody touches the shelf. */
const DRIFT = 0.7
const FRICTION = 0.94
/** A press that travels further than this is a drag, not a click. */
const CLICK_DISTANCE = 6

/**
 * An endless shelf along the x axis. It drifts, can be dragged and thrown, follows sideways wheels,
 * and speeds up with the page scroll. Goods lean with the speed, like on a moving belt.
 * Markup: [data-belt] > [data-slot] > [data-good]. Goods that leave on one side return on the other.
 */
export const animateEndlessShelf = ({ scope }: GsapScope): GsapCleanup | undefined => {
  const belt = scope.querySelector<HTMLElement>('[data-belt]')
  const slots = gsap.utils.toArray<HTMLElement>('[data-slot]', scope)
  if (!belt || !slots.length) return

  let lefts: Array<number> = []
  let total = 0
  let margin = 0
  let position = 0
  let speed = 0
  let isPressed = false
  let isPaused = false
  let isVisible = true
  let travelled = 0

  const setX = slots.map(slot => gsap.quickSetter(slot, 'x', 'px') as (value: number) => void)
  const lean = gsap.quickTo(slots.map(slot => slot.querySelector('[data-good]')), 'rotation', { duration: 0.5, ease: 'power3.out' })

  const render = () => {
    slots.forEach((_, index) => {
      setX[index](gsap.utils.wrap(-margin, total - margin, lefts[index] + position) - lefts[index])
    })
  }

  const measure = () => {
    const gap = parseFloat(getComputedStyle(belt).columnGap) || 0
    lefts = slots.map(slot => slot.offsetLeft)
    const widths = slots.map(slot => slot.offsetWidth)
    total = widths.reduce((sum, width) => sum + width + gap, 0)
    margin = Math.max(...widths) + gap
    render()
  }

  const tick = (_: number, delta: number) => {
    if (!isVisible) return
    const frames = Math.min(delta, 50) / (1000 / 60)
    if (!isPressed) {
      const target = isPaused ? 0 : -DRIFT
      speed = target + (speed - target) * FRICTION ** frames
      position += speed * frames
    }
    lean(gsap.utils.clamp(-9, 9, -speed * 0.45))
    render()
  }

  const observer = Observer.create({
    target: belt,
    type: 'pointer,touch,wheel',
    lockAxis: true,
    dragMinimum: 3,
    onPress: () => { isPressed = true; travelled = 0; speed = 0 },
    onDrag: ({ deltaX }) => {
      position += deltaX
      travelled += Math.abs(deltaX)
      speed = speed * 0.6 + deltaX * 0.4
    },
    onRelease: () => { isPressed = false },
    onWheel: ({ deltaX, deltaY }) => { if (Math.abs(deltaX) > Math.abs(deltaY)) speed -= deltaX * 0.12 }
  })

  const push = ScrollTrigger.create({
    trigger: scope,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (self) => { if (!isPressed) speed = gsap.utils.clamp(-38, 38, speed - self.getVelocity() * 0.0022) },
    onToggle: ({ isActive }) => { isVisible = isActive }
  })

  // The end of a drag must not open the product under the pointer.
  const onClick = (event: Event) => {
    if (travelled <= CLICK_DISTANCE) return
    event.stopPropagation()
    event.preventDefault()
    travelled = 0
  }
  const onEnter = ({ pointerType }: PointerEvent) => { if (pointerType === 'mouse') isPaused = true }
  const onLeave = () => { isPaused = belt.contains(document.activeElement) }
  // Keyboard focus brings the product to the middle of the window.
  const onFocus = ({ target }: FocusEvent) => {
    if (!(target instanceof HTMLElement) || !target.matches(':focus-visible')) return
    isPaused = true
    speed = 0
    const box = target.getBoundingClientRect()
    position += window.innerWidth / 2 - box.left - box.width / 2
    render()
  }
  const onBlur = () => { isPaused = false }

  measure()
  gsap.ticker.add(tick)
  const resize = new ResizeObserver(measure)
  resize.observe(belt)
  belt.addEventListener('click', onClick, true)
  belt.addEventListener('pointerenter', onEnter)
  belt.addEventListener('pointerleave', onLeave)
  belt.addEventListener('focusin', onFocus)
  belt.addEventListener('focusout', onBlur)

  return () => {
    gsap.ticker.remove(tick)
    resize.disconnect()
    observer.kill()
    push.kill()
    belt.removeEventListener('click', onClick, true)
    belt.removeEventListener('pointerenter', onEnter)
    belt.removeEventListener('pointerleave', onLeave)
    belt.removeEventListener('focusin', onFocus)
    belt.removeEventListener('focusout', onBlur)
  }
}
