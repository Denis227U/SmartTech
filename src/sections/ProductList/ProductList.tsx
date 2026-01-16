import Grid from '@/components/Grid'
import Section from '@/layouts/Section'
import ProductCard from '@/components/ProductCard'
import type { IProduct } from '@/components/ProductCard/types'
import type { ProductListProps } from './types'

import products from '@/assets/data/products.json'

export default (props: ProductListProps) => {
  const { title, titleId, link, href } = props

  return (
    <Section title={title} titleId={titleId} link={link} href={href}>
      <Grid columns={4} gap={0}>
        {(products satisfies IProduct[])
          .slice(0, 4)
          .map(({ id, category, ...rest }) => (
            <ProductCard key={id} {...rest} categoryLabel={category.label} />
          ))}
      </Grid>
    </Section>
  )
}
