import Catalog from '@/sections/Catalog'

export const metadata = {
  title: 'Каталог',
  url: '/catalog',
}

export default () => {
  return (
    <>
      <Catalog title="Каталог" titleId="catalog-title" />
    </>
  )
}
