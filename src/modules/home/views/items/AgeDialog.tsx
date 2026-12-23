import { useEffect, useRef } from 'react'
import { confirmAdult } from 'src/core/age'
import { lockScroll } from 'src/core/motion/smoothScroll.ts'
import useLocale from 'src/hooks/useLocale.ts'

/** The 18+ alert. Mounted only while it is open. */
const AgeDialog = ({ onClose }: { onClose: () => void }) => {
  const { t } = useLocale()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    dialog.showModal()
    lockScroll(true)
    return () => {
      dialog.close()
      lockScroll(false)
    }
  }, [])

  return (
    <dialog
      ref={ref}
      role='alertdialog'
      aria-labelledby='age-title'
      aria-describedby='age-text'
      className='age-dialog'
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={({ target }) => target === ref.current && onClose()}
    >
      <div className='p-7 md:p-9'>
        <p aria-hidden='true' className='age-sign'>18+</p>
        <h2 id='age-title' className='mt-6 text-2xl'>{t.age.title}</h2>
        <p id='age-text' className='mt-2 text-ink-muted'>{t.age.text}</p>
        <div className='mt-7 grid gap-2.5'>
          <button type='button' onClick={() => { confirmAdult(); onClose() }} className='btn btn-solid'>{t.age.confirm}</button>
          <button type='button' onClick={onClose} className='btn btn-outline'>{t.age.decline}</button>
        </div>
      </div>
    </dialog>
  )
}

export default AgeDialog
