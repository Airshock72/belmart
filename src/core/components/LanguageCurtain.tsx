import { useState } from 'react'
import { CURTAIN_ID } from 'src/core/motion/languageCurtain.ts'
import useLocale from 'src/hooks/useLocale.ts'

const WORDS = { ka: 'ქართული', en: 'English' }

/** Hidden until playLanguageCurtain() runs. The words stay as they were at the start of the run: the language changes halfway. */
const LanguageCurtain = () => {
  const { locale } = useLocale()
  const [first] = useState(locale)
  const second = first === 'ka' ? 'en' : 'ka'
  const isBack = locale !== first

  return (
    <div id={CURTAIN_ID} aria-hidden='true' className='language-curtain'>
      <span data-panel className='language-panel left-0' />
      <span data-panel className='language-panel right-0' />
      <span className='led' />
      <p data-word={isBack ? 'to' : 'from'} lang={first} className='language-word'>{WORDS[first]}</p>
      <p data-word={isBack ? 'from' : 'to'} lang={second} className='language-word'>{WORDS[second]}</p>
    </div>
  )
}

export default LanguageCurtain
