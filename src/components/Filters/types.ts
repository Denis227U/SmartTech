import { PropsWithChildren } from 'react'

interface IFilterOption {
  label: string
  checked: boolean
  count: number
}

interface IRange {
  from: number
  to: number
  min: number
  max: number
}

export interface IRangeFilter {
  title: string
  name: string
  range: IRange
}

export interface IListFilter {
  title: string
  name: string
  options: IFilterOption[]
}

export type TFilters = (IRangeFilter | IListFilter)[]

export interface FiltersRangeProps extends IRange {
  name: string
}

export interface FiltersListProps {
  options: IFilterOption[]
  name: string
}

export type FiltersItemProps = PropsWithChildren<{
  title: string
  id: number
  open?: boolean
}>

export type FiltersProps = PropsWithChildren<{
  className?: string
  extraAttrs?: Record<string, string>
}>
