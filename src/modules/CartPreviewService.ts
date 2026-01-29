export class CartPreviewService {
  // экранирования строк
  private static escape(str: string): string {
    const div = document.createElement('div')
    div.textContent = str
    return div.innerHTML
  }

  static getDeliveryReceivingTemplate(form: HTMLFormElement): string {
    const citySelect = form['cartReceivingCity']
    const cityLabel = citySelect.options[citySelect.selectedIndex].textContent
    const address = this.escape(form['cartReceivingAddress'].value)
    const apartment = this.escape(form['cartReceivingApartment'].value)
    const dateSelect = form['cartReceivingDate']
    const dateLabel = dateSelect.options[dateSelect.selectedIndex].textContent
    const timeLabel = form['cartReceivingTime'].value
    const comment = this.escape(form['cartReceivingComment'].value)

    return `
        <h3 class="cart__section-preview-title">Доставка в:</h3>
        <span class="cart__section-preview-item">г. <span>${cityLabel}</span>, улица: <span>${address}</span>, кв. <span>${apartment}</span></span>
        <span class="cart__section-preview-item">Дата: <span>${dateLabel}</span>, время: <span>${timeLabel}</span></span>
        <span class="cart__section-preview-item">Комментарий к заказу: <span>${comment}</span></span>
      `
  }

  static getPickupReceivingTemplate(form: HTMLFormElement): string {
    const pickupCheckedId = [...form['cart-shops']].find(
      (radio: HTMLInputElement) => radio.checked
    ).id

    const pickupCheckedLabelElement =
      form.querySelector<HTMLLabelElement>(`label[for="${pickupCheckedId}"]`) ??
      null

    return `
        <h3 class="cart__section-preview-title">Самовывоз из:</h3>
        ${pickupCheckedLabelElement?.outerHTML}
      `
  }

  static getPaymentTemplate(form: HTMLFormElement): string {
    const paymentSelect = form['cartPayment']
    const paymentLabel =
      paymentSelect.options[paymentSelect.selectedIndex].textContent

    return `
      <span class="cart__section-preview-item"><span>${paymentLabel}</span></span>
    `
  }

  static getRecipientTemplate(form: HTMLFormElement): string {
    const firstName = this.escape(form['cartRecipientFirstname'].value)
    const secondName = this.escape(form['cartRecipientSecondname'].value)
    const phone = this.escape(form['cartRecipientPhone'].value)
    const email = this.escape(form['cartRecipientEmail'].value)

    return `
      <span class="cart__section-preview-item">Получатель: <span>${secondName} ${firstName}</span></span>
      <span class="cart__section-preview-item">Адрес электронной почты: <span>${email}</span></span>
      <span class="cart__section-preview-item">Контактный телефон: <span>${phone}</span></span>
    `
  }
}

export default CartPreviewService
