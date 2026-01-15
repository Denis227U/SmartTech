import getAttrNameFromSelector from '@/utils/getAttrNameFromSelector'

const rootSelector = '[data-js-dropdown]'

class Dropdown {
  rootElement: HTMLElement
  menuElement: HTMLElement | null = null
  triggerElement: HTMLElement | null = null

  selectors = {
    root: rootSelector,
    menu: '[data-js-dropdown-menu]',
    trigger: '[data-js-dropdown-trigger]',
    closeOnClickOutside: '[data-js-dropdown-close-on-click-outside]',
  }

  stateClasses = {
    isActive: 'is-active',
  }

  stateAttributes = {
    ariaExpanded: 'aria-expanded',
  }

  constructor(rootElement: HTMLElement) {
    this.rootElement = rootElement

    const menuElement = this.rootElement.querySelector<HTMLElement>(
      this.selectors.menu
    )
    const triggerElement = this.rootElement.querySelector<HTMLElement>(
      this.selectors.trigger
    )

    if (menuElement) {
      this.menuElement = menuElement
    } else {
      throw new Error('Не найден список для dropdown')
    }
    if (triggerElement) {
      this.triggerElement = triggerElement
    } else {
      throw new Error('Не найдена кнопка-триггер для dropdown')
    }
    this.bindEvents()
  }

  get isCloseOnClickOutside(): boolean {
    return this.rootElement.hasAttribute(
      getAttrNameFromSelector(this.selectors.closeOnClickOutside)
    )
  }

  onCloseDropdown(): void {
    this.triggerElement?.classList.remove(this.stateClasses.isActive)
    this.triggerElement?.setAttribute(
      this.stateAttributes.ariaExpanded,
      'false'
    )

    this.menuElement?.classList.remove(this.stateClasses.isActive)
  }

  onTriggerClick = (): void => {
    const isExpanded =
      this.triggerElement?.getAttribute(this.stateAttributes.ariaExpanded) ===
      'true'

    this.triggerElement?.classList.toggle(this.stateClasses.isActive)
    this.triggerElement?.setAttribute(
      this.stateAttributes.ariaExpanded,
      String(!isExpanded)
    )

    this.menuElement?.classList.toggle(this.stateClasses.isActive)
  }

  onKeydown = (event: KeyboardEvent): void => {
    const { code } = event

    if (code === 'Escape') {
      this.onCloseDropdown()
      this.triggerElement?.focus()
      event.preventDefault()
    }
  }

  onClickOutside = (event: MouseEvent): void => {
    const target = event.target as Node
    if (!this.rootElement.contains(target)) {
      this.onCloseDropdown()
    }
  }

  bindEvents(): void {
    this.triggerElement?.addEventListener('click', this.onTriggerClick)
    this.menuElement?.addEventListener('keydown', this.onKeydown)

    if (this.isCloseOnClickOutside) {
      document.addEventListener('click', this.onClickOutside)
    }
  }
}

class DropdownCollection {
  constructor() {
    this.init()
  }

  init(): void {
    document.querySelectorAll<HTMLElement>(rootSelector).forEach((element) => {
      new Dropdown(element)
    })
  }
}

export default DropdownCollection
