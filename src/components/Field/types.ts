import type { InputHTMLAttributes, ReactNode } from 'react'

export type FieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'required' | 'prefix'
> & {
  label: string
  isRequired?: boolean
  isVisibleLabel?: boolean
  prefix?: ReactNode
  suffix?: ReactNode
  extraAttrs?: Record<string, string>
}
