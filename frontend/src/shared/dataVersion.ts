import { createContext, useContext } from 'react'

/**
 * Счётчик «данные изменились». Кнопка в меню создаёт задачу вне страницы,
 * поэтому страницам нужен сигнал перезагрузиться. bump() увеличивает номер,
 * хуки списков получают его как токен и повторяют запрос.
 */
export const DataVersionContext = createContext<{ version: number, bump: () => void }>({
  version: 0,
  bump: () => {},
})

export function useDataVersion() {
  return useContext(DataVersionContext)
}
