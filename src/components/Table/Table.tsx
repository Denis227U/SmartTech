import './Table.scss'
import clsx from 'clsx'
import { TableProps } from './types'

export default (props: TableProps) => {
  const { className, title, items } = props

  return (
    <table className={clsx('table', className)}>
      {title && <caption className="table__title h3">{title}</caption>}

      <tbody>
        {items.map(([label, value]) => (
          <tr className="table__row" key={label}>
            <th className="table__cell table__cell--header">{label}</th>
            <td className="table__cell">{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
