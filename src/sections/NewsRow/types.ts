import type { INewsItem } from '@/components/NewsCard/types'

export interface NewsRowProps {
  title: string
  titleId: string
  link: string
  href: string
  items: INewsItem[]
}
