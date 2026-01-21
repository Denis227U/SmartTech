import clsx from 'clsx'
import Tabs from '../Tabs'
import Table from '../Table'
import Comment from '../Comment'
import Button from '../Button'
import './ProductTabs.scss'
import type { IFullProduct, ProductTabsProps } from './types'

import productDetails from '@/assets/data/product-details.json'

export default (props: ProductTabsProps) => {
  const { className, commentsCount } = props

  const details = productDetails as IFullProduct

  const productFullDescriptions = details.fullDescription.text.split('\n\n')

  const productSpecifications = Object.entries(details.specifications.items)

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
          {details.fullDescription.title}
        </h2>

        <div className="product-details__tabs-text">
          {productFullDescriptions.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>
      </Tabs.Content>

      <Tabs.Content tabId={2}>
        <Table
          title={details.specifications.title}
          items={productSpecifications}
        />
      </Tabs.Content>

      <Tabs.Content tabId={3}>
        <h2 className="product-details__tabs-title h3">
          {details.comments.title}
        </h2>

        <div className="product-details__comments">
          <div className="product-details__comments-inner">
            {details.comments.items.map(({ id, ...rest }) => (
              <Comment key={id} {...rest} />
            ))}
          </div>

          <div className="product-details__comments-trigger">
            <span className="product-details__comments-trigger-title">
              Напишите своё мнение о товаре
            </span>
            <span className="product-details__comments-trigger-text">
              Сделайте выбор других покупалетей легче
            </span>
            <Button
              type="button"
              className="product-details__comments-trigger-button button--main"
            >
              Написать отзыв
            </Button>
          </div>
        </div>
      </Tabs.Content>
    </Tabs>
  )
}
