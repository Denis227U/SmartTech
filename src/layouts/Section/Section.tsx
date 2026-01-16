import clsx from 'clsx'
import Link from '@/components/Link'
import './Section.scss'
import type { TSectionProps } from './types'

export default (props: TSectionProps) => {
  const {
    className,
    title,
    titleId,
    TitleTag = 'h2',
    TitleClass = 'h3',
    link,
    href,
    children,
  } = props

  return (
    <section
      className={clsx('section', 'container', className)}
      aria-labelledby={titleId}
    >
      <header className="section__header">
        <TitleTag className={clsx('section__title', TitleClass)} id={titleId}>
          {title}
        </TitleTag>
        {link && href && <Link href={href}>{link}</Link>}
      </header>
      <div className="section__body">{children}</div>
    </section>
  )
}
