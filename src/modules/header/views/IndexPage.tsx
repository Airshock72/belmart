import { type MouseEvent, useState } from 'react'
import { MenuIcon, MoonIcon, ShoppingBasketIcon, SunIcon, XIcon } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import BrandMark from 'src/core/components/BrandMark.tsx'
import { format } from 'src/core/i18n'
import { playLanguageCurtain } from 'src/core/motion/languageCurtain.ts'
import { business } from 'src/data/business.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useShoppingList from 'src/hooks/useShoppingList.ts'
import useTheme from 'src/hooks/useTheme.ts'
import ShoppingListDialog from 'src/modules/header/views/ShoppingListDialog.tsx'

const AppHeader = () => {
  const { t, to, locale, otherLocale, otherLocalePath } = useLocale()
  const { theme, toggleTheme } = useTheme()
  const list = useShoppingList()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isListOpen, setIsListOpen] = useState(false)
  const count = Object.values(list).reduce((sum, quantity) => sum + quantity, 0)

  const navigate = useNavigate()

  /** The curtain hides the change. New tabs and other modified clicks stay ordinary links. */
  const onLanguageClick = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    playLanguageCurtain(() => navigate(otherLocalePath, { preventScrollReset: true }))
  }

  const languageCode = otherLocale === 'ka' ? 'ქა' : 'EN'

  const links = [
    { label: t.nav.shelves, path: to('/#shelves') },
    { label: t.nav.origin, path: to('/#origin') },
    { label: t.nav.stores, path: to('/#stores') }
  ]
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className='site-header' onKeyDown={({ key }) => key === 'Escape' && closeMenu()}>
      <div className='container-page flex h-(--header-height) items-center md:gap-2'>
        <Link to={to('/')} onClick={closeMenu} className='mr-auto flex items-center gap-2.5 font-extrabold text-ink'>
          <span className='logo-tile'><BrandMark className='h-6' /></span>
          <span className='text-lg max-[23rem]:sr-only md:text-xl'>{locale === 'ka' ? business.localName : business.name}</span>
        </Link>

        <nav id='site-nav' aria-label={t.nav.label} className={`site-nav ${isMenuOpen ? 'is-open' : ''}`}>
          {links.map(({ label, path }) => <Link key={path} to={path} onClick={closeMenu}>{label}</Link>)}
        </nav>

        <Link to={otherLocalePath} onClick={onLanguageClick} lang={otherLocale} hrefLang={otherLocale} aria-label={`${languageCode}: ${t.actions.language}`} className='icon-btn font-bold'>
          {languageCode}
        </Link>
        <button type='button' aria-label={t.actions.theme} title={t.actions.theme} onClick={({ clientX, clientY }) => toggleTheme(clientX, clientY)} className='icon-btn'>
          {theme === 'dark' ? <SunIcon size={20} /> : <MoonIcon size={20} />}
        </button>
        <button id='basket-button' type='button' aria-label={format(t.list.open, { count })} aria-haspopup='dialog' onClick={() => setIsListOpen(true)} className='icon-btn relative'>
          <ShoppingBasketIcon size={21} />
          {count > 0 && <span key={count} className='count-badge'>{count}</span>}
        </button>
        <button type='button' aria-label={isMenuOpen ? t.nav.close : t.nav.open} aria-expanded={isMenuOpen} aria-controls='site-nav' onClick={() => setIsMenuOpen(!isMenuOpen)} className='icon-btn md:hidden'>
          {isMenuOpen ? <XIcon size={22} /> : <MenuIcon size={22} />}
        </button>
      </div>
      <ShoppingListDialog isOpen={isListOpen} onClose={() => setIsListOpen(false)} />
    </header>
  )
}

export default AppHeader
