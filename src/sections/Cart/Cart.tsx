import './Cart.scss'
import Section from '@/layouts/Section'
import CartSection from '@/components/CartSection'
import CartOrderSummary from '@/components/CartOrderSummary'
import type { CartProps } from './types'

import orderSummary from '@/assets/data/cart-order-summary.json'

export default (props: CartProps) => {
  const { titleId, title } = props

  return (
    <Section title={title} titleId={titleId} TitleTag="h1" TitleClass="h2">
      <div className="cart" data-js-cart="">
        <form action="/" className="cart__form" aria-labelledby={titleId}>
          <CartSection
            title="Ваш заказ"
            titleId="cart-order-title"
            stepId="1"
            nextStep="Способ получения"
            isActive
            extraAttrs={{
              'data-js-cart-section': 'step-1',
              'data-js-cart-section-visited': true,
            }}
          >
            <div style={{ fontSize: '50px' }}>
              <a href="/">CartOrder</a>
            </div>
          </CartSection>

          <CartSection
            title="Способ получения"
            titleId="cart-receiving-title"
            stepId="2"
            nextStep="Способ оплаты"
            extraAttrs={{
              'data-js-cart-section': 'step-2',
              'data-js-cart-section-visited': false,
            }}
          >
            <div style={{ fontSize: '50px' }}>
              <a href="/">CartReceiving</a>
            </div>
          </CartSection>

          <CartSection
            title="Способ оплаты"
            titleId="cart-payment-title"
            stepId="3"
            nextStep="Получатель"
            extraAttrs={{
              'data-js-cart-section': 'step-3',
              'data-js-cart-section-visited': false,
            }}
          >
            <div style={{ fontSize: '50px' }}>
              <a href="/">CartPayment</a>
            </div>
          </CartSection>

          <CartSection
            title="Получатель"
            titleId="cart-recipient-title"
            stepId="4"
            isLastStap
            extraAttrs={{
              'data-js-cart-section': 'step-4',
              'data-js-cart-section-visited': false,
            }}
          >
            <div style={{ fontSize: '50px' }}>
              <a href="/">CartRecipient</a>
            </div>
          </CartSection>

          <div className="cart__sticky-wrapper">
            <CartOrderSummary
              className="cart__order-summary"
              title="Итого"
              titleId="cart-order-summary-title"
              summary={orderSummary}
            />
          </div>
        </form>
      </div>
    </Section>
  )
}
