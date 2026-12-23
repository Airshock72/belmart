import type { ReactNode } from 'react'
import useLocale from 'src/hooks/useLocale.ts'

interface ExternalLinkProps {
  href: string
  children: ReactNode
  className?: string
}

const ExternalLink = ({ href, children, className }: ExternalLinkProps) => {
  const { t } = useLocale()

  return (
    <a href={href} target='_blank' rel='noopener noreferrer' className={className}>
      {children}
      <span className='sr-only'> ({t.actions.newTab})</span>
    </a>
  )
}

export default ExternalLink
