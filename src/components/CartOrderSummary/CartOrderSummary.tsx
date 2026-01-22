import clsx from 'clsx'
import formatPrice from '@/utils/formatPrice'
import Button from '../Button'
import Checkbox from '../Checkbox'
import './CartOrderSummary.scss'
import type { CartOrderSummaryProps } from './types'

export default (props: CartOrderSummaryProps) => {
  const { className, title, titleId, summary } = props

  return (
    <aside
      className={clsx('order-summary', className)}
      aria-labelledby={titleId}
      style={{ '--priceCurrency': `" ${summary.currency}"` }}
    >
      <div className="order-summary__inner">
        <h3 className="h3" id={titleId}>
          {title}
        </h3>

        {summary.items.map(({ label, value }) => {
          const isDigit = typeof value === 'number'

          return (
            <div className="order-summary__item" key={label}>
              <span className="order-summary__label">{label}</span>
              <span
                className={clsx(
                  'order-summary__value',
                  isDigit && 'order-summary__value--amount'
                )}
              >
                {isDigit ? formatPrice(value) : value}
              </span>
            </div>
          )
        })}

        <div className="order-summary__divider"></div>

        <div className="order-summary__item order-summary__item--total">
          <span className="order-summary__label">{summary.total.label}</span>
          <span className="order-summary__value order-summary__value--amount">
            {typeof summary.total.value === 'number'
              ? formatPrice(summary.total.value)
              : summary.total.value}
          </span>
        </div>

        <Button type="submit" className="button--main" disabled>
          Оформить заказ
        </Button>
      </div>

      <Checkbox
        className="order-summary__checkbox"
        text="Подтверждая заказ, я принимаю условия "
        link={{
          label: 'пользовательского соглашения',
          href: '/',
        }}
        name="order-summary-checkbox"
        checked
        required
      />
    </aside>
  )
}
