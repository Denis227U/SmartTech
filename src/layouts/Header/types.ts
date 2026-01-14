export interface HeaderProps {
  url?: string
}

export interface IUserMenuItem {
  title: string
  iconName: string
  href: string
  count: number
}

export interface IMainMenuItem {
  label: string
  href: string
}

export interface IProfileMenuItem {
  title: string
  href: string
}

export interface ICategoryMenuItem {
  name: string
  slug: string
  href: string
  imageSrc: string
}
