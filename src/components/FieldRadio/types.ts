import { InputHTMLAttributes } from 'react'

export type FieldRadioProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'required'
> & {
  className?: string
  label: string
  description?: string
  extraAttrs?: Record<string, string>
}
