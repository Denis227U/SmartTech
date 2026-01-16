import Icon from '../Icon'
import './Badge.scss'
import clsx from 'clsx'
import { BadgeProps } from './types'

export default (props: BadgeProps) => {
  const { className, iconName, text } = props

  return (
    <div className={clsx('badge', className)}>
      {iconName && <Icon name={iconName} />}

      <span className="badge__text">{text}</span>
    </div>
  )
}
