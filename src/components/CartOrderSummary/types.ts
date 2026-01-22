interface IOrderSummaryItem {
  label: string
  value: string | number
}

interface IOrderSummary {
  items: IOrderSummaryItem[]
  total: IOrderSummaryItem
  currency: string
}

export interface CartOrderSummaryProps {
  className?: string
  title: string
  titleId: string
  summary: IOrderSummary
}
