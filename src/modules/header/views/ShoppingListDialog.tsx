import { useEffect, useRef, useState } from 'react'
import { CheckIcon, CopyIcon, MinusIcon, PlusIcon, XIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import ExternalLink from 'src/core/components/ExternalLink.tsx'
import ProductImage from 'src/core/components/ProductImage.tsx'
import { formatPrice } from 'src/core/helpers'
import { format } from 'src/core/i18n'
import { setQuantity } from 'src/core/list'
import { lockScroll } from 'src/core/motion/smoothScroll.ts'
import { business } from 'src/data/business.ts'
import { products } from 'src/data/products.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useShoppingList from 'src/hooks/useShoppingList.ts'

interface ShoppingListDialogProps {
  isOpen: boolean
  onClose: () => void
}

type CopyStatus = 'idle' | 'copied' | 'failed'

const ShoppingListDialog = ({ isOpen, onClose }: ShoppingListDialogProps) => {
  const { t, to, locale } = useLocale()
  const list = useShoppingList()
  const ref = useRef<HTMLDialogElement>(null)
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')

  useEffect(() => {
    const dialog = ref.current
    if (!isOpen || !dialog) return
    dialog.showModal()
    lockScroll(true)
    return () => {
      dialog.close()
      lockScroll(false)
    }
  }, [isOpen])

  const items = products.filter(({ id }) => id in list)
  const total = items.reduce((sum, { id, price }) => sum + price * list[id], 0)

  const onCopy = async () => {
    const lines = items.map(({ id, name, pack }) => `${name[locale]}, ${pack[locale]} × ${list[id]}`)
    try {
      await navigator.clipboard.writeText([t.list.title, ...lines].join('\n'))
      setCopyStatus('copied')
    } catch {
      setCopyStatus('failed')
    }
    window.setTimeout(() => setCopyStatus('idle'), 2000)
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby='list-title'
      data-lenis-prevent
      className='list-dialog'
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={({ target }) => target === ref.current && onClose()}
    >
      <div className='flex h-full flex-col'>
        <div className='flex items-center justify-between px-6 pt-5 pb-3'>
          <h2 id='list-title' className='text-2xl'>{t.list.title}</h2>
          <button type='button' aria-label={t.list.close} onClick={onClose} className='icon-btn -mr-2'><XIcon size={22} /></button>
        </div>

        {items.length === 0
          ? (
            <div className='px-6 py-4'>
              <p className='text-ink-muted'>{t.list.empty}</p>
              <Link to={to('/#shelves')} onClick={onClose} className='btn btn-solid mt-6'>{t.list.browse}</Link>
            </div>
          )
          : (
            <>
              <ul className='min-h-0 flex-1 overflow-y-auto px-6'>
                {items.map(({ id, name, pack, price }) => (
                  <li key={id} className='flex items-center gap-4 border-b border-line py-3.5'>
                    <ProductImage id={id} className='size-14 shrink-0 object-contain' />
                    <div className='min-w-0 flex-1'>
                      <p className='text-[0.9375rem] leading-snug font-semibold'>{name[locale]}</p>
                      <p className='mt-0.5 text-sm text-ink-muted'>{pack[locale]}, {formatPrice(price)}</p>
                    </div>
                    <div className='flex shrink-0 items-center'>
                      <button type='button' aria-label={format(t.list.less, { name: name[locale] })} onClick={() => setQuantity(id, list[id] - 1)} className='icon-btn'><MinusIcon size={16} /></button>
                      <span className='w-6 text-center font-bold tabular-nums'>{list[id]}</span>
                      <button type='button' aria-label={format(t.list.more, { name: name[locale] })} onClick={() => setQuantity(id, list[id] + 1)} className='icon-btn'><PlusIcon size={16} /></button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className='px-6 pt-4 pb-6'>
                <p className='flex items-baseline justify-between'>
                  <span className='text-ink-muted'>{t.list.total}</span>
                  <span className='text-2xl font-extrabold tabular-nums'>{formatPrice(total)}</span>
                </p>
                <div className='mt-4 grid gap-2.5'>
                  <button type='button' onClick={onCopy} className='btn btn-solid'>
                    {copyStatus === 'copied' ? <CheckIcon size={18} /> : <CopyIcon size={18} />}
                    <span aria-live='polite'>{copyStatus === 'copied' ? t.list.copied : copyStatus === 'failed' ? t.list.copyFailed : t.list.copy}</span>
                  </button>
                  <ExternalLink href={business.woltUrl} className='btn btn-outline'>{t.order.cta}</ExternalLink>
                </div>
              </div>
            </>
          )}
      </div>
    </dialog>
  )
}

export default ShoppingListDialog
