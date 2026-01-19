import getAttrNameFromSelector from '@/utils/getAttrNameFromSelector'
import noUiSlider from 'nouislider'
import type { Options, API, target } from 'nouislider'

const rootSelector = '[data-js-range-slider]'

class RangeSlider {
  rootElement: target
  wrapperElement: HTMLElement | null
  outputFromElement: HTMLInputElement | null
  outputToElement: HTMLInputElement | null
  config: Options | null = null
  rangeSlider: API | null

  selectors = {
    root: rootSelector,
    wrapper: '[data-js-range-slider-wrapper]',
    outputFrom: '[data-js-range-slider-from]',
    outputTo: '[data-js-range-slider-to]',
  }

  constructor(rootElement: target) {
    this.rootElement = rootElement
    this.wrapperElement = this.rootElement.closest(this.selectors.wrapper)
    this.outputFromElement =
      this.wrapperElement?.querySelector(this.selectors.outputFrom) ?? null
    this.outputToElement =
      this.wrapperElement?.querySelector(this.selectors.outputTo) ?? null

    const rootAttrs = this.rootElement.getAttribute(
      getAttrNameFromSelector(rootSelector)
    )

    if (rootAttrs) {
      this.config = JSON.parse(rootAttrs)
    }

    this.rangeSlider = null
    this.init()
    this.bindEvents()
  }

  init(): void {
    if (this.config) {
      this.rangeSlider = noUiSlider.create(this.rootElement, {
        ...this.config,
      })
    }
  }

  onUpdateRangeSlider = (values: (string | number)[], handle: number) => {
    let value = values[handle]

    if (typeof value === 'string') {
      value = parseInt(value).toString()
    }

    if (typeof value === 'number') {
      value = String(value)
    }

    if (handle) {
      this.outputToElement && (this.outputToElement.value = value)
    } else {
      this.outputFromElement && (this.outputFromElement.value = value)
    }
  }

  onChangeOutputFrom = (event: Event) => {
    const target = event.target as HTMLInputElement
    this.rangeSlider?.set([target.value, null])
  }

  onChangeOutputTo = (event: Event) => {
    const target = event.target as HTMLInputElement
    this.rangeSlider?.set([null, target.value])
  }

  bindEvents(): void {
    document.querySelector('.filters')?.addEventListener('submit', (event) => {
      event.preventDefault()
    })
    this.rangeSlider?.on('update', this.onUpdateRangeSlider)

    if (this.outputFromElement && this.outputToElement) {
      this.rangeSlider?.on('update', this.onUpdateRangeSlider)
      this.outputFromElement.addEventListener('change', this.onChangeOutputFrom)
      this.outputToElement.addEventListener('change', this.onChangeOutputTo)
    }
  }
}

class RangeSliderCollection {
  constructor() {
    this.init()
  }

  init(): void {
    document.querySelectorAll<target>(rootSelector).forEach((element) => {
      new RangeSlider(element)
    })
  }
}

export default RangeSliderCollection
