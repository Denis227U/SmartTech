import getAttrNameFromSelector from '@/utils/getAttrNameFromSelector'
import BaseComponent from './BaseComponent'

enum CheckoutSteps {
  Step1 = 'step-1',
  Step2 = 'step-2',
  Step3 = 'step-3',
  Step4 = 'step-4',
}

interface IState {
  currentStep: CheckoutSteps
}

class CartCheckoutFlow extends BaseComponent<IState> {
  rootElement: HTMLElement | null
  sectionElements: NodeListOf<HTMLElement> | null = null
  nextButtonElements: NodeListOf<HTMLButtonElement> | null = null
  prevButtonElements: NodeListOf<HTMLButtonElement> | null = null

  selectors = {
    root: '[data-js-cart]',
    section: '[data-js-cart-section]',
    sectionHeader: '[data-js-cart-section-header]',
    sectionBody: '[data-js-cart-section-body]',
    nextButton: '[data-js-cart-next-button]',
    prevButton: '[data-js-cart-prev-button]',
    sectionVisited: '[data-js-cart-section-visited]',
    focusableElements:
      'a[href], button, input, textarea, .select__button, [tabindex]:not([tabindex="-1"])',
    orderItem: '[data-js-cart-order-item]',
  }

  stateClasses = {
    isActive: 'is-active',
    isCollapse: 'is-collapse',
  }

  stateAttributes = {
    ariaExpanded: 'aria-expanded',
    ariaHidden: 'aria-hidden',
  }

  stateSteps: Record<string, CheckoutSteps> = {
    step1: CheckoutSteps.Step1,
    step2: CheckoutSteps.Step2,
    step3: CheckoutSteps.Step3,
    step4: CheckoutSteps.Step4,
  }

  constructor() {
    super({
      currentStep: CheckoutSteps.Step1,
    })

    this.rootElement = document.querySelector(this.selectors.root)
    if (!this.rootElement) {
      return
    }
    this.sectionElements = this.rootElement.querySelectorAll(
      this.selectors.section
    )
    this.nextButtonElements = this.rootElement.querySelectorAll(
      this.selectors.nextButton
    )
    this.prevButtonElements = this.rootElement.querySelectorAll(
      this.selectors.prevButton
    )

    this.bindEvents()
  }

  updateNextButtonUI(
    sectionElement: HTMLElement,
    prevSectionElement: HTMLElement,
    isCurrent: boolean
  ): void {
    const nextButton = sectionElement.querySelector(this.selectors.nextButton)
    const prevStepNextButton = prevSectionElement?.querySelector(
      this.selectors.nextButton
    )

    nextButton?.classList.toggle(this.stateClasses.isActive, isCurrent)
    nextButton?.setAttribute(this.stateAttributes.ariaExpanded, 'false')

    if (isCurrent) {
      nextButton?.setAttribute(this.stateAttributes.ariaHidden, 'false')
      prevStepNextButton?.setAttribute(
        this.stateAttributes.ariaExpanded,
        'true'
      )
    } else {
      nextButton?.setAttribute(this.stateAttributes.ariaHidden, 'true')
    }
  }

  updatePrevButtonUI(sectionElement: HTMLElement, isCurrent: boolean): void {
    const prevButton = sectionElement.querySelector<HTMLButtonElement>(
      this.selectors.prevButton
    )
    const isVisited =
      sectionElement.getAttribute(
        getAttrNameFromSelector(this.selectors.sectionVisited)
      ) === 'true'

    prevButton?.classList.toggle(
      this.stateClasses.isActive,
      !isCurrent && isVisited
    )

    if (isCurrent) {
      prevButton?.setAttribute(this.stateAttributes.ariaHidden, 'true')
      prevButton?.setAttribute(this.stateAttributes.ariaExpanded, 'true')
    }

    if (!isCurrent && isVisited) {
      prevButton?.setAttribute(this.stateAttributes.ariaHidden, 'false')
      prevButton?.setAttribute(this.stateAttributes.ariaExpanded, 'false')
    }
  }

  focusFirstElementInParent(
    parentElement: HTMLElement,
    shouldFocus: boolean
  ): void {
    const focusableElements = parentElement.querySelectorAll<HTMLElement>(
      this.selectors.focusableElements
    )
    const firstFocusableEl = focusableElements[0]

    if (shouldFocus && firstFocusableEl) {
      firstFocusableEl.focus()
    }
  }

  minimizeItems(element: HTMLElement, isCollapse: boolean) {
    element.classList.toggle(this.stateClasses.isCollapse, isCollapse)
  }

  updateUI(): void {
    const { currentStep } = this.state

    this.sectionElements?.forEach((element, index, array) => {
      const body = element.querySelector<HTMLElement>(
        this.selectors.sectionBody
      )
      const header = element.querySelector<HTMLElement>(
        this.selectors.sectionHeader
      )
      const isCurrent =
        element.getAttribute(
          getAttrNameFromSelector(this.selectors.section)
        ) === currentStep

      if (index === 0) {
        const orderItems = element.querySelectorAll<HTMLElement>(
          this.selectors.orderItem
        )

        body?.classList.add(this.stateClasses.isActive)
        body?.classList.toggle(this.stateClasses.isCollapse, !isCurrent)

        if (orderItems.length !== 0) {
          orderItems.forEach((item) => {
            this.minimizeItems(item, !isCurrent)
          })
        }
      } else {
        body?.classList.toggle(this.stateClasses.isActive, isCurrent)
      }

      element.classList.toggle(this.stateClasses.isActive, isCurrent)
      header?.classList.toggle(this.stateClasses.isActive, isCurrent)

      this.updateNextButtonUI(element, array[index - 1], isCurrent)
      this.updatePrevButtonUI(element, isCurrent)

      if (body) {
        this.focusFirstElementInParent(body, isCurrent)
      }

      if (isCurrent) {
        element.setAttribute(
          getAttrNameFromSelector(this.selectors.sectionVisited),
          'true'
        )
      }
    })
  }

  getCurrentStep(target: HTMLButtonElement): string {
    const sectionParent = target.closest(this.selectors.section)
    const currentStep = sectionParent?.getAttribute(
      getAttrNameFromSelector(this.selectors.section)
    )

    if (!currentStep) {
      throw new Error('Невозможно получить значение текущего шага')
    }

    return currentStep
  }

  onNextStep = (event: MouseEvent): void => {
    const currentStep = this.getCurrentStep(
      event.currentTarget as HTMLButtonElement
    )

    const nextStep =
      `${currentStep.slice(0, -1)}${parseInt(currentStep.slice(-1)) + 1}` as CheckoutSteps

    this.state.currentStep = nextStep
  }

  onPrevStep = (event: MouseEvent): void => {
    const currentStep = this.getCurrentStep(
      event.currentTarget as HTMLButtonElement
    )

    const prevStep =
      `${currentStep.slice(0, -1)}${parseInt(currentStep.slice(-1))}` as CheckoutSteps

    this.state.currentStep = prevStep
  }

  bindEvents(): void {
    this.nextButtonElements?.forEach((element) => {
      element.addEventListener('click', this.onNextStep)
    })
    this.prevButtonElements?.forEach((element) => {
      element.addEventListener('click', this.onPrevStep)
    })
  }
}

export default CartCheckoutFlow
