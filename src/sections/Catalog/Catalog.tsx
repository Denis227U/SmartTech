import './Catalog.scss'
import Section from '@/layouts/Section'
import Filters from '@/components/Filters'
import Grid from '@/components/Grid'
import ProductCard from '@/components/ProductCard'
import Pagination from '@/components/Pagination'
import ButtonShowMore from '@/components/ButtonShowMore'
import Icon from '@/components/Icon'
import Button from '@/components/Button'
import Modal from '@/components/Modal'
import { ProductSort, type CatalogProps, type SortOption } from './types'
import type { TFilters } from '@/components/Filters/types'

import filters from '@/assets/data/catalog-filters.json'
import products from '@/assets/data/products.json'

const PRODUCTS_SORT_LIST: SortOption[] = [
  { title: 'Популярные', value: ProductSort.Popular },
  { title: 'Высокий рейтинг', value: ProductSort.Rating },
  { title: 'Сначала дорогие', value: ProductSort.PriceDESC },
  { title: 'Сначала дешевые', value: ProductSort.PriceASC },
  { title: 'Новинки', value: ProductSort.Newest },
]

const ACTIVE_FILTERS = ['Подсветка: есть', 'Цена: от 3 600 ₽ до 17 000 ₽']

export default (props: CatalogProps) => {
  const { title, titleId } = props

  return (
    <Section title={title} titleId={titleId} TitleTag="h1" TitleClass="h2">
      <div className="catalog">
        <Modal
          className="modal--filters"
          title="Фильтры"
          titleId="modal-filters-title"
          modalId="modal-filters"
          iconTitle={<Icon name="filters" hasFill />}
        >
          <Filters
            className="catalog__filters"
            extraAttrs={{
              'data-js-catalog-filters-form': '',
            }}
          >
            {(filters satisfies TFilters).map(
              ({ title, name, range, options }, index) => {
                const isOpen = index >= 0 && index <= 1

                if (range) {
                  const { from, to, min, max } = range

                  return (
                    <Filters.Item
                      title={title}
                      key={title}
                      id={index + 1}
                      open={isOpen}
                    >
                      <Filters.Range
                        from={from}
                        to={to}
                        min={min}
                        max={max}
                        name={name}
                      />
                    </Filters.Item>
                  )
                }

                return (
                  <Filters.Item
                    title={title}
                    key={title}
                    id={index + 1}
                    open={isOpen}
                  >
                    <Filters.List options={options} name={name} />
                  </Filters.Item>
                )
              }
            )}
          </Filters>
        </Modal>

        <div className="catalog__content">
          <div className="catalog__header">
            <Button
              className="catalog__filters-button button--main"
              type="button"
              aria-haspopup="dialog"
              aria-label="Открыть фильтры"
              data-js-modal-btn-open="modal-filters"
            >
              <Icon name="filters" hasFill />
              <span>Фильтры</span>
            </Button>

            <ul className="catalog__chips">
              {ACTIVE_FILTERS.map((active) => (
                <li className="catalog__chips-item" key={active}>
                  <span>{active}</span>

                  <button type="button" className="catalog__chips-item-close">
                    <span>&times;</span>
                  </button>
                </li>
              ))}

              {ACTIVE_FILTERS.length > 0 && (
                <button type="button" className="catalog__chips-clear">
                  Очистить фильтры
                </button>
              )}
            </ul>

            <form action="/">
              <select className="field__control" name="product-sort">
                <option value="">Сортировка по</option>
                {PRODUCTS_SORT_LIST.map(({ title, value }, index) => (
                  <option
                    value={value}
                    selected={index === 0 ? true : false}
                    key={value}
                  >
                    {title}
                  </option>
                ))}
              </select>
              <noscript>
                <Button className="button--main" type="submit">
                  Применить
                </Button>
              </noscript>
            </form>
          </div>

          <Grid columns={3} gap={0}>
            {products.map(({ id, category, ...rest }) => (
              <ProductCard key={id} categoryLabel={category.label} {...rest} />
            ))}
          </Grid>

          <ButtonShowMore className="catalog__show-more-button" />

          <Pagination
            className="catalog__pagination"
            currentPage={1}
            totalPages={245}
          />
        </div>
      </div>
    </Section>
  )
}
