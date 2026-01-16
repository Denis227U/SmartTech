export interface INewsItem {
  id: string
  title: string
  text: string
  href: string
  date: string
}

export interface NewsCardProps extends Omit<INewsItem, 'id'> {
  className?: string
}
