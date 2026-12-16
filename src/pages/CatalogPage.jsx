import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Button } from '@mui/material'
import CatalogControls from '../components/CatalogControls'
import ProductList from '../components/ProductList'
import { selectProducts } from '../utils/productUtils'
import { useShop } from '../hooks/useShop'

const defaults = { query: '', category: '', sort: 'default', available: false }

export default function CatalogPage({ favorites = false }) {
  const { products, shop } = useShop()
  const [params, setParams] = useSearchParams()
  const categories = [...new Set(products.map(product => product.category))]
  const [filters, setFilters] = useState(defaults)
  useEffect(() => {
    setFilters({
    query: params.get('q') || '',
    category: products.some(item => item.category === params.get('category')) ? params.get('category') : '',
    sort: ['asc', 'desc', 'name'].includes(params.get('sort')) ? params.get('sort') : 'default',
    available: params.get('available') === '1',
    })
  }, [params, products])
  const items = favorites ? products.filter(item => shop.favorites.includes(item.id)) : products
  const visibleProducts = selectProducts(items, filters)

  function update(next) {
    setFilters(next)
    const search = new URLSearchParams()
    if (next.query) search.set('q', next.query)
    if (next.category) search.set('category', next.category)
    if (next.sort !== 'default') search.set('sort', next.sort)
    if (next.available) search.set('available', '1')
    setParams(search, { replace: true })
  }

  return <>
    <div className="row heading">
      <h1>{favorites ? 'Избранное' : 'Каталог'}</h1>
      <span role="status">Найдено {visibleProducts.length} из {items.length}</span>
    </div>
    {items.length > 0 && <CatalogControls filters={filters} categories={categories}
      change={(key, value) => update({ ...filters, [key]: value })} reset={() => update(defaults)} />}
    <ProductList products={visibleProducts}
      empty={!items.length ? 'Здесь появятся товары, которые вы отметили сердцем.' : 'Ничего не найдено. Попробуйте изменить параметры.'}
      action={items.length ? <Button onClick={() => update(defaults)}>Очистить фильтры</Button> : <Button component={Link} to="/catalog">В каталог</Button>} />
  </>
}
