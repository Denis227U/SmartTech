import BannerCard from '@/components/BannerCard'
import './BannersRow.scss'
import Grid from '@/components/Grid'
import clsx from 'clsx'
import type { BannersRowProps } from './types'
import type { IBanner } from '@/components/BannerCard/types'

export default (props: BannersRowProps) => {
  const { className, titleId, title, items } = props

  return (
    <section
      className={clsx('banners-row', 'container', className)}
      aria-labelledby={titleId}
    >
      <h2 className="banners-row__title visually-hidden" id={titleId}>
        {title}
      </h2>

      <Grid className="banners-row__grid" columns={2}>
        {(items satisfies IBanner[]).map(({ text, imageSrc }, index) => (
          <BannerCard key={index} text={text} imageSrc={imageSrc} />
        ))}
      </Grid>
    </section>
  )
}
