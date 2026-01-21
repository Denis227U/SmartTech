import getAttrNameFromSelector from '@/utils/getAttrNameFromSelector'

const rootSelector = '[data-js-modal]'

const defaultSelectors = {
  root: rootSelector,
  trigger: '[data-js-modal-btn-open]',
  closeBtn: '[data-js-modal-btn-close]',
}

type ModalSelectors = typeof defaultSelectors

interface AuthModalSelectors extends ModalSelectors {
  signinTrigger: string
  toggleButton: string
  revealButton: string
  revealInput: string
}

interface SearchModalSelectors extends ModalSelectors {
  searchInput: string
  searchButton: string
}

class Modal {
  rootElement: HTMLElement
  triggerElement: HTMLElement
  closeBtnElement: HTMLElement | null = null

  protected selectors: ModalSelectors = defaultSelectors

  stateClasses = {
    isLock: 'is-lock',
    isActive: 'is-active',
  }

  modalIds = {
    signin: 'modal-signin',
    signup: 'modal-signup',
    search: 'modal-search',
  }

  constructor(rootElement: HTMLElement, trigger: HTMLElement) {
    this.rootElement = rootElement
    this.triggerElement = trigger

    this.bindEvents()
  }

  onModalOpen = (modalElement: HTMLElement): void => {
    if (modalElement instanceof HTMLDialogElement) {
      modalElement.showModal()
    }

    setTimeout(() => {
      modalElement.classList.add(this.stateClasses.isActive)
      document.documentElement.classList.add(this.stateClasses.isLock)
    }, 10)
  }

  onModalClose(): void {
    this.rootElement.classList.remove(this.stateClasses.isActive)
    document.documentElement.classList.remove(this.stateClasses.isLock)

    this.rootElement.addEventListener(
      'transitionend',
      () => {
        if (
          this.rootElement instanceof HTMLDialogElement &&
          this.rootElement.open
        ) {
          this.rootElement.close()
        }
      },
      {
        once: true,
      }
    )
  }

  onOverlayClick = (event: MouseEvent) => {
    if (event.target === this.rootElement) {
      this.onModalClose()
    }
  }

  setFocusOnElement = (element: HTMLElement): void => {
    element?.focus()
  }

  onRestoreTriggerFocus = () => {
    // Гарантируем, что классы сняты, если закрыли по ESC
    this.rootElement.classList.remove(this.stateClasses.isActive)
    document.documentElement.classList.remove(this.stateClasses.isLock)

    this.setFocusOnElement(this.triggerElement)
  }

  bindEvents(): void {
    this.closeBtnElement = this.rootElement.querySelector<HTMLElement>(
      this.selectors.closeBtn
    )

    if (this.triggerElement) {
      this.triggerElement.addEventListener('click', () =>
        this.onModalOpen(this.rootElement)
      )
    }
    this.closeBtnElement?.addEventListener('click', () => this.onModalClose())

    this.rootElement.addEventListener('click', this.onOverlayClick)

    this.rootElement.addEventListener('close', this.onRestoreTriggerFocus)

    this.rootElement.addEventListener('cancel', (event) => {
      event.preventDefault()
      this.onModalClose()
    })
  }
}

class AuthModal extends Modal {
  toggleButtonElement: HTMLElement | null = null
  toggledElementId: string | null = null
  toggledElement: HTMLElement | null = null
  signinTriggerElement: HTMLElement | null = null
  revealButtonElement: HTMLElement | null = null
  revealInputElement: HTMLElement | null = null

  protected override selectors: AuthModalSelectors = {
    ...defaultSelectors,
    signinTrigger: '[data-js-modal-btn-open="modal-signin"]',
    toggleButton: '[data-js-modal-btn-toggle-to]',
    revealButton: '[data-js-field-button-reveal]',
    revealInput: '[data-js-field-input-reveal]',
  }

  constructor(rootElement: HTMLElement, trigger: HTMLElement) {
    super(rootElement, trigger)

    this.toggleButtonElement = this.rootElement.querySelector<HTMLElement>(
      this.selectors.toggleButton
    )

    if (this.toggleButtonElement) {
      const attrName = getAttrNameFromSelector(this.selectors.toggleButton)
      this.toggledElementId = this.toggleButtonElement?.getAttribute(attrName)
    }

    if (this.toggledElementId) {
      this.toggledElement = document.getElementById(this.toggledElementId)
    }

    this.signinTriggerElement = document.querySelector<HTMLElement>(
      this.selectors.signinTrigger
    )

    this.revealButtonElement = this.rootElement.querySelector(
      this.selectors.revealButton
    )
    this.revealInputElement = this.rootElement.querySelector(
      this.selectors.revealInput
    )

    this.bindAuthEvents()
  }

  toggleToModal = (): void => {
    this.onModalClose()
    if (this.toggledElement) {
      this.onModalOpen(this.toggledElement)
    }
  }

  setFocusOnSigninTrigger = (): void => {
    if (this.signinTriggerElement) {
      this.setFocusOnElement(this.signinTriggerElement)
    }
  }

  getIconTemplate(isActive: 'on' | 'off'): string {
    const iconMap = {
      on: 'eye',
      off: 'eye-off',
    }

    return `
      <span class="icon">
        <svg fill="none" stroke="currentColor" aria-hidden="true">
          <use href="/node_modules/.minista/icons/serve/icons.svg#${iconMap[isActive]}"></use>
        </svg>
      </span>
    `
  }

  toggleFieldVisibility = (): void => {
    const input = this.revealInputElement as HTMLInputElement
    const isPassword = input?.type === 'password'
    input.type = isPassword ? 'text' : 'password'

    const iconTemplate = this.getIconTemplate(isPassword ? 'on' : 'off')

    if (this.revealButtonElement) {
      this.revealButtonElement.innerHTML = iconTemplate
    }
  }

  bindAuthEvents(): void {
    if (this.toggleButtonElement) {
      this.toggleButtonElement.addEventListener('click', this.toggleToModal)
    }
    if (this.rootElement.id === this.modalIds.signup) {
      this.rootElement.addEventListener('close', this.setFocusOnSigninTrigger)
    }
    this.revealButtonElement?.addEventListener(
      'click',
      this.toggleFieldVisibility
    )
  }
}

class SearchModal extends Modal {
  searchInputElement: HTMLElement | null = null
  searchButtonElement: HTMLElement | null = null
  searchRootObserver: MutationObserver | null = null

  protected override selectors: SearchModalSelectors = {
    ...defaultSelectors,
    searchInput: '[data-js-modal-search-input]',
    searchButton: '[data-js-modal-search-button]',
  }

  stateAttributes = {
    open: 'open',
    inert: 'inert',
  }

  constructor(rootElement: HTMLElement, trigger: HTMLElement) {
    super(rootElement, trigger)

    this.searchInputElement = this.rootElement.querySelector(
      this.selectors.searchInput
    )
    this.searchButtonElement = this.rootElement.querySelector(
      this.selectors.searchButton
    )

    this.searchRootObserver = new MutationObserver(() => {
      const { open, inert } = this.stateAttributes
      const isOpen = this.rootElement.hasAttribute(open)

      this.rootElement.toggleAttribute(inert, !isOpen)
    })

    if (this.rootElement instanceof HTMLDialogElement) {
      this.rootElement.toggleAttribute(
        this.stateAttributes.inert,
        !this.rootElement.hasAttribute(this.stateAttributes.open)
      )
    }

    this.bindSearchEvents()
  }

  onChangeSearchInput = (event: Event) => {
    const target = event.target as HTMLInputElement

    const isVisibleButton = target.value.length > 0

    this.searchButtonElement?.classList.toggle(
      this.stateClasses.isActive,
      isVisibleButton
    )
  }

  override onModalClose = (): void => {
    super.onModalClose()

    if (this.searchInputElement instanceof HTMLInputElement) {
      this.searchInputElement.value = ''
    }
    this.searchButtonElement?.classList.remove(this.stateClasses.isActive)
  }

  bindSearchEvents(): void {
    this.triggerElement.addEventListener('click', () => {
      if (this.searchInputElement) {
        this.setFocusOnElement(this.searchInputElement)
      }
    })

    this.searchInputElement?.addEventListener('input', this.onChangeSearchInput)

    this.searchRootObserver?.observe(this.rootElement, {
      attributes: true,
      attributeFilter: ['open'],
    })
  }
}

class ModalCollection {
  triggers: Record<string, HTMLElement>

  selectors = {
    trigger: '[data-js-modal-btn-open]',
  }

  modalIds = {
    signin: 'modal-signin',
    signup: 'modal-signup',
    search: 'modal-search',
  }

  constructor() {
    this.triggers = {}
    this.init()
  }

  init(): void {
    document
      .querySelectorAll<HTMLElement>(this.selectors.trigger)
      .forEach((element) => {
        const triggerId = element.getAttribute(
          getAttrNameFromSelector(this.selectors.trigger)
        )

        if (triggerId) {
          this.triggers[triggerId] = element
        }
      })

    document.querySelectorAll<HTMLElement>(rootSelector).forEach((element) => {
      const trigger = this.triggers[element.id]

      if (
        element.id === this.modalIds.signin ||
        element.id === this.modalIds.signup
      ) {
        new AuthModal(element, trigger)
      } else if (element.id === this.modalIds.search) {
        new SearchModal(element, trigger)
      } else {
        new Modal(element, trigger)
      }
    })
  }
}

export default ModalCollection
