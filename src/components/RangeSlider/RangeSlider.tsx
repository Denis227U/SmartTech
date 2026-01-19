import './RangeSlider.scss'
import clsx from 'clsx'

import type { RangeSliderProps } from './types'

export default (props: RangeSliderProps) => {
  const { className, extraAttrs } = props

  return <div className={clsx('range-slider', className)} {...extraAttrs}></div>
}
