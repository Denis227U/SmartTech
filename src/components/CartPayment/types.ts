import { BaseCartSectionProps } from '../CartSection/types'

interface IPaymentOption {
  title: string
  value: string
}

export interface CartPaymentProps extends BaseCartSectionProps {
  paymentOptions: IPaymentOption[]
}
