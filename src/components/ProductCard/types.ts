import { ElementType } from 'react'

interface IProductPrice {
  current: number
  old?: number
  discountPercent: number
  discountAmount: number
  currency: string
}

interface IProductLabel {
  name: string
  color: string
}

export interface IProduct {
  id: string
  title: string
  imageSrc: string
  category: {
    label: string
  }
  rating: number
  commentsCount: number
  price: IProductPrice
  isFavorite: boolean
  isCompare: boolean
  isInCart: boolean
  labels: IProductLabel[]
}

export interface ProductCardProps extends Omit<IProduct, 'id' | 'category'> {
  categoryLabel: string
  className?: string
  TitleTag?: ElementType
}
