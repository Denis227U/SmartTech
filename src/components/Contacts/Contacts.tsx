import './Contacts.scss'
import clsx from 'clsx'
import type { ContactsProps, IContacts } from './types'

import contacts from '@/assets/data/contacts.json'

export default (props: ContactsProps) => {
  const { className } = props

  return (
    <div className={clsx('contacts', className)}>
      {(contacts satisfies IContacts).phoneNumbers.map(({ label, value }) => (
        <a href={`tel:${value}`} className="contacts__tel" key={label}>
          {label}
        </a>
      ))}

      <span className="contacts__text">
        {(contacts satisfies IContacts).workingHours}
      </span>
    </div>
  )
}
