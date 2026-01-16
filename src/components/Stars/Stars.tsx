import './Stars.scss'
import clsx from 'clsx'
import type { StarsProps } from './types'

export default (props: StarsProps) => {
  const { className, count } = props

  return <span className={clsx(`stars stars--${count}`, className)}></span>
}
