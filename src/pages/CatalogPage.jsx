import { useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { Button } from '@mui/material'
import CatalogControls from '../components/CatalogControls'
import ProductList from '../components/ProductList'
import { priceInput, selectProducts } from '../utils/productUtils'
import { useShop } from '../hooks/useShop'

const defaults = { query: '', category: '', sort: 'default', available: false, min: '', max: '' }

export default function CatalogPage({ favorites = false }) {
  const { products, shop } = useShop()
  const [params, setParams] = useSearchParams()
  const categories = [...new Set(products.map(product => product.category))]
  const { key, state } = useLocation()
  const [filters, setFilters] = useState(() => ({
    query: params.get('q') || '',
    min: priceInput(params.get('min')),
    max: priceInput(params.get('max')),
    category: products.some(item => item.category === params.get('category')) ? params.get('category') : '',
    sort: ['asc', 'desc', 'name'].includes(params.get('sort')) ? params.get('sort') : 'default',
    available: params.get('available') === '1',
  }))
  const items = favorites ? products.filter(item => shop.favorites.includes(item.id)) : products
  const invalidRange = filters.max !== '' && Number(filters.min) > Number(filters.max)
  const visibleProducts = selectProducts(items, filters)

  function update(next) {
    setFilters(next)
    const search = new URLSearchParams()
    if (next.query) search.set('q', next.query)
    if (next.category) search.set('category', next.category)
    if (next.sort !== 'default') search.set('sort', next.sort)
    if (next.available) search.set('available', '1')
    if (next.min) search.set('min', next.min)
    if (next.max) search.set('max', next.max)
    // Сохраняем фокус в поле при обновлении URL во время ввода.
    setParams(search, { replace: true, state: { catalogKey: state?.catalogKey || key } })
  }

  return <>
    <div className="catalog-heading">
      <nav className="crumbs" aria-label="Путь по сайту">
        <Link to="/">Главная</Link> / <span>{favorites ? 'Избранное' : 'Каталог'}</span>
      </nav>
      <p className="eyebrow">{favorites ? 'Ваш выбор' : 'Каталог товаров'}</p>
      <h1>{favorites ? 'Избранное' : 'Техника для рабочего стола'}</h1>
      <p className="muted">{favorites ? 'Здесь собраны отмеченные вами модели.' : 'Наушники Sony, мыши и клавиатуры Logitech для работы, музыки и игр.'}</p>
    </div>
    <div className="catalog-links">
      <Link to="/compare">Сравнение моделей · {shop.compare.length}/3</Link>
      <Link to={favorites ? '/catalog' : '/favorites'}>{favorites ? 'Все товары' : 'Избранное · ' + shop.favorites.length}</Link>
      <Link to="/order?consultation=1">Задать вопрос</Link>
    </div>
    {items.length > 0 && <CatalogControls filters={filters} categories={categories}
      invalidRange={invalidRange} count={visibleProducts.length} total={items.length}
      change={(key, value) => update({ ...filters, [key]: value })} reset={() => update(defaults)} />}
    {!invalidRange && <ProductList products={visibleProducts}
      empty={!products.length ? 'В каталоге пока нет товаров.' : !items.length ? 'Здесь появятся товары, которые вы отметили сердцем.' : 'Ничего не найдено. Попробуйте изменить параметры.'}
      action={items.length ? <Button onClick={() => update(defaults)}>Очистить фильтры</Button> : <Button component={Link} to="/catalog">В каталог</Button>} />}
  </>
}
