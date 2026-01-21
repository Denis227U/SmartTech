import { Image } from 'minista'
import './Comment.scss'
import clsx from 'clsx'
import Stars from '../Stars'
import type { CommentProps } from './types'

export default (props: CommentProps) => {
  const { className, rating, author, title, text, date } = props

  const MAX_RATING = 5

  return (
    <article className={clsx('comment', className)}>
      <header className="comment__header">
        {author.imageSrc ? (
          <Image className="comment__image" src={author.imageSrc} />
        ) : (
          <span className="comment__image-empty">{author.name?.[0]}</span>
        )}

        <span className="comment__author">{author.name}</span>
        <time className="comment__date" dateTime="2021-06-07">
          {date}
        </time>

        <div className="comment__rating">
          <Stars count={rating} />
          <span>
            {rating} из {MAX_RATING}
          </span>
        </div>
      </header>

      <h3 className="comment__title">{title}</h3>

      <p className="comment__text">{text}</p>
    </article>
  )
}
