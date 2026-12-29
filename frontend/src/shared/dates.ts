const short = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short' })
const withYear = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' })
const shortTime = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
const withYearTime = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
})

/** Год показываем только если он не текущий — иначе дата зря шумит. */
export function formatDate(value: string, time = false) {
  const date = new Date(value)
  const sameYear = date.getFullYear() === new Date().getFullYear()
  const fmt = time
    ? (sameYear ? shortTime : withYearTime)
    : (sameYear ? short : withYear)
  return fmt.format(date).replace(' г.', '')
}
