import { PropsWithChildren } from 'react'

export type GridProps = PropsWithChildren<{
  className?: string
  columns: number
  gap: number
}>
