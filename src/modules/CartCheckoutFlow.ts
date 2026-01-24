import getAttrNameFromSelector from '@/utils/getAttrNameFromSelector'
import BaseComponent from './BaseComponent'

enum CheckoutSteps {
  Step1 = 'step-1',
  Step2 = 'step-2',
  Step3 = 'step-3',
  Step4 = 'step-4',
}

enum ReceivingMethod {
  Delivery = 'delivery',
  Pickup = 'pickup',
}

interface IState {
  currentStep: CheckoutSteps
  receivingMethod: ReceivingMethod
}

class CartCheckoutFlow extends BaseComponent<IState> {
  rootElement: HTMLElement | null
  sectionElements: NodeListOf<HTMLElement> | null = null
  nextButtonElements: NodeListOf<HTMLButtonElement> | null = null
  prevButtonElements: NodeListOf<HTMLButtonElement> | null = null
  receivingRadioButtonElements: NodeListOf<HTMLElement> | null = null
  receivingContentElements: NodeListOf<HTMLElement> | null = null
  pickupRadioButtonElements: NodeListOf<HTMLElement> | null = null
  pickupContainerElement: HTMLElement | null = null

  private lastStep: CheckoutSteps | null = null

  selectors = {
    root: '[data-js-cart]',
    section: '[data-js-cart-section]',
    sectionHeader: '[data-js-cart-section-header]',
    sectionBody: '[data-js-cart-section-body]',
    nextButton: '[data-js-cart-next-button]',
    prevButton: '[data-js-cart-prev-button]',
    sectionVisited: '[data-js-cart-section-visited]',
    focusableElements:
      'a[href], button, input, textarea, [data-js-select-button], [tabindex]:not([tabindex="-1"])',
    orderItem: '[data-js-cart-order-item]',
    receivingRadioButton: '[data-js-cart-receiving-radio]',
    receivingContent: '[data-js-cart-receiving-content]',
    pickupRadioButton: '[data-js-cart-pickup-radio]',
    pickupContainer: '[data-js-cart-pickup-container]',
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
      receivingMethod: ReceivingMethod.Delivery,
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
    this.receivingRadioButtonElements = this.rootElement.querySelectorAll(
      this.selectors.receivingRadioButton
    )
    this.receivingContentElements = this.rootElement.querySelectorAll(
      this.selectors.receivingContent
    )
    this.pickupRadioButtonElements = this.rootElement.querySelectorAll(
      this.selectors.pickupRadioButton
    )
    this.pickupContainerElement = this.rootElement.querySelector(
      this.selectors.pickupContainer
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

  updateReceivingUI(currentMethod: ReceivingMethod) {
    this.receivingContentElements?.forEach((content) => {
      const isVisible =
        content.getAttribute(
          getAttrNameFromSelector(this.selectors.receivingContent)
        ) === currentMethod

      content.classList.toggle(this.stateClasses.isActive, isVisible)
      content.setAttribute('aria-hidden', isVisible ? 'false' : 'true')
    })
  }

  focusFirstElementInParent(parentElement: HTMLElement): void {
    const focusableElements = parentElement.querySelectorAll<HTMLElement>(
      this.selectors.focusableElements
    )
    const firstFocusableEl = focusableElements[0]

    if (firstFocusableEl) {
      firstFocusableEl.focus()
    }
  }

  minimizeItems(element: HTMLElement, isCollapse: boolean) {
    element.classList.toggle(this.stateClasses.isCollapse, isCollapse)
  }

  updateUI(): void {
    const { currentStep, receivingMethod } = this.state
    const isStepChanged = this.lastStep !== currentStep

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

      if (body && isCurrent && isStepChanged) {
        this.focusFirstElementInParent(body)
      }

      if (isCurrent) {
        element.setAttribute(
          getAttrNameFromSelector(this.selectors.sectionVisited),
          'true'
        )
      }
    })

    this.updateReceivingUI(receivingMethod)

    this.lastStep = currentStep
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

  onToggleReceivingButtons = (event: Event) => {
    const { value: selectedValue } = event.target as HTMLInputElement

    this.state.receivingMethod = selectedValue as ReceivingMethod
  }

  onTogglePickupButtons = (event: Event) => {
    const target = event.target as HTMLInputElement

    const container = this.pickupContainerElement
    const radioButton = event.currentTarget as HTMLInputElement
    const isChecked = target.checked
    const markerId = target.value

    container?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    })

    if (isChecked) {
      radioButton?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      })

      const customEvent = new CustomEvent<{
        markerId: string
      }>('setViewToMarker', {
        bubbles: true,
        detail: {
          markerId,
        },
      })

      document.dispatchEvent(customEvent)
    }
  }

  bindEvents(): void {
    this.nextButtonElements?.forEach((element) => {
      element.addEventListener('click', this.onNextStep)
    })
    this.prevButtonElements?.forEach((element) => {
      element.addEventListener('click', this.onPrevStep)
    })
    this.receivingRadioButtonElements?.forEach((element) => {
      element.addEventListener('change', this.onToggleReceivingButtons)
    })
    this.pickupRadioButtonElements?.forEach((element) => {
      element.addEventListener('change', this.onTogglePickupButtons)
    })
  }
}

export default CartCheckoutFlow
