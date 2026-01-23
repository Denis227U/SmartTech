import BaseComponent from './BaseComponent'

const rootSelector = '[data-js-counter]'

const RANGE = { min: 1, max: 99 }

interface IState {
  counter: number
}

class Counter extends BaseComponent<IState> {
  rootElement: HTMLElement
  inputElement: HTMLInputElement | null = null
  minusButtonElement: HTMLButtonElement | null = null
  plusButtonElement: HTMLButtonElement | null = null

  selectors = {
    root: rootSelector,
    input: '[data-js-counter-input]',
    minusButton: '[data-js-counter-button-minus]',
    plusButton: '[data-js-counter-button-plus]',
  }

  constructor(rootElement: HTMLElement) {
    super({
      counter: RANGE.min,
    })

    this.rootElement = rootElement
    this.inputElement = this.rootElement.querySelector(this.selectors.input)
    this.minusButtonElement = this.rootElement.querySelector(
      this.selectors.minusButton
    )
    this.plusButtonElement = this.rootElement.querySelector(
      this.selectors.plusButton
    )

    this.bindEvents()
  }

  setInputValue(value: number) {
    if (this.inputElement) {
      this.inputElement.value = String(value)
    }
  }

  updateUI() {
    const { counter } = this.state

    this.setInputValue(counter)

    if (this.minusButtonElement) {
      if (counter === RANGE.min) {
        this.minusButtonElement.disabled = true
      } else {
        this.minusButtonElement.disabled = false
      }
    }

    if (this.plusButtonElement) {
      if (counter === RANGE.max) {
        this.plusButtonElement.disabled = true
      } else {
        this.plusButtonElement.disabled = false
      }
    }
  }

  onDecrement = () => {
    if (this.state.counter > RANGE.min) {
      this.state.counter--
    }
  }

  onIncrement = () => {
    if (this.state.counter < RANGE.max) {
      this.state.counter++
    }
  }

  onInputChange = (event: Event) => {
    const target = event.target as HTMLInputElement

    if (target.value.length > 1 && target.value[0] === '0') {
      this.state.counter = parseInt(target.value.slice(1))
      return
    }

    if (parseInt(target.value) > RANGE.max) {
      this.state.counter = RANGE.max
      return
    }

    this.state.counter = parseInt(target.value)
  }

  bindEvents() {
    this.minusButtonElement?.addEventListener('click', this.onDecrement)
    this.plusButtonElement?.addEventListener('click', this.onIncrement)
    this.inputElement?.addEventListener('input', this.onInputChange)
  }
}

class CounterCollection {
  constructor() {
    this.init()
  }

  init() {
    document.querySelectorAll<HTMLElement>(rootSelector).forEach((element) => {
      new Counter(element)
    })
  }
}

export default CounterCollection
