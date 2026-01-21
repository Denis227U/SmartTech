import clsx from 'clsx'
import './Breadcrumbs.scss'
import type { BreadcrumbsProps } from './types'

export default (props: BreadcrumbsProps) => {
  const { className, items } = props

  return (
    <nav
      className={clsx('breadcrumbs', 'container', className)}
      aria-label="Хлебные крошки"
    >
      <ul className="breadcrumbs__list">
        {items.map(({ label, href }) => {
          if (href) {
            return (
              <li key={label} className="breadcrumbs__item">
                <a className="breadcrumbs__link" href="/">
                  {label}
                </a>
              </li>
            )
          }

          return (
            <li key={label} className="breadcrumbs__item" aria-current="page">
              <span>{label}</span>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
