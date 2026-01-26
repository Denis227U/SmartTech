import { HTMLAttributes, PropsWithChildren } from 'react'

export type BaseCartSectionProps = {
  title: string
  titleId: string
  stepId: string
  nextStep?: string
  isLastStap?: boolean
  isActive?: boolean
  extraAttrs?: Record<string, string | boolean>
}

export type CartSectionProps = PropsWithChildren<
  {
    className?: string
  } & BaseCartSectionProps &
    HTMLAttributes<HTMLElement>
>
