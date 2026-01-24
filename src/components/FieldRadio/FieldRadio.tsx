import './FieldRadio.scss'
import clsx from 'clsx'
import type { FieldRadioProps } from './types'

export default (props: FieldRadioProps) => {
  const {
    className,
    id,
    label,
    description,
    value,
    name,
    checked,
    extraAttrs,
    ...rest
  } = props

  return (
    <div
      className={clsx(
        'field-radio',
        description && 'field-radio--rows-2',
        className
      )}
      {...extraAttrs}
    >
      <input
        className="field-radio__control"
        id={`${id}-radio`}
        type="radio"
        name={name}
        value={value}
        defaultChecked={checked}
        {...rest}
      />
      <label className="field-radio__label" htmlFor={`${id}-radio`}>
        <span className={clsx(description && 'field-radio__label-title')}>
          {label}
        </span>

        {description && (
          <span className="field-radio__label-description">{description}</span>
        )}
      </label>
    </div>
  )
}
