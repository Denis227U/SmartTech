const formatPrice = (amount: number, lang = 'ru'): string => {
  const locale = {
    ru: 'ru-RU',
    en: 'en-EN',
  }[lang]

  return new Intl.NumberFormat(locale).format(amount)
}

export default formatPrice
