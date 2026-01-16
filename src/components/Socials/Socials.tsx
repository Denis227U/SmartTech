import Button from '../Button'
import Icon from '../Icon'
import './Socials.scss'
import clsx from 'clsx'
import type { ISocialsItem, SocialsProps } from './types'

import socials from '@/assets/data/socials.json'

export default (props: SocialsProps) => {
  const { className } = props

  return (
    <nav
      className={clsx('soc1als', className)}
      aria-label="Ссылки на социальные сети"
    >
      <ul className="soc1als__list">
        {(socials satisfies ISocialsItem[]).map(({ iconName, href, title }) => (
          <li className="soc1als__item" key={iconName}>
            <Button
              className="soc1als__link"
              href={href}
              target="_blank"
              rel="noreferrer"
              title={title}
              aria-label={`Перейти в ${title}`}
            >
              <Icon name={iconName} hasFill />
            </Button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
