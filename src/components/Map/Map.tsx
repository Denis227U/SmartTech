import clsx from 'clsx'
import './Map.scss'
import type { MapProps } from './types'

export default (props: MapProps) => {
  const { className, points, view, ariaLabel } = props

  const layer = {
    src: 'https://{s}.tile.jawg.io/jawg-dark/{z}/{x}/{y}{r}.png?access-token={accessToken}',
    accessToken:
      '4EjMdO55OmnFozURz988fCBllZnijoFbIHGSGW8xnWVpkwJ6xSW9KP6P6gMZj1E7',
    attribution:
      '<span><a href="http://jawg.io" title="Tiles Courtesy of Jawg Maps" target="_blank">&copy; <b>Jawg</b>Maps</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors</span>',
  }

  return (
    <div
      className={clsx('l-map', className)}
      style={{ height: '320px' }}
      data-js-map={JSON.stringify({
        view,
        layer,
        points,
      })}
      role="application"
      aria-label={ariaLabel}
    ></div>
  )
}
