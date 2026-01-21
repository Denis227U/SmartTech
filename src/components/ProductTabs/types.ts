import { IComment } from '../Comment/types'

export interface ProductTabsProps {
  className: string
  commentsCount: number
}

export interface IFullProduct {
  id: string
  productId: string
  fullDescription: {
    title: string
    text: string
  }
  specifications: {
    title: string
    items: Record<string, string>
  }
  comments: {
    title: string
    items: IComment[]
  }
}
