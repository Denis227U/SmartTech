import './Checkbox.scss'
import clsx from 'clsx'
import type { CheckboxProps } from './types'

export default (props: CheckboxProps) => {
  const {
    className,
    text,
    name,
    checked = false,
    required = false,
    link,
  } = props

  return (
    <label className={clsx('checkbox', className)}>
      <input
        className="checkbox__input"
        type="checkbox"
        required={required}
        name={name}
        defaultChecked={checked}
      />
      <span className="checkbox__label">
        {text}

        {link && (
          <a href={link.href} className="checkbox__link">
            {link.label}
          </a>
        )}
      </span>
    </label>
  )
}
