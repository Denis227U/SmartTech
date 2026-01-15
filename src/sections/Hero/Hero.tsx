import { Image } from 'minista'
import './Hero.scss'
import type { IHeroSlide } from './types'

import heroSlides from '@/assets/data/slides-hero.json'
import clsx from 'clsx'

export default () => {
  return (
    <section className="hero" aria-labelledby="hero-section">
      <div className="hero__inner container">
        <h1 id="hero-section" className="visually-hidden">
          Главная страница нашего магазина SmartТехника
        </h1>
        <div
          className="hero__slider swiper"
          data-js-slider={JSON.stringify({
            speed: 500,
            slidesPerView: 1,
            loop: true,
            autoplay: {
              delay: 15000,
              disableOnInteraction: false,
            },
            spaceBetween: 10,

            pagination: {
              clickable: false,
              el: '.hero__slider-pagination',
              bulletClass: 'hero__slider-pagination-item',
              bulletActiveClass: 'is-active',
              bulletElement: 'li',
              renderBullet: function (index: number, className: string) {
                return `<li data-index="${index}" class="${className}">></li>`
              },
            },

            a11y: {
              enabled: true,
              paginationBulletMessage: 'Перейти к слайду {{index}}',
            },

            keyboard: {
              enabled: true,
              onlyInViewport: true,
            },
          })}
          tabIndex={0}
        >
          <ul className="hero__slider-list swiper-wrapper">
            {(heroSlides satisfies IHeroSlide[]).map(
              ({ imageSrc, href }, index) => (
                <li className="hero__slider-item swiper-slide" key={imageSrc}>
                  <a
                    href={href}
                    className={clsx(
                      'hero__slider-link',
                      `hero__slider-link--${index}`
                    )}
                  >
                    <Image
                      className="hero__slider-image"
                      src={imageSrc}
                      loading="eager"
                    />
                  </a>
                </li>
              )
            )}
          </ul>

          <ul className="hero__slider-pagination"></ul>
        </div>
      </div>
    </section>
  )
}
