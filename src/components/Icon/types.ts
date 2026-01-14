import { HTMLAttributes, SVGProps } from 'react'

export interface IIconProps extends HTMLAttributes<HTMLElement> {
  name: string
  hasFill?: boolean
  fullFill?: boolean
  ariaLabel?: string
  ariaHidden?: boolean
}

export type TIconRestProps = SVGProps<SVGSVGElement>
