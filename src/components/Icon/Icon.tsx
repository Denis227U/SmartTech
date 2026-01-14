import './Icon.scss'
import clsx from 'clsx'
import { Icon as MinistaIcon } from 'minista'
import type { IIconProps, TIconRestProps } from './types'

export default (props: IIconProps) => {
  const {
    className,
    name,
    hasFill = false,
    ariaLabel,
    ariaHidden = true,
    fullFill = false,
  } = props

  const iconRestProps: TIconRestProps = {}

  if (fullFill) {
    iconRestProps.fill = 'currentColor'
    iconRestProps.stroke = 'currentColor'
  } else {
    iconRestProps.fill = hasFill ? 'currentColor' : 'none'
    iconRestProps.stroke = hasFill ? 'none' : 'currentColor'
  }

  if (ariaHidden) {
    iconRestProps['aria-hidden'] = 'true'
  }

  return (
    <span className={clsx('icon', className)} aria-label={ariaLabel}>
      <MinistaIcon iconId={name} {...iconRestProps} />
    </span>
  )
}
