import { HTMLAttributes, PropsWithChildren } from 'react'

export type CartSectionProps = PropsWithChildren<
  {
    className?: string
    title: string
    titleId: string
    stepId: string
    nextStep?: string
    isLastStap?: boolean
    isActive?: boolean
    extraAttrs?: Record<string, string | boolean>
  } & HTMLAttributes<HTMLElement>
>
