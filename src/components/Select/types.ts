import { OptionHTMLAttributes, SelectHTMLAttributes } from 'react'

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string
  labelId: string
  selectId: string
  isRequired?: boolean
  isLabelVisible?: boolean
  options: OptionHTMLAttributes<HTMLOptionElement>[]
}
