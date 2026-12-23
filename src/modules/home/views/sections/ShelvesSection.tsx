import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import AnimatedTitle from 'src/core/components/AnimatedTitle.tsx'
import ExternalLink from 'src/core/components/ExternalLink.tsx'
import { format } from 'src/core/i18n'
import { isReducedMotion } from 'src/core/motion/reducedMotion.ts'
import { business } from 'src/data/business.ts'
import { departments } from 'src/data/products.ts'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'
import useIsAdult from 'src/hooks/useIsAdult.ts'
import useLocale from 'src/hooks/useLocale.ts'
import AgeDialog from 'src/modules/home/views/items/AgeDialog.tsx'
import NeighbourShelf from 'src/modules/home/views/items/NeighbourShelf.tsx'
import ShelfRow from 'src/modules/home/views/items/ShelfRow.tsx'

const animateDepartments = ({ scope }: GsapScope) => {
  gsap.from(gsap.utils.toArray('button', scope), {
    y: 40,
    opacity: 0,
    duration: 0.7,
    ease: 'back.out(1.8)',
    stagger: 0.06,
    scrollTrigger: { trigger: scope, start: 'top 90%', once: true }
  })
}

const ShelvesSection = () => {
  const { t, locale } = useLocale()
  const [{ index, direction }, setShelf] = useState({ index: 0, direction: 0 })
  const [isAsking, setIsAsking] = useState(false)
  const isAdult = useIsAdult()
  const active = departments[index]
  const isHidden = (position: number) => Boolean(departments[position].isAdultOnly) && !isAdult
  const previousIndex = (index - 1 + departments.length) % departments.length
  const nextIndex = (index + 1) % departments.length
  const departmentsRef = useGsap<HTMLDivElement>(animateDepartments)
  const shelfRef = useRef<HTMLDivElement>(null)
  const isLeaving = useRef(false)

  /** The old goods slide out on one side, then the new ones arrive from the other. */
  const changeShelf = (next: number, nextDirection: number) => {
    if (next === index || isLeaving.current) return
    const show = () => {
      isLeaving.current = false
      setShelf({ index: next, direction: nextDirection })
    }
    if (isReducedMotion()) {
      show()
      return
    }
    isLeaving.current = true
    const find = gsap.utils.selector(shelfRef)
    gsap.timeline({ onComplete: show })
      .to(find('.shelf-row [data-good]'), {
        x: -nextDirection * window.innerWidth * 0.8,
        rotation: -nextDirection * 12,
        duration: 0.42,
        ease: 'power3.in',
        stagger: { each: 0.025, from: nextDirection > 0 ? 'start' : 'end' }
      })
      .to(find('[data-tag]'), { rotationX: -90, opacity: 0, transformPerspective: 700, transformOrigin: '50% 0%', duration: 0.25, stagger: 0.02 }, 0)
      .fromTo(find('.shelf-led'), { opacity: 0.2 }, { opacity: 1, duration: 0.5 }, 0.3)
  }

  return (
    <section id='shelves' aria-labelledby='shelves-title' className='section-y shelves'>
      <div className='container-page'>
        <div className='section-head'>
          <AnimatedTitle id='shelves-title'>{t.shelves.title}</AnimatedTitle>
          <p className='text-lead text-ink-muted'>{t.shelves.lead}</p>
        </div>

        <div ref={departmentsRef} role='group' aria-label={t.shelves.departments} className='departments'>
          {departments.map(({ id, name }, position) => (
            <button
              key={id}
              type='button'
              aria-pressed={position === index}
              aria-controls='shelf'
              onClick={() => changeShelf(position, Math.sign(position - index))}
            >
              {name[locale]}
            </button>
          ))}
        </div>
      </div>

      <div ref={shelfRef} id='shelf' role='region' aria-label={active.name[locale]} className='shelf'>
        <ShelfRow key={active.id} products={active.products} direction={direction} isHidden={isHidden(index)} />
        <NeighbourShelf
          side='left'
          product={departments[previousIndex].products[0]}
          label={format(t.shelves.previous, { name: departments[previousIndex].name[locale] })}
          isBlurred={isHidden(previousIndex)}
          onClick={() => changeShelf(previousIndex, -1)}
        />
        <NeighbourShelf
          side='right'
          product={departments[nextIndex].products[0]}
          label={format(t.shelves.next, { name: departments[nextIndex].name[locale] })}
          isBlurred={isHidden(nextIndex)}
          onClick={() => changeShelf(nextIndex, 1)}
        />
        <span className='led shelf-led' aria-hidden='true' />
        {isHidden(index) && (
          <button type='button' aria-haspopup='dialog' onClick={() => setIsAsking(true)} className='age-gate'>
            <span className='btn btn-solid'>{t.age.show}</span>
          </button>
        )}
      </div>
      {isAsking && <AgeDialog onClose={() => setIsAsking(false)} />}

      <div className='container-page mt-8 flex flex-wrap items-center justify-between gap-x-10 gap-y-4'>
        <p className='max-w-xl text-sm text-ink-muted'>{t.shelves.note}</p>
        <ExternalLink href={business.woltUrl} className='text-link'>{t.shelves.all}</ExternalLink>
      </div>
    </section>
  )
}

export default ShelvesSection
