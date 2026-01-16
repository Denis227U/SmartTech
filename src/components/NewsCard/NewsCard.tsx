import Link from '@/components/Link'
import './NewsCard.scss'
import clsx from 'clsx'
import { NewsCardProps } from './types'
import { formatDate } from '@/utils/formatDate'

export default (props: NewsCardProps) => {
  const { className, title, text, href, date } = props

  const dateTime = formatDate(date)

  return (
    <article className={clsx('news-card', 'tile', className)}>
      <header className="news-card__header">
        <a className="news-card__link" href={href}>
          <h3 className="h4">{title}</h3>
        </a>
      </header>

      <div className="news-card__text">
        <p>{text}</p>
      </div>

      <footer className="news-card__footer">
        <Link href={href}>Подробнее</Link>

        <time className="news-card__date" dateTime={dateTime}>
          {date}
        </time>
      </footer>
    </article>
  )
}
