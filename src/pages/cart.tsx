import Cart from '@/sections/Cart'

export const metadata = {
  title: 'Корзина',
  url: '/cart',
}

export default () => {
  return (
    <>
      <Cart title="Оформление заказа" titleId="cart-title" />
    </>
  )
}
