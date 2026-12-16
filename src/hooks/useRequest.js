import { useEffect, useState } from 'react'

export function useRequest(load, id, products) {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState({ isLoading: true })
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    const request = id === undefined ? load(signal) : load(id, signal, products)
    request.then(data => {
      if (!signal.aborted) setState({ data, isLoading: false })
    }).catch(error => {
      if (signal.aborted || error.name === 'AbortError') return
      setState({ isLoading: false, error: 'Не удалось загрузить товары. Проверьте соединение и повторите попытку.' })
    })
    return () => controller.abort()
  }, [load, id, products, attempt])
  function retry() {
    setState({ isLoading: true })
    setAttempt(value => value + 1)
  }
  return { ...state, retry }
}
