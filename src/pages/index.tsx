import type { Metadata } from 'minista'
import Hero from '@/sections/Hero'
import ProductList from '@/sections/ProductList'
import BannersRow from '@/sections/BannersRow'
import NewsRow from '@/sections/NewsRow'

import banners from '@/assets/data/banners.json'
import news from '@/assets/data/news.json'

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
      <BannersRow
        title="Наши предложения"
        titleId="banners-row-1"
        items={banners.slice(0, 2)}
      />
      <ProductList
        title="Сигвеи"
        titleId="sigvei-goods-section"
        link="Все товары"
        href="/"
      />
      <ProductList
        title="Моноколеса"
        titleId="monokolesa-goods-section"
        link="Все товары"
        href="/"
      />
      <BannersRow
        title="Наши предложения"
        titleId="banners-row-2"
        items={banners.slice(2, 4)}
      />
      <ProductList
        title="Электровелосипеды"
        titleId="elektrovelosipedy-goods-section"
        link="Все товары"
        href="/"
      />
      <NewsRow
        title="Новости"
        titleId="news-row"
        link="Читать все"
        href="/"
        items={news.slice(0, 2)}
      />
    </>
  )
}
