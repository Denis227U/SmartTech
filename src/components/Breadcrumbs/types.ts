interface IBreadcrumbsItem {
  label: string
  href?: string
}

export interface BreadcrumbsProps {
  className?: string
  items: IBreadcrumbsItem[]
}
