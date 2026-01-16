import Socials from '@/components/Socials'
import Logo from '@/components/Logo'
import Contacts from '@/components/Contacts'
import type { IFooterMenuItem, TFooterAddressItem } from './types'
import './Footer.scss'

import footerMenu from '@/assets/data/menu-footer.json'
import footerAddresses from '@/assets/data/addresses-footer.json'

export default () => {
  return (
    <footer className="footer">
      <div className="footer__top container">
        <div className="footer__colunm">
          <Logo />

          <Contacts className="footer__contacts" />

          <ul className="footer__address-list">
            {(footerAddresses satisfies TFooterAddressItem[]).map((address) => (
              <li className="footer__address-item" key={address}>
                {address}
              </li>
            ))}
          </ul>
        </div>

        {(footerMenu satisfies IFooterMenuItem[]).map(({ title, links }) => (
          <nav className="footer__nav" key={title} aria-label={title}>
            <h2 className="footer__title">{title}</h2>

            <ul className="footer__nav-list">
              {links.map(({ label, href }) => (
                <li className="footer__nav-item" key={label}>
                  <a href={href} className="footer__nav-link">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="footer__bottom container">
        <p className="footer__copyright">
          SmartТехника © <time dateTime="2024">2024</time> Все права защищены.
        </p>

        <Socials />
      </div>
    </footer>
  )
}
