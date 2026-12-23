import { Link } from 'react-router-dom'
import useLocale from 'src/hooks/useLocale.ts'
import useSeo from 'src/hooks/useSeo.ts'

const NotFoundPage = () => {
  const { t, to } = useLocale()
  useSeo({ title: `${t.notFound.title} | ${t.seo.title}`, description: t.seo.description, noIndex: true })

  return (
    <section className='pt-(--header-height)'>
      <div className='container-page pt-24'>
        <h1 className='text-section'>{t.notFound.title}</h1>
        <p className='mt-4 text-lead text-ink-muted'>{t.notFound.lead}</p>
        <Link to={to('/')} className='btn btn-solid mt-8'>{t.notFound.home}</Link>
      </div>
      <div className='relative mt-40 mb-32'><span className='led' /></div>
    </section>
  )
}

export default NotFoundPage
