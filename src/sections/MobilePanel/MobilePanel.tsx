import clsx from 'clsx'
import Button from '@/components/Button'
import Icon from '@/components/Icon'
import Field from '@/components/Field'
import './MobilePanel.scss'
import type {
  MobilePanelContentNavProps,
  MobilePanelItemProps,
  MobilePanelMenuProps,
  MobilePanelProps,
  TPanelButton,
} from './types'

import categories from '@/assets/data/menu-categories.json'
import mainMenu from '@/assets/data/menu-main.json'

const MobileCategoriesNav = (props: MobilePanelContentNavProps) => {
  const { url } = props

  return (
    <MobileMenu ariaLabel="Меню категорий товаров">
      {categories.map(({ name, href, imageSrc }) => (
        <MobileMenu.Item key={name}>
          <Button href={href} className={clsx(url === href && 'is-active')}>
            <img src={imageSrc} alt="" width={32} height={32} loading="lazy" />

            <span>{name}</span>
          </Button>
        </MobileMenu.Item>
      ))}
    </MobileMenu>
  )
}

const MobileMoreNav = (props: MobilePanelContentNavProps) => {
  const { url } = props

  return (
    <MobileMenu
      className="mobile-panel__mobile-menu--more"
      ariaLabel="Меню с информацией для клиентов"
    >
      {mainMenu.map(({ label, href }) => (
        <MobileMenu.Item key={label}>
          <a
            href={href}
            className={clsx(
              'mobile-panel__mobile-menu-link',
              url === href && 'is-active'
            )}
          >
            {label}
          </a>
        </MobileMenu.Item>
      ))}
    </MobileMenu>
  )
}

const MobileSearch = () => {
  return (
    <form action="/" className="mobile-panel__modal-search-form">
      <Field
        id="mobileSearchQuery"
        label="Введите запрос"
        placeholder="Гироскутер Smart Balance"
        isVisibleLabel={false}
        extraAttrs={{
          'data-js-modal-search-input': '',
        }}
      />

      <Button
        type="submit"
        title="Поиск товара"
        aria-label="Поиск товара"
        data-js-modal-search-button=""
      >
        <Icon name="search" />
      </Button>
    </form>
  )
}

const Item = (props: MobilePanelItemProps) => {
  const { children } = props

  return <li className="mobile-panel__mobile-menu-item">{children}</li>
}

const MobileMenu = (props: MobilePanelMenuProps) => {
  const { className, children, ariaLabel } = props

  return (
    <nav
      className={clsx('mobile-panel__mobile-menu', className)}
      aria-label={ariaLabel}
    >
      <ul className="mobile-panel__mobile-menu-list">{children}</ul>
    </nav>
  )
}

MobileMenu.Item = Item

const PANEL_BUTTONS: TPanelButton[] = [
  {
    title: 'Главная',
    iconName: 'home',
    href: '/',
  },
  {
    title: 'Каталог',
    iconName: 'catalog',
    triggerId: 'mobile-panel-catalog',
  },
  {
    title: 'Корзина',
    iconName: 'cart',
    href: '/cart',
  },
  {
    title: 'Поиск',
    iconName: 'search',
    triggerId: 'mobile-panel-search',
  },
  {
    title: 'Ещё',
    iconName: 'more',
    triggerId: 'mobile-panel-more',
  },
]

const PANEL_CONTENTS = [
  {
    id: 'mobile-panel-catalog',
    Component: MobileCategoriesNav,
  },
  {
    id: 'mobile-panel-search',
    Component: MobileSearch,
  },
  {
    id: 'mobile-panel-more',
    Component: MobileMoreNav,
  },
]

export default (props: MobilePanelProps) => {
  const { url } = props

  return (
    <div className="mobile-panel" data-js-mobile-panel="">
      <nav className="mobile-panel__nav" data-js-mobile-panel-navbar="">
        <ul className="mobile-panel__list">
          {PANEL_BUTTONS.map(({ title, iconName, href, triggerId }) => {
            const hasFill = iconName !== 'search'
            const isTrigger = !!triggerId
            const buttonProps = isTrigger
              ? {
                  'data-js-mobile-panel-trigger': triggerId,
                  'aria-haspopup': 'dialog' as const,
                  'aria-controls': 'mobile-panel-modal',
                }
              : { href }

            return (
              <li className="mobile-panel__item" key={title}>
                <Button className="mobile-panel__button" {...buttonProps}>
                  <Icon name={iconName} hasFill={hasFill} />
                  <span>{title}</span>
                </Button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div
        className="mobile-panel__modal-backdrop"
        data-js-mobile-panel-modal-backdrop=""
      />

      <dialog
        id="mobile-panel-modal"
        className="mobile-panel__modal"
        aria-labelledby="mobile-panel-modal-title"
        data-js-mobile-panel-modal=""
      >
        <header className="mobile-panel__modal-header">
          <h2
            id="mobile-panel-modal-title"
            className="mobile-panel__modal-title h2"
            data-js-mobile-panel-title=""
          >
            Меню
          </h2>

          <Button
            className="mobile-panel__modal-close"
            type="button"
            title="Закрыть панель"
            aria-label="Закрыть панель"
            data-js-mobile-panel-close=""
          >
            &times;
          </Button>
        </header>

        <div className="mobile-panel__modal-body">
          {PANEL_CONTENTS.map(({ id, Component }) => {
            return (
              <div
                className="mobile-panel__modal-content"
                key={id}
                data-js-mobile-panel-content={id}
              >
                <Component url={url} />
              </div>
            )
          })}
        </div>
      </dialog>
    </div>
  )
}
