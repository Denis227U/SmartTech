import './Grid.scss'
import clsx from 'clsx'

export default (props) => {
  const { className, children, columns = 1, gap = 20 } = props

  return (
    <ul
      className={clsx(`grid grid--${columns}`, className)}
      style={{ '--gridGap': `${gap}px` }}
    >
      {children.map((child, index) => (
        <li className="grid__item" key={index}>
          {child}
        </li>
      ))}
    </ul>
  )
}
