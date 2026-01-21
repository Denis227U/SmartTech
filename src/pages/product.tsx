import Breadcrumbs from '@/components/Breadcrumbs'
import ProductDetails from '@/sections/ProductDetails'
import ProductList from '@/sections/ProductList'

export const metadata = {
  title: 'Страница товара',
  url: '/product',
}

const BREADCRUMBS_ITEMS = [
  {
    label: 'Главная',
    href: '/',
  },
  {
    label: 'Гироскутеры',
    href: '/',
  },
  {
    label: 'Гироскутер Smart Balance Well 6.5 Хип-Хоп (АКВАЗАЩИТА)',
  },
]

export default () => {
  return (
    <>
      <Breadcrumbs items={BREADCRUMBS_ITEMS} />

      <ProductDetails />
      <ProductList title="Рекомендуем" titleId="recommendations-section" />
    </>
  )
}
