import type { FormHTMLAttributes, PropsWithChildren, ReactNode } from 'react'

export type ModalProps = PropsWithChildren<{
  title: string
  titleId: string
  modalId: string
  className?: string
  iconTitle?: ReactNode
  isVisibleTitle?: boolean
  isVisible?: boolean
}>

export type ModalFormProps = PropsWithChildren<
  {
    className?: string
  } & FormHTMLAttributes<HTMLFormElement>
>

export type ModalFooterProps = PropsWithChildren
