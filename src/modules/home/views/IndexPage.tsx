import useLocale from 'src/hooks/useLocale.ts'
import useSeo from 'src/hooks/useSeo.ts'
import HeroSection from 'src/modules/home/views/sections/HeroSection.tsx'
import OrderSection from 'src/modules/home/views/sections/OrderSection.tsx'
import OriginSection from 'src/modules/home/views/sections/OriginSection.tsx'
import ShelvesSection from 'src/modules/home/views/sections/ShelvesSection.tsx'
import StoresSection from 'src/modules/home/views/sections/StoresSection.tsx'

const HomePage = () => {
  const { t } = useLocale()
  useSeo(t.seo)

  return (
    <>
      <HeroSection />
      <ShelvesSection />
      <OriginSection />
      <OrderSection />
      <StoresSection />
    </>
  )
}

export default HomePage
