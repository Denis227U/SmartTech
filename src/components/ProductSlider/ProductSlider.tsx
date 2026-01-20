import { Image } from 'minista'
import Icon from '../Icon'
import './ProductSlider.scss'
import type { TProductSlide } from './types'

import productSlides from '@/assets/data/product-slides.json'

export default () => {
  return (
    <div className="product-details__slider">
      <div
        className="product-details__slider-main swiper"
        data-js-slider={JSON.stringify({
          slidesPerView: 1,
          loop: true,
          loopedSlides: 3,
          resizeObserver: true,
          speed: 400,
          effect: 'fade',
          fadeEffect: {
            crossFade: true,
          },
        })}
        data-js-slider-thumbs=""
        data-js-slider-controller="product.main"
        // data-js-slider-target="product.main"
      >
        <ul className="product-details__slider-main-list swiper-wrapper">
          {(productSlides satisfies TProductSlide[]).map((imageSrc, index) => (
            <li
              className="product-details__slider-main-item swiper-slide"
              key={index}
            >
              <Image src={imageSrc} />
            </li>
          ))}
        </ul>
      </div>

      <div className="product-details__slider-inner">
        <button
          type="button"
          className="product-details__slider-arrow product-details__slider-arrow--prev"
        >
          <Icon name="arrow-right" hasFill />
        </button>

        <div
          className="product-details__slider-thumb swiper"
          data-js-slider={JSON.stringify({
            slidesPerView: 3,
            centeredSlides: true,
            spaceBetween: 8,
            loop: true,
            loopedSlides: 3,
            speed: 400,

            navigation: {
              enabled: true,
              nextEl: '.product-details__slider-arrow--next',
              prevEl: '.product-details__slider-arrow--prev',
            },

            a11y: {
              enabled: true,
              prevSlideMessage: 'К предыдущему слайду',
              nextSlideMessage: 'К следующему слайду',
            },

            keyboard: {
              enabled: true,
              onlyInViewport: true,
            },
          })}
          data-js-slider-thumbs=""
          data-js-slider-controller="product.thumbs"
          // data-js-slider-target="product.thumbs"
        >
          <ul className="product-details__slider-thumb-list swiper-wrapper">
            {(productSlides satisfies TProductSlide[]).map(
              (imageSrc, index) => (
                <li
                  className="product-details__slider-thumb-item swiper-slide"
                  key={index}
                >
                  <Image src={imageSrc} />
                </li>
              )
            )}
          </ul>
        </div>

        <button
          type="button"
          className="product-details__slider-arrow product-details__slider-arrow--next"
        >
          <Icon name="arrow-right" hasFill />
        </button>
      </div>
    </div>
  )
}
