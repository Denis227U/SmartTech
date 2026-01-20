import { PropsWithChildren } from 'react'

export type TabsTriggerProps = PropsWithChildren<{
  tabId: number
  isActive?: boolean
}>

export type TabsHeaderProps = PropsWithChildren

export type TabsContentProps = PropsWithChildren<{
  tabId: number
  isActive?: boolean
}>

export type TabsProps = PropsWithChildren<{
  className?: string
}>
