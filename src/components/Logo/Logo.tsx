import './Logo.scss'
import clsx from 'clsx'
import type { LogoProps } from './types'

export default (props: LogoProps) => {
  const { className, loading = 'lazy' } = props

  const title = 'Home'

  return (
    <a
      className={clsx('logo', className)}
      href="/"
      title={title}
      aria-label={title}
    >
      <img
        className="logo__image"
        src="/images/logo.svg"
        alt=""
        width={184}
        height={60}
        loading={loading}
      />
    </a>
  )
}
