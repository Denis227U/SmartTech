import clsx from 'clsx'
import './Header.scss'
import type {
  HeaderProps,
  ICategoryMenuItem,
  IMainMenuItem,
  IProfileMenuItem,
  IUserMenuItem,
} from './types'
import Logo from '@/components/Logo'
import Contacts from '@/components/Contacts'
import Button from '@/components/Button'
import Icon from '@/components/Icon'

import mainMenu from '@/assets/data/menu-main.json'
import userMenu from '@/assets/data/menu-user.json'
import categoryMenu from '@/assets/data/menu-categories.json'
import profileMenu from '@/assets/data/menu-profile.json'

export default (props: HeaderProps) => {
  const { url } = props

  const isAuth = false
  const isHome = url === '/'

  return (
    <header className="header">
      <div className="header__top container">
        <Logo className="header__logo" loading="eager" />

        <Contacts className="header__contacts" />

        <div className="header__actions" data-js-mobile-panel-header-actions="">
          <Button
            className="header__search-button"
            aria-haspopup="dialog"
            data-js-modal-btn-open="modal-search"
          >
            <Icon name="search" />
            <span>Поиск</span>
          </Button>

          <nav
            className="header__user-menu"
            aria-label="Меню пользователя"
            data-js-mobile-panel-user-menu=""
          >
            <ul className="header__user-menu-list">
              {(userMenu satisfies IUserMenuItem[]).map(
                ({ title, iconName, href, count }) => {
                  const isCount = count > 0
                  const isLike = iconName === 'like'
                  const isEye = iconName === 'eye'
                  const isCart = iconName === 'cart'

                  return (
                    <li
                      className={clsx(
                        'header__user-menu-item',
                        isCart && 'header__user-menu-item--cart'
                      )}
                      key={title}
                    >
                      <Button
                        className={clsx(
                          'header__user-menu-link',
                          isCount && 'is-active'
                        )}
                        href={href}
                        title={title}
                        aria-label={title}
                      >
                        <Icon
                          className={clsx(isLike && 'icon--like')}
                          name={iconName}
                          fullFill={isLike && isCount ? true : false}
                          hasFill={isEye || isLike ? false : true}
                        />

                        {isCount && (
                          <span className="header__user-menu-link-count">
                            {count}
                          </span>
                        )}
                      </Button>
                    </li>
                  )
                }
              )}
            </ul>
          </nav>

          <div className="header__signin">
            {!isAuth ? (
              <Button
                className="header__signin-button button--main-dark"
                type="button"
                title="Войти в свой аккаунт"
                aria-label="Войти в свой аккаунт"
                aria-haspopup="dialog"
                data-js-modal-btn-open="modal-signin"
              >
                Войти
              </Button>
            ) : (
              <nav
                className="header__profile"
                data-js-dropdown=""
                data-js-dropdown-close-on-click-outside=""
              >
                <Button
                  className="header__profile-button"
                  aria-haspopup="true"
                  aria-expanded="false"
                  aria-controls="profile-menu-list"
                  title="Открыть меню профиля"
                  aria-label="Открыть меню профиля"
                  data-js-dropdown-trigger=""
                >
                  <Icon name="profile" hasFill />
                </Button>

                <ul
                  id="catalog-menu-list"
                  className="header__profile-menu"
                  aria-label="Меню профиля"
                  data-js-dropdown-menu=""
                >
                  {(profileMenu satisfies IProfileMenuItem[]).map(
                    ({ title, href }) => (
                      <li className="header__profile-item" key={title}>
                        <a href={href} className="header__profile-link">
                          {title}
                        </a>
                      </li>
                    )
                  )}

                  <li className="header__profile-item">
                    <button type="button" className="header__profile-signout">
                      Выйти
                    </button>
                  </li>
                </ul>
              </nav>
            )}
          </div>
        </div>
      </div>

      <div className="header__bottom">
        <div className="header__bottom-inner container">
          <nav className="header__catalog" data-js-dropdown="">
            <Button
              className={clsx('header__catalog-button', isHome && 'is-active')}
              aria-haspopup="true"
              aria-expanded={isHome ? 'true' : 'false'}
              aria-controls="catalog-menu-list"
              data-js-dropdown-trigger=""
            >
              <Icon name="catalog" hasFill />
              <span>Каталог товаров</span>
            </Button>

            <ul
              id="catalog-menu-list"
              className={clsx(
                'header__catalog-menu custom-scrollbar',
                isHome && 'is-active'
              )}
              aria-label="Список категорий товаров"
              data-js-dropdown-menu=""
            >
              {(categoryMenu satisfies ICategoryMenuItem[]).map(
                ({ name, href, imageSrc }) => (
                  <li className="header__catalog-menu-item" key={name}>
                    <Button href={href} className="header__catalog-menu-link">
                      <img
                        className="logo__image"
                        src={imageSrc}
                        alt=""
                        width={32}
                        height={32}
                        loading="lazy"
                      />

                      <span>{name}</span>
                    </Button>
                  </li>
                )
              )}
            </ul>
          </nav>

          <nav
            className="header__secondary-menu"
            aria-label="Меню с информацией для клиентов"
          >
            <ul className="header__secondary-menu-list">
              {(mainMenu satisfies IMainMenuItem[]).map(({ label, href }) => (
                <li className="header__secondary-menu-item" key={label}>
                  <a
                    href={href}
                    className={clsx(
                      'header__secondary-menu-link',
                      url === href && 'is-active'
                    )}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}
