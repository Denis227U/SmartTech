import MatchMedia from '@/constants/MatchMedia'
import BaseComponent from './BaseComponent'

const rootSelector = '[data-js-select]'
const originalControlSelector = '[data-js-select-original-control]'
const dropdownSelector = '[data-js-select-dropdown]'
const optionSelector = '[data-js-select-option]'

interface IState {
  isExpanded: boolean
  currentOptionIndex: number
  selectedOptionElement: HTMLElement
}

class Select extends BaseComponent<IState> {
  rootElement: HTMLElement
  originalControlElement!: HTMLSelectElement
  buttonElement!: HTMLElement
  dropdownElement!: HTMLElement
  optionElements!: NodeListOf<HTMLElement>

  selectors = {
    root: rootSelector,
    originalControl: originalControlSelector,
    button: '[data-js-select-button]',
    dropdown: dropdownSelector,
    option: optionSelector,
  }

  stateClasses = {
    isExpanded: 'is-expanded',
    isSelected: 'is-selected',
    isCurrent: 'is-current',
    isOnTheLeftSide: 'is-on-the-left-side',
    isOnTheRightSide: 'is-on-the-right-side',
  }

  stateAttributes = {
    ariaExpanded: 'aria-expanded',
    ariaSelected: 'aria-selected',
    ariaActiveDescendant: 'aria-activedescendant',
  }

  initialState = {
    isExpanded: false,
    currentOptionIndex: null,
    selectedOptionElement: null,
  }

  constructor(rootElement: HTMLElement) {
    const originalControlElement = rootElement.querySelector<HTMLSelectElement>(
      originalControlSelector
    )!
    const dropdownElement =
      rootElement.querySelector<HTMLElement>(dropdownSelector)!
    const optionElements =
      dropdownElement!.querySelectorAll<HTMLElement>(optionSelector)

    super({
      isExpanded: false,
      // ...this.initialState,
      currentOptionIndex: originalControlElement!.selectedIndex,
      selectedOptionElement:
        optionElements[originalControlElement!.selectedIndex],
    })

    this.rootElement = rootElement
    this.originalControlElement = originalControlElement!
    this.buttonElement = this.rootElement.querySelector(this.selectors.button)!
    this.dropdownElement = dropdownElement!
    this.optionElements = optionElements!

    if (
      !this.originalControlElement ||
      !this.buttonElement ||
      !this.dropdownElement ||
      !this.optionElements
    ) {
      throw new Error(
        'Селект работает некорректно, т.к. не был найден один из элементов'
      )
    }

    this.fixDropdownPosition()
    this.updateTabIndexes()
    this.bindEvents()
  }

  updateUI(): void {
    const { isExpanded, currentOptionIndex, selectedOptionElement } = this.state

    const newSelectedOptionValue = selectedOptionElement?.textContent.trim()

    const updateOriginalControl = (): void => {
      this.originalControlElement.value = newSelectedOptionValue
      this.originalControlElement.selectedIndex = currentOptionIndex
    }

    const updateButton = (): void => {
      this.buttonElement.textContent = newSelectedOptionValue
      this.buttonElement.classList.toggle(
        this.stateClasses.isExpanded,
        isExpanded
      )
      this.buttonElement.setAttribute(
        this.stateAttributes.ariaExpanded,
        String(isExpanded)
      )
      this.buttonElement.setAttribute(
        this.stateAttributes.ariaActiveDescendant,
        this.optionElements[currentOptionIndex].id
      )
    }

    const updateDropdown = (): void => {
      this.dropdownElement.classList.toggle(
        this.stateClasses.isExpanded,
        isExpanded
      )
    }

    const updateOptions = (): void => {
      this.optionElements.forEach((optionElement, index) => {
        const isCurrent = currentOptionIndex === index
        const isSelected = selectedOptionElement === optionElement

        optionElement.classList.toggle(this.stateClasses.isCurrent, isCurrent)
        optionElement.classList.toggle(this.stateClasses.isSelected, isSelected)
        optionElement.setAttribute(
          this.stateAttributes.ariaSelected,
          String(isSelected)
        )
      })
    }

    updateOriginalControl()
    updateButton()
    updateDropdown()
    updateOptions()
  }

  toggleExpandedState(): void {
    this.state.isExpanded = !this.state.isExpanded
  }

  expand(): void {
    this.state.isExpanded = true
  }

  collapse(): void {
    this.state.isExpanded = false
  }

  fixDropdownPosition(): void {
    const viewportWidth = document.documentElement.clientWidth
    const halfViewportX = viewportWidth / 2
    const { width, x } = this.buttonElement.getBoundingClientRect()
    const buttonCenterX = x + width / 2
    const isButtonOnTheLeftViewportSide = buttonCenterX < halfViewportX

    this.dropdownElement.classList.toggle(
      this.stateClasses.isOnTheLeftSide,
      isButtonOnTheLeftViewportSide
    )

    this.dropdownElement.classList.toggle(
      this.stateClasses.isOnTheRightSide,
      !isButtonOnTheLeftViewportSide
    )
  }

  updateTabIndexes(isMobileDevice = MatchMedia.mobile.matches): void {
    this.originalControlElement.tabIndex = isMobileDevice ? 0 : -1
    this.buttonElement.tabIndex = isMobileDevice ? -1 : 0
  }

  get isNeedToExpand(): boolean {
    const isButtonFocused = document.activeElement === this.buttonElement

    return !this.state.isExpanded && isButtonFocused
  }

  selectCurrentOption(): void {
    this.state.selectedOptionElement =
      this.optionElements[this.state.currentOptionIndex]
  }

  onButtonClick = (): void => {
    this.toggleExpandedState()
  }

  onClick = (event: MouseEvent): void => {
    const target = event.target as HTMLElement

    const isButtonClick = target === this.buttonElement
    const isOutsideDropdownClick =
      target.closest(this.selectors.dropdown) !== this.dropdownElement

    if (!isButtonClick && isOutsideDropdownClick) {
      this.collapse()
      return
    }

    const isOptionClick = target.matches(this.selectors.option)

    if (isOptionClick) {
      const index = [...this.optionElements].indexOf(target)

      this.state.selectedOptionElement = target
      this.state.currentOptionIndex = index

      this.collapse()
    }
  }

  onArrowUpKeyDown = (): void => {
    if (this.isNeedToExpand) {
      this.expand()
      return
    }

    if (this.state.currentOptionIndex > 0) {
      this.state.currentOptionIndex--
    }
  }

  onArrowDownKeyDown = (): void => {
    if (this.isNeedToExpand) {
      this.expand()
      return
    }

    if (this.state.currentOptionIndex < this.optionElements.length - 1) {
      this.state.currentOptionIndex++
    }
  }

  onSpaceKeyDown = (): void => {
    if (this.isNeedToExpand) {
      this.expand()
      return
    }

    this.selectCurrentOption()
    this.collapse()
  }

  onEnterKeyDown = (): void => {
    if (this.isNeedToExpand) {
      this.expand()
      return
    }

    this.selectCurrentOption()
    this.collapse()
  }

  onKeyDown = (event: KeyboardEvent): void => {
    const { code } = event

    const action = {
      ArrowUp: this.onArrowUpKeyDown,
      ArrowDown: this.onArrowDownKeyDown,
      Space: this.onSpaceKeyDown,
      Enter: this.onEnterKeyDown,
    }[code]

    if (action) {
      event.preventDefault()
      action()
    }
  }

  onMobileMatchMediaChange = (event: MediaQueryListEvent): void => {
    this.updateTabIndexes(event.matches)
  }

  onOriginalControlChange = (): void => {
    this.state.selectedOptionElement =
      this.optionElements[this.originalControlElement.selectedIndex]
  }

  bindEvents(): void {
    MatchMedia.mobile.addEventListener('change', this.onMobileMatchMediaChange)
    this.buttonElement.addEventListener('click', this.onButtonClick)
    document.addEventListener('click', this.onClick)
    this.rootElement.addEventListener('keydown', this.onKeyDown)
    this.originalControlElement.addEventListener(
      'change',
      this.onOriginalControlChange
    )
  }
}

class SelectCollection {
  constructor() {
    this.init()
  }

  init(): void {
    document.querySelectorAll<HTMLElement>(rootSelector).forEach((element) => {
      new Select(element)
    })
  }
}

export default SelectCollection
