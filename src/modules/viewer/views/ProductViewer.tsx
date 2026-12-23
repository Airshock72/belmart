import { type PointerEvent, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeftIcon, ArrowRightIcon, MinusIcon, PlusIcon, XIcon } from 'lucide-react'
import { gsap } from 'gsap'
import ProductImage from 'src/core/components/ProductImage.tsx'
import { formatPrice } from 'src/core/helpers'
import { format } from 'src/core/i18n'
import { setQuantity } from 'src/core/list'
import { hop } from 'src/core/motion/productMotion.ts'
import { isReducedMotion } from 'src/core/motion/reducedMotion.ts'
import { lockScroll } from 'src/core/motion/smoothScroll.ts'
import { setViewed, type ViewedProduct } from 'src/core/viewer'
import { departments } from 'src/data/products.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useShoppingList from 'src/hooks/useShoppingList.ts'

const SWIPE_DISTANCE = 48

/** One product, as large as the window allows, standing on its own lit shelf. Tilts after the pointer. */
const ProductViewer = ({ viewed }: { viewed: ViewedProduct }) => {
  const { t, locale } = useLocale()
  const list = useShoppingList()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [direction, setDirection] = useState(0)
  const isClosing = useRef(false)
  const touchStart = useRef<number | null>(null)

  const department = departments.find(({ products }) => products.some(({ id }) => id === viewed.id)) ?? departments[0]
  const index = department.products.findIndex(({ id }) => id === viewed.id)
  const product = department.products[index]
  const quantity = list[product.id] ?? 0
  const name = product.name[locale]

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    dialog.showModal()
    lockScroll(true)
    return () => {
      dialog.close()
      lockScroll(false)
    }
  }, [])

  // Runs for the first product and again for each next one: "from" is set only on the first.
  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage || isReducedMotion()) return

    const context = gsap.context(() => {
      const image = stage.querySelector('img')
      if (!image) return
      const { from } = viewed
      if (from && !direction) {
        const to = image.getBoundingClientRect()
        gsap.from(image, {
          x: from.left + from.width / 2 - to.left - to.width / 2,
          y: from.bottom - to.bottom,
          scale: from.height / to.height,
          duration: 0.85,
          ease: 'expo.out'
        })
        gsap.from('.viewer-scene', { '--scene': 0, duration: 0.5, ease: 'power2.out' })
        gsap.from('.led', { scaleX: 0, duration: 0.8, ease: 'expo.out' })
      } else {
        gsap.from(image, { x: direction * window.innerWidth * 0.7, rotation: direction * 14, duration: 0.8, ease: 'expo.out' })
      }
      gsap.from('[data-detail]', { y: 36, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.07, delay: 0.15 })
    }, dialogRef.current ?? undefined)

    return () => context.revert()
    // The same product keeps its animation state while the list or the language changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewed.id])

  // Neighbours are likely next.
  useEffect(() => {
    [index - 1, index + 1].forEach((position) => {
      const next = department.products.at(position % department.products.length)
      if (next) new Image().src = `${import.meta.env.BASE_URL}products/large/${next.id}.webp`
    })
  }, [department, index])

  const close = () => {
    if (isClosing.current) return
    isClosing.current = true
    if (isReducedMotion() || !dialogRef.current) {
      setViewed(null)
      return
    }
    gsap.to(dialogRef.current, { yPercent: 6, opacity: 0, duration: 0.25, ease: 'power2.in', onComplete: () => setViewed(null) })
  }

  const step = (by: number) => {
    setDirection(by)
    const count = department.products.length
    setViewed({ id: department.products[(index + by + count) % count].id, from: null })
  }

  const onPointerMove = ({ clientX, clientY, pointerType }: PointerEvent) => {
    if (pointerType !== 'mouse' || isReducedMotion()) return
    gsap.to(stageRef.current, {
      rotationY: (clientX / window.innerWidth - 0.5) * 34,
      rotationX: (0.5 - clientY / window.innerHeight) * 14,
      duration: 0.8,
      ease: 'power3.out',
      overwrite: 'auto'
    })
  }

  const change = (next: number) => {
    setQuantity(product.id, next)
    if (next > quantity) hop(stageRef.current?.querySelector('img'))
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby='viewer-title'
      data-lenis-prevent
      className='viewer'
      onCancel={(event) => { event.preventDefault(); close() }}
      onKeyDown={({ key }) => {
        if (key === 'ArrowLeft') step(-1)
        if (key === 'ArrowRight') step(1)
      }}
      onPointerMove={onPointerMove}
    >
      <div
        className='viewer-scene'
        onPointerDown={({ clientX, pointerType }) => { touchStart.current = pointerType === 'touch' ? clientX : null }}
        onPointerUp={({ clientX }) => {
          const distance = touchStart.current === null ? 0 : clientX - touchStart.current
          touchStart.current = null
          if (Math.abs(distance) > SWIPE_DISTANCE) step(distance < 0 ? 1 : -1)
        }}
      >
        <div ref={stageRef} className='viewer-stage'>
          <ProductImage key={product.id} id={product.id} isLarge isEager />
        </div>
        <span className='led' />
      </div>

      <div className='container-page viewer-details'>
        <div aria-live='polite'>
          <h2 id='viewer-title' data-detail key={`${product.id}-name`} className='viewer-title'>{name}</h2>
          <p data-detail key={`${product.id}-pack`} className='mt-1 text-lead text-ink-muted'>{department.name[locale]}, {product.pack[locale]}</p>
        </div>
        <div className='flex flex-wrap items-center gap-x-6 gap-y-3'>
          <p data-detail key={`${product.id}-price`} className='viewer-price'>{formatPrice(product.price)}</p>
          {quantity === 0
            ? <button type='button' onClick={() => change(1)} className='btn btn-solid'><PlusIcon size={18} />{t.viewer.add}</button>
            : (
              <div className='flex items-center rounded-xl border-2 border-line'>
                <button type='button' aria-label={format(t.list.less, { name })} onClick={() => change(quantity - 1)} className='icon-btn'><MinusIcon size={18} /></button>
                <span aria-live='polite' className='w-9 text-center text-lg font-bold tabular-nums'>{quantity}</span>
                <button type='button' aria-label={format(t.list.more, { name })} onClick={() => change(quantity + 1)} className='icon-btn'><PlusIcon size={18} /></button>
              </div>
            )}
        </div>
      </div>

      <button type='button' aria-label={t.viewer.close} onClick={close} className='viewer-btn viewer-close'><XIcon size={24} /></button>
      <button type='button' aria-label={t.viewer.previous} onClick={() => step(-1)} className='viewer-btn viewer-previous'><ArrowLeftIcon size={24} /></button>
      <button type='button' aria-label={t.viewer.next} onClick={() => step(1)} className='viewer-btn viewer-next'><ArrowRightIcon size={24} /></button>
    </dialog>
  )
}

export default ProductViewer
