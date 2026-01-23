import './FieldCounter.scss'
import clsx from 'clsx'
import type { FieldCounterProps } from './types'

export default (props: FieldCounterProps) => {
  const { className, count, inputId } = props

  return (
    <div
      className={clsx('field-count', className)}
      role="group"
      aria-labelledby="field-count-title"
      data-js-counter=""
    >
      <h3 id="field-count-title" className="visually-hidden">
        Количество товара
      </h3>

      <button
        type="button"
        className="field-count__btn field-count__btn--minus"
        aria-controls={inputId}
        title="Уменьшить количество"
        aria-label="Уменьшить количество"
        disabled
        data-js-counter-button-minus=""
      >
        -
      </button>
      <input
        id={inputId}
        className="field-count__numeric"
        type="number"
        name="product-count"
        value={count}
        min="1"
        max="99"
        step="1"
        inputMode="numeric"
        aria-live="polite"
        aria-label="Текущее количество"
        data-js-counter-input=""
      />
      <button
        type="button"
        className="field-count__btn field-count__btn--plus"
        aria-controls={inputId}
        title="Увеличить количество"
        aria-label="Увеличить количество"
        data-js-counter-button-plus=""
      >
        +
      </button>
    </div>
  )
}
