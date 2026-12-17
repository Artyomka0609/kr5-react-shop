import { useState } from 'react'
import { Button } from '@mui/material'
import { recentProducts } from '../utils/recent'
import { write } from '../utils/storage'
import ProductList from './ProductList'

export default function RecentlyViewed({ products }) {
  const [recent, setRecent] = useState(() => recentProducts(products))
  const [error, setError] = useState(false)
  if (!recent.length) return null

  function clearHistory() {
    if (write('recent', null)) setRecent([])
    else setError(true)
  }

  return <section className="section recent">
    <div className="section-head">
      <h2>Недавно смотрели</h2>
      <Button onClick={clearHistory}>Очистить историю</Button>
    </div>
    {error && <p role="alert">Браузер заблокировал очистку истории просмотров.</p>}
    <ProductList products={recent} />
  </section>
}
