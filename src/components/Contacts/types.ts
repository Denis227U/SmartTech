export interface ContactsProps {
  className: string
}

interface IPhoneNumber {
  label: string
  value: string
}

export interface IContacts {
  phoneNumbers: IPhoneNumber[]
  workingHours: string
}
