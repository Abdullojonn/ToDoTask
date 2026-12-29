import { useCallback, useEffect, useState } from 'react'

/**
 * Загружает список и держит три состояния: грузится (undefined), ошибка, данные.
 * load обязан быть стабильным — оборачивай его в useCallback.
 * token: любое число; меняется — список загружается заново.
 */
export function useAsyncList<T>(load: (signal: AbortSignal) => Promise<T[]>, token = 0) {
  const [items, setItems] = useState<T[]>()
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    load(signal).then(result => {
      if (!signal.aborted) setItems(result)
    }).catch(() => {
      if (!signal.aborted) setFailed(true)
    })
    return () => controller.abort()
  }, [load, attempt, token])

  const reload = useCallback(() => {
    setFailed(false)
    setAttempt(n => n + 1)
  }, [])

  return { items, setItems, failed, reload }
}
