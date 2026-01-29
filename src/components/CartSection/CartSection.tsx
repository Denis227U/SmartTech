import clsx from 'clsx'
import Button from '@/components/Button'
import './CartSection.scss'
import type { CartSectionProps } from './types'

export default (props: CartSectionProps) => {
  const {
    className,
    title,
    titleId,
    stepId,
    nextStep,
    isLastStap = false,
    isActive = false,
    children,
    extraAttrs,
  } = props

  const isVisited = false

  return (
    <section
      className={clsx('cart__section', isActive && 'is-active', className)}
      aria-labelledby={titleId}
      {...extraAttrs}
    >
      <div className="cart__section-inner">
        <header
          className={clsx('cart__section-header', isActive && 'is-active')}
          data-js-cart-section-header=""
        >
          <h2 className="cart__section-title h3" id={titleId}>
            {title}
          </h2>

          <Button
            type="button"
            className={clsx(
              'cart__section-button-step button--outline',
              !isActive && isVisited && 'is-active'
            )}
            aria-hidden={!isActive && isVisited ? 'false' : 'true'}
            aria-expanded={!isActive ? 'false' : 'true'}
            aria-controls={`cart-body-${stepId}`}
            aria-label={`Редактировать данные на шаге: ${title}`}
            data-js-cart-prev-button=""
          >
            Изменить
          </Button>
        </header>

        <div
          id={`cart-body-${stepId}`}
          className={clsx('cart__section-body', isActive && 'is-active')}
          data-js-cart-section-body=""
        >
          {children}
        </div>

        <div
          className="cart__section-preview"
          data-js-cart-section-preview=""
        ></div>
      </div>

      {!isLastStap && (
        <Button
          type="button"
          className={clsx(
            'cart__section-button-step button--main',
            isActive && 'is-active'
          )}
          aria-hidden={isActive ? 'false' : 'true'}
          aria-expanded="false"
          aria-controls={`cart-body-${parseInt(stepId) + 1}`}
          aria-label={`Перейти к следующему шагу: ${nextStep}`}
          data-js-cart-next-button=""
        >
          Далее
        </Button>
      )}
    </section>
  )
}
