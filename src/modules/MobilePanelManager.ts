import MatchMedia from '@/constants/MatchMedia'
import getAttrNameFromSelector from '@/utils/getAttrNameFromSelector'
import BaseComponent from './BaseComponent'
import { throttle } from '@/utils/trottle'

type PanelTriggersKey = 'catalog' | 'search' | 'more'

interface IState {
  currentPanelId: string | null
}

class MobilePanel extends BaseComponent<IState> {
  rootElement: HTMLElement | null
  triggerElements: NodeListOf<HTMLButtonElement> | null = null
  closeBtnElement: HTMLButtonElement | null = null
  modalElement: HTMLDialogElement | null = null
  modalBackdropElement: HTMLElement | null = null
  contentElements: NodeListOf<HTMLElement> | null = null
  titleElement: HTMLElement | null = null
  navbarElement: HTMLElement | null = null
  userMenuElement: HTMLElement | null = null

  lastFocusedTrigger: HTMLElement | null = null

  lastScrollTop: number | null = null

  closeController: AbortController | null = null

  selectors = {
    root: '[data-js-mobile-panel]',
    navbar: '[data-js-mobile-panel-navbar]',
    trigger: '[data-js-mobile-panel-trigger]',
    closeBtn: '[data-js-mobile-panel-close]',
    modal: '[data-js-mobile-panel-modal]',
    modalBackdrop: '[data-js-mobile-panel-modal-backdrop]',
    content: '[data-js-mobile-panel-content]',
    title: '[data-js-mobile-panel-title]',
    userMenu: '[data-js-mobile-panel-user-menu]',
    headerActions: '[data-js-mobile-panel-header-actions]',
    focusable:
      'button, [href]:not(use), input, select, textarea, [tabindex]:not([tabindex="-1"])',
  }

  stateClasses = {
    isLock: 'is-lock',
    isActive: 'is-active',
    isHidden: 'is-hidden',
  }

  panelIds: Record<PanelTriggersKey, string> = {
    catalog: 'mobile-panel-catalog',
    search: 'mobile-panel-search',
    more: 'mobile-panel-more',
  }

  constructor() {
    super({
      currentPanelId: null,
    })

    this.rootElement = document.querySelector(this.selectors.root)

    if (!this.rootElement) {
      return
    }

    this.triggerElements = this.rootElement.querySelectorAll(
      this.selectors.trigger
    )
    this.closeBtnElement = this.rootElement.querySelector(
      this.selectors.closeBtn
    )
    this.modalElement = this.rootElement.querySelector(this.selectors.modal)
    this.modalBackdropElement = this.rootElement.querySelector(
      this.selectors.modalBackdrop
    )
    this.contentElements = this.rootElement.querySelectorAll(
      this.selectors.content
    )
    this.titleElement = this.rootElement.querySelector(this.selectors.title)
    this.navbarElement = this.rootElement.querySelector(this.selectors.navbar)
    this.userMenuElement = document.querySelector(this.selectors.userMenu)

    this.onRelocateUserMenu(MatchMedia.mobile)
    this.init()
  }

  openModal = (): void => {
    this.closeController?.abort()
    this.modalElement?.show()

    setTimeout(() => {
      this.modalElement?.classList.add(this.stateClasses.isActive)
      this.modalBackdropElement?.classList.add(this.stateClasses.isActive)
      document.documentElement.classList.add(this.stateClasses.isLock)

      this.closeBtnElement?.focus()
    }, 10)
  }

  closeModal = (): void => {
    this.modalElement?.classList.remove(this.stateClasses.isActive)
    this.modalBackdropElement?.classList.remove(this.stateClasses.isActive)
    document.documentElement.classList.remove(this.stateClasses.isLock)

    this.closeController = new AbortController()

    this.modalElement?.addEventListener(
      'transitionend',
      (event) => {
        if (event.target === this.modalElement && this.modalElement) {
          this.modalElement.close()
          this.lastFocusedTrigger?.focus()
          this.lastFocusedTrigger = null
        }
      },
      {
        once: true,
        signal: this.closeController.signal,
      }
    )
  }

  toggleContent(currentId: string | null): void {
    this.contentElements?.forEach((element) => {
      const isToggle =
        element.getAttribute(
          getAttrNameFromSelector(this.selectors.content)
        ) === currentId

      element.classList.toggle(this.stateClasses.isActive, isToggle)
    })
  }

  toggleActiveTrigger(currentId: string | null): void {
    this.triggerElements?.forEach((element) => {
      const isToggle =
        element.getAttribute(
          getAttrNameFromSelector(this.selectors.trigger)
        ) === currentId

      element.classList.toggle(this.stateClasses.isActive, isToggle)
    })
  }

  toggleVisibilityNavbar(isNeedToCollapse: boolean): void {
    this.navbarElement?.classList.toggle(
      this.stateClasses.isHidden,
      isNeedToCollapse
    )
  }

  updateUI(): void {
    const { currentPanelId } = this.state

    if (!currentPanelId) {
      this.closeModal()
    } else {
      this.openModal()
    }
    this.toggleContent(currentPanelId)
    this.toggleActiveTrigger(currentPanelId)
  }

  setTitle(title: string): void {
    if (!this.titleElement) return

    this.titleElement.textContent = title
  }

  onClickModalClose = (): void => {
    this.state.currentPanelId = null
  }

  onFocusChange = (event: KeyboardEvent, isForward: boolean = true) => {
    if (!this.contentElements || !this.closeBtnElement) return

    const { currentPanelId } = this.state
    const activeContent = [...this.contentElements].find(
      (element) =>
        element.getAttribute(
          getAttrNameFromSelector(this.selectors.content)
        ) === currentPanelId
    )

    if (!activeContent) return

    const focusableElements = Array.from(
      activeContent.querySelectorAll<HTMLElement>(this.selectors.focusable)
    )
    const firstElement = this.closeBtnElement
    // const lastElement = focusableElements[focusableElements.length - 1]
    const lastElement =
      focusableElements.length > 0
        ? focusableElements[focusableElements.length - 1]
        : firstElement

    const activeElement = document.activeElement

    if (!isForward) {
      // Shift + Tab
      if (activeElement === firstElement) {
        lastElement.focus()
        event.preventDefault()
      } else if (
        focusableElements.length > 0 &&
        activeElement === focusableElements[0]
      ) {
        firstElement.focus()
        event.preventDefault()
      }
    } else {
      // Tab
      if (activeElement === lastElement) {
        firstElement.focus()
        event.preventDefault()
      }
    }
  }

  setPanel(trigger: HTMLButtonElement): void {
    this.lastFocusedTrigger = trigger

    const triggerId = trigger.getAttribute(
      getAttrNameFromSelector(this.selectors.trigger)
    )
    const triggerTitle = trigger.textContent

    if (this.state.currentPanelId === triggerId) {
      this.state.currentPanelId = null
    } else {
      this.state.currentPanelId = triggerId
    }

    this.setTitle(triggerTitle)
  }

  onClickTrigger = (event: MouseEvent): void => {
    const target = event.currentTarget as HTMLButtonElement

    this.setPanel(target)
  }

  moveFocusBetweenTriggers(direction: number): void {
    if (!this.triggerElements) return

    const triggers = Array.from(this.triggerElements)
    const currentIndex = triggers.findIndex(
      (el) => el === this.lastFocusedTrigger
    )

    if (currentIndex !== -1) {
      const nextIndex =
        (currentIndex + direction + triggers.length) % triggers.length

      this.setPanel(triggers[nextIndex])
    }
  }

  onArrowLeftKeyDown = (): void => {
    this.moveFocusBetweenTriggers(-1)
  }

  onArrowRightKeyDown = (): void => {
    this.moveFocusBetweenTriggers(1)
  }

  onTabKeyDown = (event: KeyboardEvent): void => {
    const { shiftKey } = event
    this.onFocusChange(event, !shiftKey)
  }

  onEscapeKeyDown = (): void => {
    this.state.currentPanelId = null
  }

  onKeyDown = (event: KeyboardEvent): void => {
    const { code } = event

    const action: Record<string, () => void> = {
      ArrowLeft: this.onArrowLeftKeyDown,
      ArrowRight: this.onArrowRightKeyDown,
      Escape: this.onEscapeKeyDown,
      Tab: () => this.onTabKeyDown(event),
    }

    const handler = action[code]

    if (handler) {
      if (code !== 'Tab') {
        event.preventDefault()
      }
      handler()
    }
  }

  get currentScroll(): number {
    return window.scrollY || document.documentElement.scrollTop
  }

  get isNeedToCollapse(): boolean {
    const isSrollToTop = this.currentScroll > (this.lastScrollTop ?? 0)

    return isSrollToTop && this.currentScroll > 700
  }

  scrollPage = (): void => {
    this.toggleVisibilityNavbar(this.isNeedToCollapse)
    this.lastScrollTop = Math.max(0, this.currentScroll)
  }

  onScrollPageWithTrottle = throttle(() => {
    this.scrollPage()
  }, 100)

  onRelocateUserMenu = (event: MediaQueryList | MediaQueryListEvent): void => {
    if (!this.contentElements || !this.userMenuElement) return

    const moreContainerElement = [...this.contentElements].find(
      (element) =>
        element.getAttribute(
          getAttrNameFromSelector(this.selectors.content)
        ) === this.panelIds.more
    )
    const headerContainerElement = document.querySelector(
      this.selectors.headerActions
    )

    if (!moreContainerElement || !headerContainerElement) return

    if (event.matches) {
      moreContainerElement.prepend(this.userMenuElement)
    } else {
      headerContainerElement.lastElementChild?.before(this.userMenuElement)
    }
  }

  init(): void {
    this.bindEvents()
  }

  destroy(): void {
    this.state.currentPanelId = null
    this.lastScrollTop = null

    this.triggerElements?.forEach((element) => {
      element.removeEventListener('click', this.onClickTrigger)
    })
    this.closeBtnElement?.removeEventListener('click', this.onClickModalClose)
    this.modalBackdropElement?.removeEventListener(
      'click',
      this.onClickModalClose
    )
    this.modalElement?.removeEventListener('keydown', this.onKeyDown)
    window.removeEventListener('scroll', this.onScrollPageWithTrottle)
    MatchMedia.mobile.removeEventListener('change', this.onRelocateUserMenu)
  }

  bindEvents(): void {
    this.triggerElements?.forEach((element) => {
      element.addEventListener('click', this.onClickTrigger)
    })
    this.closeBtnElement?.addEventListener('click', this.onClickModalClose)
    this.modalBackdropElement?.addEventListener('click', this.onClickModalClose)
    this.modalElement?.addEventListener('keydown', this.onKeyDown)
    window.addEventListener('scroll', this.onScrollPageWithTrottle, {
      passive: true,
    })
    MatchMedia.mobile.addEventListener('change', this.onRelocateUserMenu)
  }
}

class MobilePanelManager {
  instance: InstanceType<typeof MobilePanel> | null = null

  constructor() {
    this.onDeviceChange(MatchMedia.tablet)
    this.bindEvents()
  }

  onDeviceChange = (event: MediaQueryList | MediaQueryListEvent): void => {
    if (event.matches) {
      if (!this.instance) {
        this.instance = new MobilePanel()
      }
    } else {
      if (this.instance) {
        this.instance.destroy()
        this.instance = null
      }
    }
  }

  bindEvents(): void {
    MatchMedia.tablet.addEventListener('change', this.onDeviceChange)
  }
}

export default MobilePanelManager
