const rootSelector = '[data-js-tabs]'

interface IState {
  activeTabIndex: number
}

class Tabs {
  rootElement: HTMLElement
  buttonElements: NodeListOf<HTMLButtonElement>
  contentElements: NodeListOf<HTMLElement>
  state: IState
  limitTabsIndex: number

  selectors = {
    root: rootSelector,
    button: '[data-js-tabs-button]',
    content: '[data-js-tabs-content]',
  }

  stateClasses = {
    isActive: 'is-active',
  }

  stateAttributes = {
    ariaSelected: 'aria-selected',
    tabIndex: 'tabindex',
  }

  constructor(rootElement: HTMLElement) {
    this.rootElement = rootElement
    this.buttonElements = this.rootElement.querySelectorAll<HTMLButtonElement>(
      this.selectors.button
    )
    this.contentElements = this.rootElement.querySelectorAll<HTMLElement>(
      this.selectors.content
    )
    this.state = this.getProxyState<IState>({
      activeTabIndex: [...this.buttonElements].findIndex((buttonElement) =>
        buttonElement.classList.contains(this.stateClasses.isActive)
      ),
    })
    this.limitTabsIndex = this.buttonElements.length - 1
    this.bindEvents()
  }

  getProxyState<
    T extends object,
    K extends keyof T & string = keyof T & string,
  >(initialState: T): T {
    return new Proxy(initialState, {
      get: (target: T, prop: K): T[K] => {
        return target[prop as K]
      },
      set: (target: T, prop: K, newValue: T[K]) => {
        const oldValue = target[prop]

        target[prop] = newValue

        if (newValue !== oldValue) {
          this.updateUI()
        }

        return true
      },
    })
  }

  updateUI(): void {
    const { activeTabIndex } = this.state

    this.buttonElements.forEach((buttonElement, index) => {
      const isActive = index === activeTabIndex

      buttonElement.classList.toggle(this.stateClasses.isActive, isActive)
      buttonElement.setAttribute(
        this.stateAttributes.ariaSelected,
        isActive.toString()
      )
      buttonElement.setAttribute(
        this.stateAttributes.tabIndex,
        isActive ? '0' : '-1'
      )
    })

    this.contentElements.forEach((contentElement, index) => {
      const isActive = index === activeTabIndex

      contentElement.classList.toggle(this.stateClasses.isActive, isActive)
      contentElement.setAttribute(
        this.stateAttributes.tabIndex,
        isActive ? '0' : '-1'
      )
    })
  }

  activateTab(newTabIndex: number): void {
    this.state.activeTabIndex = newTabIndex
    this.buttonElements[newTabIndex].focus()
  }

  previousTab = (): void => {
    const newTabIndex =
      this.state.activeTabIndex === 0
        ? this.limitTabsIndex
        : this.state.activeTabIndex - 1

    this.activateTab(newTabIndex)
  }

  nextTab = (): void => {
    const newTabIndex =
      this.state.activeTabIndex === this.limitTabsIndex
        ? 0
        : this.state.activeTabIndex + 1

    this.activateTab(newTabIndex)
  }

  firstTab = (): void => {
    this.activateTab(0)
  }

  lastTab = (): void => {
    this.activateTab(this.limitTabsIndex)
  }

  onButtonClick(buttonIndex: number): void {
    this.state.activeTabIndex = buttonIndex
  }

  onKeyDown = (event: KeyboardEvent): void => {
    const { code, metaKey } = event

    const action = {
      ArrowLeft: this.previousTab,
      ArrowRight: this.nextTab,
      Home: this.firstTab,
      End: this.lastTab,
    }[code]

    const isMacHomeKey = metaKey && code === 'ArrowLeft'
    if (isMacHomeKey) {
      this.firstTab()
      return
    }

    const isMacEndKey = metaKey && code === 'ArrowRight'
    if (isMacEndKey) {
      this.lastTab()
      return
    }

    action?.()
  }

  bindEvents(): void {
    this.buttonElements.forEach((buttonElement, index) => {
      buttonElement.addEventListener('click', () => this.onButtonClick(index))
    })
    this.rootElement.addEventListener('keydown', this.onKeyDown)
  }
}

class TabsCollection {
  constructor() {
    this.init()
  }

  init(): void {
    document.querySelectorAll<HTMLElement>(rootSelector).forEach((element) => {
      new Tabs(element)
    })
  }
}

export default TabsCollection
