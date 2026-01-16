import './BannerCard.scss'
import clsx from 'clsx'
import { Image } from 'minista'
import type { BannerCardProps } from './types'

export default (props: BannerCardProps) => {
  const { className, text, imageSrc } = props

  return (
    <div className={clsx('banner-card', 'tile', className)}>
      <div className="banner-card__text">
        <p>{text}</p>
      </div>

      <Image className="banner-card__image" src={imageSrc} />
    </div>
  )
}
