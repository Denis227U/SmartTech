import './Cart.scss'
import Section from '@/layouts/Section'
import CartSection from '@/components/CartSection'
import CartOrderSummary from '@/components/CartOrderSummary'
import CartOrder from '@/components/CartOrder'
import type { CartProps } from './types'

import orderSummary from '@/assets/data/cart-order-summary.json'
import products from '@/assets/data/products.json'

export default (props: CartProps) => {
  const { titleId, title } = props

  const orders = products.slice(1, 3).map((product) => {
    const { id, title, imageSrc, price } = product
    const count = 1

    return { id, title, imageSrc, price, count }
  })

  return (
    <Section title={title} titleId={titleId} TitleTag="h1" TitleClass="h2">
      <div className="cart" data-js-cart="">
        <form action="/" className="cart__form" aria-labelledby={titleId}>
          <CartOrder
            title="Ваш заказ"
            titleId="cart-order-title"
            stepId="1"
            nextStep="Способ получения"
            orders={orders}
            isActive
            extraAttrs={{
              'data-js-cart-section': 'step-1',
              'data-js-cart-section-visited': true,
            }}
          />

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
