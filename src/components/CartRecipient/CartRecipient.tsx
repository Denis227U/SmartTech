import './CartRecipient.scss'
import Field from '@/components/Field'
import Checkbox from '@/components/Checkbox'
import CartSection from '../CartSection'
import { CartRecipientProps } from './types'

export default (props: CartRecipientProps) => {
  const { titleId, stepId, title, isActive, extraAttrs } = props

  return (
    <CartSection
      title={title}
      titleId={titleId}
      stepId={stepId}
      isActive={isActive}
      extraAttrs={extraAttrs}
      isLastStap
    >
      <div className="cart-recipient">
        <Field id="cartRecipientFirstname" label="Имя" placeholder="Иван" />

        <Field
          id="cartRecipientSecondname"
          label="Фамилия"
          placeholder="Иванов"
        />

        <Field
          id="cartRecipientPhone"
          label="Номер телефона"
          placeholder="+7 (9__) ___-__-__"
        />

        <Field
          id="cartRecipientEmail"
          label="Эл. почта"
          placeholder="smart@gmail.com"
        />

        <Checkbox
          className="cart-recipient__checkbox"
          text="Не перезванивать мне для подтверждения заказа"
          name="cart-recipient-checkbox"
          checked
        />
      </div>
    </CartSection>
  )
}
