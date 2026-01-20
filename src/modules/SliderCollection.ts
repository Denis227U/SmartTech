import Swiper, {
  Pagination,
  Autoplay,
  Keyboard,
  A11y,
  Controller,
  Navigation,
  EffectFade,
} from 'swiper'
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

interface ControlSlider {
  main: InstanceType<typeof Slider>
  thumbs: InstanceType<typeof Slider>
}

class SliderCollection {
  controlledSliders: Record<string, ControlSlider>

  selectors = {
    controller: '[data-js-slider-controller]',
  }

  constructor() {
    this.controlledSliders = {}
    this.init()
  }

  init(): void {
    document.querySelectorAll<HTMLElement>(rootSelector).forEach((element) => {
      const additionalModules = this.getAdditionalModules(element)

      const sliderControllTuple = element
        .getAttribute(getAttrNameFromSelector(this.selectors.controller))
        ?.split('.')

      if (sliderControllTuple) {
        this.controlledSliders = {
          [sliderControllTuple[0]]: {
            ...this.controlledSliders[sliderControllTuple[0]],
            [sliderControllTuple[1]]: new Slider(element, additionalModules),
          },
        }
      } else {
        new Slider(element, additionalModules)
      }
    })

    this.linkControllers()
  }

  linkControllers(): void {
    Object.values(this.controlledSliders).forEach(({ main, thumbs }) => {
      const mainSlider = main.swiper
      const thumbsSlider = thumbs.swiper

      if (mainSlider && thumbsSlider) {
        mainSlider.controller.control = thumbsSlider
        thumbsSlider.controller.control = mainSlider
      }
    })
  }

  getAdditionalModules(rootElement: HTMLElement): SwiperModule[] {
    const modules = []
    const options = rootElement.getAttribute(
      getAttrNameFromSelector(rootSelector)
    )

    if (
      rootElement.hasAttribute(
        getAttrNameFromSelector(this.selectors.controller)
      )
    ) {
      modules.push(Controller)
    }

    if (options && JSON.parse(options).effect === 'fade') {
      modules.push(EffectFade)
    }

    if (options && JSON.parse(options).navigation) {
      modules.push(Navigation)
    }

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
