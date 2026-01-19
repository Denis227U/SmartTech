import { InputHTMLAttributes } from 'react'

interface ICheckboxLink {
  label: string
  href: string
}

export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type'
> & {
  text: string
  link?: ICheckboxLink
}
