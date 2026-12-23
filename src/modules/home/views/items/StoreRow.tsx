import { NavigationIcon, PhoneIcon } from 'lucide-react'
import ExternalLink from 'src/core/components/ExternalLink.tsx'
import { toMinutes } from 'src/core/helpers'
import { format } from 'src/core/i18n'
import { formatPhone, getDirectionsUrl, getWoltUrl, type Store } from 'src/data/stores.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useTbilisiMinutes from 'src/hooks/useTbilisiMinutes.ts'

interface StoreRowProps {
  store: Store
  isActive: boolean
  onSelect: () => void
}

const StoreRow = ({ store, isActive, onSelect }: StoreRowProps) => {
  const { t, locale } = useLocale()
  const minutes = useTbilisiMinutes()
  const { id, name, address, phone, opens, closes } = store
  const isOpen = minutes !== null && minutes >= toMinutes(opens) && minutes < toMinutes(closes)
  const status = minutes === null
    ? format(t.stores.hours, { opens, closes })
    : isOpen ? format(t.stores.open, { time: closes }) : format(t.stores.closed, { time: opens })

  return (
    <li className={`store ${isActive ? 'is-active' : ''}`}>
      <h3>
        <button type='button' aria-expanded={isActive} aria-controls={`store-${id}`} onClick={onSelect} className='store-toggle'>
          <span>
            <span className='store-name'>{name[locale]}</span>
            <span className='store-address'>{address[locale]}</span>
          </span>
          <span className={`store-status ${isOpen ? 'is-open' : ''}`}>{status}</span>
        </button>
      </h3>
      {/* inert keeps the hidden links out of the tab order while the row is folded. */}
      <div id={`store-${id}`} inert={!isActive} className='store-details'>
        <div>
          <p className='text-ink-muted'>{format(t.stores.hours, { opens, closes })}</p>
          <div className='mt-3 flex flex-wrap gap-2.5 pb-6'>
            <ExternalLink href={getDirectionsUrl(store)} className='btn btn-small btn-solid'><NavigationIcon size={16} />{t.stores.directions}</ExternalLink>
            <a href={`tel:${phone}`} className='btn btn-small btn-outline'><PhoneIcon size={16} /><span className='sr-only'>{t.stores.call}: </span>{formatPhone(phone)}</a>
            <ExternalLink href={getWoltUrl(store)} className='btn btn-small btn-outline'>{t.stores.wolt}</ExternalLink>
          </div>
        </div>
      </div>
    </li>
  )
}

export default StoreRow
