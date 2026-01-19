import clsx from 'clsx'
import Checkbox from '../Checkbox'
import Icon from '../Icon'
import RangeSlider from '../RangeSlider'
import './Filters.scss'
import type {
  FiltersItemProps,
  FiltersListProps,
  FiltersProps,
  FiltersRangeProps,
} from './types'

const List = (props: FiltersListProps) => {
  const { options, name } = props

  return (
    <ul className="filters__item-list">
      {options.map(({ label, checked, count }) => (
        <li className="filters__item-list-option" key={label}>
          <Checkbox text={label} name={name} checked={checked} />

          <span className="filters__item-list-count">{count ?? 0}</span>
        </li>
      ))}
    </ul>
  )
}

const Range = (props: FiltersRangeProps) => {
  const { from, to, min, max, name } = props

  return (
    <div className="filters__item-range" data-js-range-slider-wrapper="">
      <div className="filters__item-range-field">
        <label className="filters__item-range-field-label" htmlFor="rangeFrom">
          от
        </label>
        <input
          className="filters__item-range-field-control"
          id="rangeFrom"
          name={`${name}-from`}
          placeholder={`${min}`}
          defaultValue={`${from}`}
          data-js-range-slider-from=""
        />
      </div>
      <div className="filters__item-range-field">
        <label className="filters__item-range-field-label" htmlFor="rangeTo">
          до
        </label>
        <input
          className="filters__item-range-field-control"
          id="rangeTo"
          name={`${name}-to`}
          placeholder={`${max}`}
          defaultValue={`${to}`}
          data-js-range-slider-to=""
        />
      </div>

      <RangeSlider
        className="filters__item-range-slider"
        extraAttrs={{
          'data-js-range-slider': JSON.stringify({
            start: [from, to],
            connect: true,
            behaviour: 'drag',
            step: 100,
            range: {
              min,
              max,
            },
          }),
        }}
      />
    </div>
  )
}

const Item = (props: FiltersItemProps) => {
  const { title, open = false, id, children } = props

  return (
    <li className="filters__item">
      <details className="filters__item-details" open={open}>
        <summary className="filters__item-header">
          <h3 className="filters__item-title">
            <span role="term" aria-details={`filters-${id}`}>
              {title}
            </span>
          </h3>

          <Icon name="arrow-right" hasFill />
        </summary>
      </details>

      <div
        className="filters__item-content"
        id={`filters-${id}`}
        role="definition"
      >
        <div className="filters__item-inner">
          <div className="filters__item-body">{children}</div>
        </div>
      </div>
    </li>
  )
}

const Filters = (props: FiltersProps) => {
  const { className, children, extraAttrs } = props

  let childrenArray
  const newChildrenArray = []

  if (Array.isArray(children)) {
    childrenArray = children
  } else if (children !== undefined && children !== null) {
    childrenArray = [children]
  } else {
    childrenArray = []
  }

  const buttonToInsert = (
    <button
      className="button button--main"
      key="filters-button-submit"
      type="submit"
      onClick={() => alert('Кнопка вставлена!')}
    >
      Применить
    </button>
  )

  if (childrenArray.length > 0) {
    newChildrenArray.push(childrenArray[0])
    newChildrenArray.push(buttonToInsert)
  }

  for (let i = 1; i < childrenArray.length; i++) {
    newChildrenArray.push(childrenArray[i])
  }

  return (
    <form action="/" className={clsx('filters', className)} {...extraAttrs}>
      <ul className="filters__list">{newChildrenArray}</ul>
    </form>
  )
}

Filters.Item = Item
Filters.Range = Range
Filters.List = List

export default Filters
