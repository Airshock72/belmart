import { useEffect, useLayoutEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Outlet } from 'react-router-dom'
import BackToTop from 'src/core/components/BackToTop.tsx'
import LanguageCurtain from 'src/core/components/LanguageCurtain.tsx'
import Uprights from 'src/core/components/Uprights.tsx'
import { startSmoothScroll } from 'src/core/motion/smoothScroll.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useScrollToHash from 'src/hooks/useScrollToHash.ts'
import AppFooter from 'src/modules/footer/views/IndexPage.tsx'
import AppHeader from 'src/modules/header/views/IndexPage.tsx'
import AppViewer from 'src/modules/viewer/views/IndexPage.tsx'

const PublicLayout = () => {
  const { t, locale } = useLocale()

  useEffect(() => startSmoothScroll(), [])
  useScrollToHash()

  // Before paint: heading sizes depend on :lang().
  useLayoutEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  // The other language has other text heights, so the scroll animations measure the page again.
  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh())
  }, [locale])

  return (
    <>
      <a href='#main' className='btn btn-solid skip-link'>{t.skipToContent}</a>
      <Uprights />
      <AppHeader />
      <main id='main' tabIndex={-1} className='overflow-x-clip outline-none'>
        <Outlet />
      </main>
      <AppFooter />
      <BackToTop />
      <AppViewer />
      <LanguageCurtain />
    </>
  )
}

export default PublicLayout
