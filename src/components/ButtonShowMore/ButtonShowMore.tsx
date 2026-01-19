import Icon from '@/components/Icon'
import './ButtonShowMore.scss'
import clsx from 'clsx'
import type { ButtonShowMoreProps } from './types'

export default (props: ButtonShowMoreProps) => {
  const { className, text = 'Показать больше' } = props

  return (
    <button className={clsx('show-more-button', className)} type="button">
      <span>{text}</span>

      <Icon name="plus-circle" hasFill />
    </button>
  )
}
