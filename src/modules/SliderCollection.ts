import Swiper, { Pagination, Autoplay, Keyboard, A11y } from 'swiper'
import type { SwiperModule, SwiperOptions } from 'swiper/types'

import getAttrNameFromSelector from '@/utils/getAttrNameFromSelector'

const rootSelector = '[data-js-slider]'

class Slider {
  rootElement: HTMLElement
  additionalModules: SwiperModule[]
  config?: SwiperOptions
  swiper: Swiper | null

  selectors = {
    focusable: 'a, button, input, select, textarea, [tabindex]',
  }

  constructor(rootElement: HTMLElement, additionalModules: SwiperModule[]) {
    this.rootElement = rootElement
    this.additionalModules = additionalModules
    this.swiper = null

    const options = this.rootElement.getAttribute(
      getAttrNameFromSelector(rootSelector)
    )
    if (options) {
      this.config = JSON.parse(options)
    }

    this.init()
  }

  init(): void {
    const defaultModules = [A11y]

    this.swiper = new Swiper(this.rootElement, {
      modules: [...defaultModules, ...this.additionalModules],
      ...this.config,
    })

    this.swiper.on('afterInit', () => {
      if (this.swiper) {
        this.updateTabIndex(this.swiper)
      }
    })

    this.swiper.on('transitionEnd', () => {
      if (this.swiper) {
        this.updateTabIndex(this.swiper)
      }
    })
  }

  updateTabIndex = (swiperInstance: Swiper): void => {
    swiperInstance.slides.forEach((slide: HTMLElement) => {
      // Проверяем, является ли слайд видимым/активным
      // В зависимости от настроек (slidesPerView) это может быть swiper-slide-active или swiper-slide-visible
      const isVisible =
        slide.classList.contains('swiper-slide-active') ||
        slide.classList.contains('swiper-slide-visible')
      const tabValue = isVisible ? '0' : '-1'
      const focusableElements = slide.querySelectorAll(this.selectors.focusable)

      focusableElements.forEach((el) => {
        el.setAttribute('tabindex', tabValue)
      })
    })
  }
}

class SliderCollection {
  selectors = {
    thumbs: '[data-js-slider-thumbs]',
    controller: '[data-js-slider-controller]',
    target: '[data-js-slider-target]',
  }

  constructor() {
    this.init()
  }

  init(): void {
    document.querySelectorAll<HTMLElement>(rootSelector).forEach((element) => {
      const additionalModules = this.getAdditionalModules(element)

      new Slider(element, additionalModules)
    })
  }

  getAdditionalModules(element: HTMLElement): SwiperModule[] {
    const modules = []
    const options = element.getAttribute(getAttrNameFromSelector(rootSelector))

    if (options && JSON.parse(options).keyboard) {
      modules.push(Keyboard)
    }

    if (options && JSON.parse(options).pagination) {
      modules.push(Pagination)
    }

    if (options && JSON.parse(options).autoplay) {
      modules.push(Autoplay)
    }

    return modules
  }
}

export default SliderCollection
