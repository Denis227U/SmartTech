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
}
