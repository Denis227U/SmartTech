import clsx from 'clsx'
import { Image } from 'minista'
import FieldCounter from '@/components/FieldCounter'
import Button from '@/components/Button'
import Icon from '@/components/Icon'
import CartSection from '../CartSection'
import formatPrice from '@/utils/formatPrice'
import './CartOrder.scss'
import type { CartOrderProps } from './types'

export default (props: CartOrderProps) => {
  const { titleId, stepId, title, nextStep, orders, isActive, extraAttrs } =
    props

  const isCollapsed = false

  return (
    <CartSection
      title={title}
      titleId={titleId}
      stepId={stepId}
      nextStep={nextStep}
      isActive={isActive}
      extraAttrs={extraAttrs}
    >
      <div className="cart-order">
        <ul className="cart-order__list">
          {orders.map(({ id, title, imageSrc, price, count }) => (
            <li
              className={clsx('cart-order__item', isCollapsed && 'is-collapse')}
              key={id}
              style={{ '--priceCurrency': `" ${price.currency}"` }}
              data-js-cart-order-item=""
            >
              <Image className="cart-order__item-image" src={imageSrc} />

              <a className="cart-order__item-link" href="/">
                <h4 className="cart-order__item-title">{title}</h4>
              </a>

              <FieldCounter
                inputId={`cart-product-input-id-${id}`}
                className="cart-order__item-field-count"
                count={count}
              />

              <div className="cart-order__item-price">
                {price.old && (
                  <span className="cart-order__item-price-old">
                    {formatPrice(price.old)}
                  </span>
                )}
                <span className="cart-order__item-price-current">
                  {formatPrice(price.current)}
                </span>
              </div>

              <Button type="button" className="cart-order__item-delete-button">
                <Icon name="delete" hasFill />
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </CartSection>
  )
}
