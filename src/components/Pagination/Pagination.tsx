import Button from '../Button'
import Icon from '../Icon'
import './Pagination.scss'
import clsx from 'clsx'
import type { PaginationProps } from './types'

export default (props: PaginationProps) => {
  const { className, currentPage, totalPages } = props

  const pages = new Array(totalPages).fill(undefined)

  return (
    <div className={clsx('pagination', className)}>
      <Button
        href="/"
        className={clsx(
          'pagination__item button--gray pagination__item--prev',
          currentPage === 1 && 'pagination__item--disabled'
        )}
      >
        <Icon name="arrow-right" hasFill />
      </Button>

      {totalPages <= 8 ? (
        pages.map((_, index) => (
          <Button
            href="/"
            className={clsx(
              'pagination__item button--gray',
              currentPage === index + 1 &&
                'pagination__item--active button--main'
            )}
            key={index}
          >
            {index + 1}
          </Button>
        ))
      ) : (
        <>
          {pages.slice(0, 3).map((_, index) => (
            <Button
              href="/"
              className={clsx(
                'pagination__item button--gray',
                currentPage === index + 1 &&
                  'pagination__item--active button--main'
              )}
              key={index}
            >
              {index + 1}
            </Button>
          ))}

          <span className="pagination__dots">...</span>
          <Button
            href="/"
            className={clsx(
              'pagination__item button--gray',
              currentPage === totalPages &&
                'pagination__item--active button--main'
            )}
          >
            {totalPages}
          </Button>
        </>
      )}

      <Button
        href="/"
        className="pagination__item button--gray pagination__item--next"
      >
        <Icon name="arrow-right" hasFill />
      </Button>
    </div>
  )
}
