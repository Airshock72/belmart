import { type CSSProperties, useState } from 'react'
import { LocateIcon } from 'lucide-react'
import { gsap } from 'gsap'
import AnimatedTitle from 'src/core/components/AnimatedTitle.tsx'
import SideShelf from 'src/core/components/SideShelf.tsx'
import { format } from 'src/core/i18n'
import { animateSideShelves } from 'src/core/motion/sideShelves.ts'
import { CITY, projectCity } from 'src/data/geo.ts'
import { stores } from 'src/data/stores.ts'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useNearestStore from 'src/modules/home/hooks/useNearestStore.ts'
import StoreRow from 'src/modules/home/views/items/StoreRow.tsx'

const animateStores = ({ scope }: GsapScope) => {
  animateSideShelves(scope)
  gsap.from('[data-river]', {
    strokeDashoffset: 1,
    ease: 'none',
    scrollTrigger: { trigger: '[data-city]', start: 'top 75%', end: 'top 10%', scrub: 0.6 }
  })
  gsap.from('.store', { x: 90, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.06, scrollTrigger: { trigger: '.store', start: 'top 90%', once: true } })
  gsap.from(gsap.utils.toArray('[data-pin]', scope), {
    y: -120,
    opacity: 0,
    duration: 0.8,
    ease: 'bounce.out',
    stagger: 0.08,
    scrollTrigger: { trigger: '[data-city]', start: 'top 55%', once: true }
  })
}

const StoresSection = () => {
  const { t, locale } = useLocale()
  const [activeId, setActiveId] = useState(stores[0].id)
  const { state, locate } = useNearestStore(setActiveId)
  const ref = useGsap<HTMLElement>(animateStores)

  const message = state.status === 'found'
    ? format(t.stores.found, { name: state.store.name[locale], distance: state.distance.toFixed(1) })
    : state.status === 'denied' ? t.stores.denied : t.stores.lead

  return (
    <section ref={ref} id='stores' aria-labelledby='stores-title' className='section-y relative pt-6!'>
      <SideShelf side='right' top='24%' products={['tea-mango', 'juice-cranberry']} />
      <SideShelf side='right' top='70%' products={['bites-cheese']} />

      <div className='container-page stores-grid'>
        <div data-city role='group' aria-label={t.stores.map} className='city'>
          <svg viewBox={`0 0 ${CITY.width} ${CITY.height}`} aria-hidden='true'>
            <defs>
              {/* The river fades out where the map ends. */}
              <linearGradient id='river-fade' gradientUnits='userSpaceOnUse' x1='480' y1='-240' x2='1000' y2='900'>
                <stop offset='0.08' className='river-end' />
                <stop offset='0.25' className='river-middle' />
                <stop offset='0.86' className='river-middle' />
                <stop offset='1' className='river-end' />
              </linearGradient>
            </defs>
            <path data-river d={CITY.river} pathLength='1' className='river' />
            <text className='river-name' x='690' y='650'>{t.stores.river}</text>
          </svg>
          {stores.map(({ id, name, latitude, longitude, labelSide }) => {
            const { x, y } = projectCity(latitude, longitude)
            return (
              <button
                key={id}
                type='button'
                data-pin
                aria-label={name[locale]}
                aria-pressed={id === activeId}
                onClick={() => setActiveId(id)}
                className={`pin pin-${labelSide}`}
                style={{ left: `${x / CITY.width * 100}%`, top: `${y / CITY.height * 100}%` } as CSSProperties}
              >
                <span className='pin-dot' />
                <span className='pin-name'>{name[locale]}</span>
              </button>
            )
          })}
        </div>

        <div>
          <AnimatedTitle id='stores-title'>{t.stores.title}</AnimatedTitle>
          <p aria-live='polite' className='mt-4 min-h-14 text-lead text-ink-muted'>{message}</p>
          <button type='button' onClick={locate} disabled={state.status === 'locating'} className='btn btn-solid mt-3 mb-8'>
            <LocateIcon size={18} />{state.status === 'locating' ? t.stores.locating : t.stores.nearest}
          </button>
          <ul className='border-t border-line'>
            {stores.map(store => (
              <StoreRow key={store.id} store={store} isActive={store.id === activeId} onSelect={() => setActiveId(store.id)} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default StoresSection
