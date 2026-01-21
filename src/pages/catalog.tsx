import Breadcrumbs from '@/components/Breadcrumbs'
import Catalog from '@/sections/Catalog'

export const metadata = {
  title: 'Каталог',
  url: '/catalog',
}

const BREADCRUMBS_ITEMS = [
  {
    label: 'Главная',
    href: '/',
  },
  {
    label: 'Каталог',
    href: '/',
  },
  {
    label: 'Сигвеи и мини-сигвеи',
  },
]

export default () => {
  return (
    <>
      <Breadcrumbs items={BREADCRUMBS_ITEMS} />

      <Catalog title="Каталог" titleId="catalog-title" />
    </>
  )
}
