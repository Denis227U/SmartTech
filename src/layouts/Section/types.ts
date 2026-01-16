import type { PropsWithChildren, HTMLAttributes, ElementType } from 'react'

export type TSectionProps = PropsWithChildren<
  {
    title: string
    titleId: string
    className?: string
    TitleTag?: ElementType
    TitleClass?: string
    link?: string
    href?: string
  } & HTMLAttributes<HTMLElement>
>
