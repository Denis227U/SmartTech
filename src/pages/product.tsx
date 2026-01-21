import ProductDetails from '@/sections/ProductDetails'
import ProductList from '@/sections/ProductList'

export const metadata = {
  title: 'Страница товара',
  url: '/product',
}

export default () => {
  return (
    <>
      <ProductDetails />
      <ProductList title="Рекомендуем" titleId="recommendations-section" />
    </>
  )
}
