import clsx from 'clsx'
import Tabs from '../Tabs'
import './ProductTabs.scss'
import type { IFullProduct, ProductTabsProps } from './types'

import productDetails from '@/assets/data/product-details.json'

export default (props: ProductTabsProps) => {
  const { className, commentsCount } = props

  const productFullDescriptions = (
    productDetails satisfies IFullProduct
  ).fullDescription.text.split('\n\n')

  return (
    <Tabs className={clsx(className)}>
      <Tabs.Header>
        <Tabs.Trigger tabId={1} isActive>
          Описание
        </Tabs.Trigger>
        <Tabs.Trigger tabId={2}>Характеристики</Tabs.Trigger>
        <Tabs.Trigger tabId={3}>Отзывы ({commentsCount})</Tabs.Trigger>
      </Tabs.Header>

      <Tabs.Content tabId={1} isActive>
        <h2 className="product-details__tabs-title h3">
          {(productDetails satisfies IFullProduct).fullDescription.title}
        </h2>

        <div className="product-details__tabs-text">
          {productFullDescriptions.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>
      </Tabs.Content>

      <Tabs.Content tabId={2}>Характеристики</Tabs.Content>

      <Tabs.Content tabId={3}>Отзывы</Tabs.Content>
    </Tabs>
  )
}
