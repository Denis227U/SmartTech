import type { HTMLAttributes, PropsWithChildren } from 'react'

type TBasePanelButton = {
  title: string
  iconName: 'home' | 'catalog' | 'cart' | 'search' | 'more'
}

export type TLinkPanelButton = TBasePanelButton & {
  href: string
  triggerId?: never
}

export type TActionPanelButton = TBasePanelButton & {
  triggerId: string
  href?: never
}

export type TPanelButton = TLinkPanelButton | TActionPanelButton

export interface MobilePanelContentNavProps {
  url: string
}

export type MobilePanelItemProps = PropsWithChildren

export type MobilePanelMenuProps = PropsWithChildren<{
  className?: string
  ariaLabel: string
}>

export interface MobilePanelProps {
  url: string
}
