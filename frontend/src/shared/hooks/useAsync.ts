import { useEffect, useState } from 'react'

/** Загружает одно значение. load обязан быть стабильным — оборачивай в useCallback. */
export function useAsync<T>(load: (signal: AbortSignal) => Promise<T>, token = 0) {
  const [data, setData] = useState<T>()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    load(signal).then(result => {
      if (!signal.aborted) setData(result)
    }).catch(() => {
      if (!signal.aborted) setFailed(true)
    })
    return () => controller.abort()
  }, [load, token])

  return { data, failed }
}
