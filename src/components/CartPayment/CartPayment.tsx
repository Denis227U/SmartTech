import CartSection from '../CartSection'
import Select from '@/components/Select'
import './CartPayment.scss'
import type { CartPaymentProps } from './types'

export default (props: CartPaymentProps) => {
  const {
    titleId,
    stepId,
    title,
    nextStep,
    paymentOptions,
    isActive,
    extraAttrs,
  } = props

  return (
    <CartSection
      title={title}
      titleId={titleId}
      stepId={stepId}
      nextStep={nextStep}
      isActive={isActive}
      extraAttrs={extraAttrs}
    >
      <div className="cart-payment">
        <Select
          label="Способ оплаты"
          labelId="cart-payment"
          selectId="cartPayment"
          options={paymentOptions}
        />
      </div>
    </CartSection>
  )
}
