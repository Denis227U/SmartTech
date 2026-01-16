import clsx from 'clsx'
import Icon from '../Icon'
import './Link.scss'
import type { LinkProps } from './types'

export default (props: LinkProps) => {
  const { className, href, children } = props

  return (
    <a href={href} className={clsx('link', className)}>
      <span>{children}</span>
      <Icon name="arrow-right" hasFill />
    </a>
  )
}
