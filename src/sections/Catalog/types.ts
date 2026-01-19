export interface CatalogProps {
  title: string
  titleId: string
}

export enum ProductSort {
  Popular = 'viewsCount',
  Rating = 'rating',
  PriceDESC = 'price',
  PriceASC = '-price',
  Newest = 'date',
}

export interface SortOption {
  title: string
  value: ProductSort
}
