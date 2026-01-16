export function formatDate(dateString: string): string {
  const months: Record<string, string> = {
    января: '01',
    февраля: '02',
    марта: '03',
    апреля: '04',
    мая: '05',
    июня: '06',
    июля: '07',
    августа: '08',
    сентября: '09',
    октября: '10',
    ноября: '11',
    декабря: '12',
  }

  const parts = dateString.split(' ')
  const day = parts[0].padStart(2, '0') // Добавляем 0, если число < 10
  const month = months[parts[1].toLowerCase()]
  const year = parts[2]

  return `${year}-${month}-${day}`
}
