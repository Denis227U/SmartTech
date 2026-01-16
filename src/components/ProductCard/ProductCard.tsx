import clsx from 'clsx'
import { Image } from 'minista'
import Badge from '../Badge'
import Button from '../Button'
import Icon from '../Icon'
import Stars from '../Stars'
import './ProductCard.scss'
import type { ProductCardProps } from './types'

export default (props: ProductCardProps) => {
  const {
    className,
    title,
    imageSrc,
    categoryLabel,
    rating,
    commentsCount,
    price,
    isFavorite,
    isCompare,
    isInCart,
    labels,
    TitleTag = 'h3',
  } = props

  const productUrl = '/'

  const colors = labels.reduce((acc: Record<string, string>, item) => {
    acc[item.color] = `var(--color-${item.color})`
    return acc
  }, {})

  return (
    <article
      className={clsx('product-card', className)}
      style={{ '--priceCurrency': `" ${price.currency}"` }}
    >
      <ul className="product-card__label-list">
        {labels.map(({ name, color }) => (
          <li
            className="product-card__label-item"
            style={{ backgroundColor: `${colors[color]}` }}
            key={name}
          >
            {name}
          </li>
        ))}
      </ul>

      <header className="product-card__header">
        <a href={productUrl}>
          <Image
            className="product-card__image"
            src={imageSrc}
            alt={title}
            title={title}
          />
        </a>

        <span className="product-card__subtitle">{categoryLabel}</span>

        <a href={productUrl} className="product-card__link">
          <TitleTag className="product-card__title">{title}</TitleTag>
        </a>
      </header>

      <div className="product-card__review">
        <Stars className="product-card__rating" count={rating} />

        <Badge
          className="product-card__comments"
          iconName="message"
          text={String(commentsCount)}
        />
      </div>

      <div className="product-card__prices">
        {price.old && (
          <span className="product-card__price-old">{price.old}</span>
        )}
        <span className="product-card__price-current">{price.current}</span>
        {(price.discountPercent || price.discountAmount) && (
          <div className="product-card__discount">
            {price.discountPercent && (
              <span className="product-card__discount-percent">
                {price.discountPercent}%
              </span>
            )}
            {price.discountAmount && (
              <span className="product-card__discount-amount">
                {price.discountAmount}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="product-card__actions">
        <Button
          className={clsx('button--gray', isFavorite && 'is-active')}
          title={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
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

      <footer className="product-card__footer">
        <Button className="product-card__button-wide button--outline">
          Купить в 1 клик
        </Button>

        {isInCart ? (
          <Button
            className="button--added-to-cart"
            title="Убрать товар из корзины"
            aria-label="Убрать товар из корзины"
          >
            <Icon name="added-to-cart" hasFill />
          </Button>
        ) : (
          <Button
            className="button--main"
            title="Добавить товар в корзину"
            aria-label="Добавить товар в корзину"
          >
            <Icon name="cart" hasFill />
          </Button>
        )}
      </footer>
    </article>
  )
}
