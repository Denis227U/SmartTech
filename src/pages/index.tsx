import type { Metadata } from 'minista'
import Hero from '@/sections/Hero'
import ProductList from '@/sections/ProductList'

export const metadata: Metadata = {
  title: 'Home',
}

export default () => {
  return (
    <>
      <Hero />
      <ProductList
        title="Хиты продаж"
        titleId="bestsellers-section"
        link="Все товары"
        href="/"
      />
      <ProductList
        title="Новинки"
        titleId="new-goods-section"
        link="Все товары"
        href="/"
      />
    </>
  )
}
