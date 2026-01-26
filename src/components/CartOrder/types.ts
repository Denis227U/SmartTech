import { BaseCartSectionProps } from '../CartSection/types'
import { IProduct } from '../ProductCard/types'

interface IOrderItem
  extends Pick<IProduct, 'id' | 'title' | 'imageSrc' | 'price'> {
  count: number
}

export interface CartOrderProps extends BaseCartSectionProps {
  orders: IOrderItem[]
}
