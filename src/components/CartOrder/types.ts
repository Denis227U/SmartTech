import { IProduct } from '../ProductCard/types'

interface IOrderItem
  extends Pick<IProduct, 'id' | 'title' | 'imageSrc' | 'price'> {
  count: number
}

export interface CartOrderProps {
  title: string
  titleId: string
  stepId: string
  nextStep: string
  orders: IOrderItem[]
  isActive?: boolean
  extraAttrs: Record<string, string | boolean>
}
