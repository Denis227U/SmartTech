import './Field.scss'
import clsx from 'clsx'
import { FieldProps } from './types'

export default (props: FieldProps) => {
  const {
    className,
    id,
    label,
    isVisibleLabel = true,
    /**
     * undefined (default) | 'email' | 'textarea'
     */
    type,
    placeholder,
    isRequired,
    inputMode,
    prefix,
    suffix,
    extraAttrs,
  } = props

  const Component = type === 'textarea' ? 'textarea' : 'input'

  return (
    <div
      className={clsx(
        'field',
        prefix && 'field--with-prefix',
        suffix && 'field--with-suffix',
        className
      )}
    >
      {prefix && <span className={'field__prefix'}>{prefix}</span>}
      <label
        className={clsx('field__label', !isVisibleLabel && 'visually-hidden')}
        htmlFor={id}
      >
        {label}
        {isRequired && (
          <span className="field__required-star" aria-hidden="true">
            &nbsp;*
          </span>
        )}
      </label>
      <Component
        className="field__control"
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        required={isRequired}
        inputMode={inputMode}
        {...extraAttrs}
      />

      {suffix && <span className={'field__suffix'}>{suffix}</span>}
    </div>
  )
}
