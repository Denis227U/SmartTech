interface IFooterMenuLink {
  label: string
  href: string
}

export interface IFooterMenuItem {
  title: string
  links: IFooterMenuLink[]
}

export type TFooterAddressItem = string
