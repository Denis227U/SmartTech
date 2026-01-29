import clsx from 'clsx'
import './Select.scss'
import type { SelectProps } from './types'

export default (props: SelectProps) => {
  const {
    className,
    label,
    labelId,
    selectId,
    isLabelVisible = false,
    options,
    disabled = false,
  } = props

  return (
    <div className={clsx('select', className)} data-js-select="">
      <label
        className={clsx('select__label', !isLabelVisible && 'visually-hidden')}
        id={`${labelId}-select-label`}
        htmlFor={selectId}
      >
        {label}
      </label>
      <select
        className="select__original-control field__control"
        id={selectId}
        name={selectId}
        tabIndex={-1}
        disabled={disabled}
        data-js-select-original-control=""
      >
        {options.map(({ title, value }, index) => (
          <option
            value={value}
            selected={index === 0 ? true : false}
            key={index}
          >
            {title}
          </option>
        ))}
      </select>
      <div className="select__body">
        <div
          className="select__button field__control"
          tabIndex={0}
          role="combobox"
          aria-expanded="false"
          aria-haspopup="listbox"
          aria-controls={`${labelId}-select-dropdown`}
          aria-labelledby={`${labelId}-select-label`}
          data-js-select-button=""
        >
          {options[0].title}
        </div>
        <div
          className="select__dropdown"
          id={`${labelId}-select-dropdown`}
          role="listbox"
          aria-labelledby={`${labelId}-select-label`}
          data-js-select-dropdown=""
        >
          {options.map(({ title }, index) => (
            <div
              className={clsx(
                'select__option',
                index === 0 && 'is-selected is-current'
              )}
              key={index}
              id={`${labelId}-select-option-${index + 1}`}
              role="option"
              aria-selected={index === 0 ? 'true' : 'false'}
              data-js-select-option=""
            >
              {title}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
