import Grid from '@/components/Grid'
import Section from '@/layouts/Section'
import NewsCard from '@/components/NewsCard'
import type { NewsRowProps } from './types'
import type { INewsItem } from '@/components/NewsCard/types'

export default (props: NewsRowProps) => {
  const { title, titleId, link, href, items } = props

  return (
    <Section title={title} titleId={titleId} link={link} href={href}>
      <Grid columns={2}>
        {(items satisfies INewsItem[]).map(({ id, ...rest }) => (
          <NewsCard className="" key={id} {...rest} />
        ))}
      </Grid>
    </Section>
  )
}
