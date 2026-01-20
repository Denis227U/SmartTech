import clsx from 'clsx'
import Stars from '@/components/Stars'
import Badge from '@/components/Badge'
import Button from '@/components/Button'
import Icon from '@/components/Icon'
import ProductSlider from '@/components/ProductSlider'
import ProductTabs from '@/components/ProductTabs'
import './ProductDetails.scss'
import type { IProduct } from '@/components/ProductCard/types'
import type { IProductShippingAndBillingItem } from './types'

import products from '@/assets/data/products.json'
import productShippingAndBilling from '@/assets/data/product-shipping-billing .json'

export default () => {
  const { title, rating, commentsCount, price, isFavorite, isCompare } =
    products[0] as IProduct

  return (
    <section
      className="product-details"
      aria-labelledby="product-details-title"
      style={{ '--priceCurrency': `" ${price.currency}"` }}
    >
      <div className="product-details__inner container">
        <ProductSlider />

        <h1 className="product-details__title h2" id="product-details-title">
          {title}
        </h1>

        <div className="product-details__info">
          <div className="product-details__review">
            <Stars count={rating} />

            <Badge iconName="message" text={String(commentsCount)} />
          </div>

          <div className="product-details__prices">
            {price.old && (
              <span className="product-details__price-old">{price.old}</span>
            )}
            <span className="product-details__price-current">
              {price.current}
            </span>
            {(price.discountPercent || price.discountAmount) && (
              <div className="product-details__discount">
                {price.discountPercent && (
                  <span className="product-details__discount-percent">
                    {price.discountPercent}%
                  </span>
                )}
                {price.discountAmount && (
                  <span className="product-details__discount-amount">
                    {price.discountAmount}
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="product-details__actions-1">
            <Button
              className={clsx('button--gray', isFavorite && 'is-active')}
              title={
                isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'
              }
              aria-label={
                isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'
              }
            >
              <Icon
                className="icon--like"
                name="like"
                fullFill={isFavorite ? true : false}
              />
            </Button>

            <Button
              className={clsx('button--gray', isCompare && 'is-active')}
              title={isCompare ? 'Убрать из сравнения' : 'Добавить в сравнение'}
              aria-label={
                isCompare ? 'Убрать из сравнения' : 'Добавить в сравнение'
              }
            >
              <Icon className="icon--compare" name="compare" hasFill />
            </Button>
          </div>

          <div className="product-details__actions-2">
            <Button className="button--main">В корзину</Button>

            <Button className="button--outline">Купить в 1 клик</Button>
          </div>
        </div>

        <div
          className="product-details__footer"
          aria-labelledby="delivery-and-payment-title"
        >
          <h2 className="visually-hidden" id="delivery-and-payment-title">
            Информация о доставке и оплате
          </h2>

          <ul className="product-details__delivery-payment-list">
            {(
              productShippingAndBilling satisfies IProductShippingAndBillingItem[]
            ).map(({ icon, title, description }) => (
              <li
                className="product-details__delivery-payment-item"
                key={title}
              >
                <Icon name={icon} hasFill />
                <h3 className="product-details__delivery-payment-item-title">
                  {title}
                </h3>
                <p className="product-details__delivery-payment-item-text">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ProductTabs
        className="product-details__tabs container"
        commentsCount={commentsCount}
      />
    </section>
  )
}
