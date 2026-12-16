import { useEffect, useMemo, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { getProducts } from './api/productsApi'
import { useRequest } from './hooks/useRequest'
import RequestState from './components/RequestState'
import ShopProvider from './components/ShopProvider'
import Header, { Brand } from './components/Header'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import OrderPage from './pages/OrderPage'
import OrdersPage from './pages/OrdersPage'
import ComparePage from './pages/ComparePage'
import NotFoundPage from './pages/NotFoundPage'
import { makeTheme } from './theme/muiTheme'
import { read, write } from './utils/storage'
import './App.css'

function StoreRoutes() {
  const { pathname, key, state } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/catalog" element={<CatalogPage key={state?.catalogKey || key} />} />
    <Route path="/catalog/:productId" element={<ProductPage key={pathname} />} />
    <Route path="/favorites" element={<CatalogPage key={state?.catalogKey || key} favorites />} />
    <Route path="/compare" element={<ComparePage />} />
    <Route path="/cart" element={<CartPage />} />
    <Route path="/order" element={<OrderPage key={key} />} />
    <Route path="/orders" element={<OrdersPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
}

export default function App() {
  const [dark, setDark] = useState(() => read('dark', false) === true)
  const theme = useMemo(() => makeTheme(dark), [dark])
  const request = useRequest(getProducts)
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    write('dark', dark)
  }, [dark])

  return <ThemeProvider theme={theme}>
    <CssBaseline />
    {request.isLoading || request.error ? <RequestState request={request} /> :
      <ShopProvider products={request.data}>
        <Header dark={dark} toggleTheme={() => setDark(!dark)} />
        <main className="wrap"><StoreRoutes /></main>
        <footer><div className="wrap row">
          <Brand />
          <Link to="/catalog">Каталог</Link><Link to="/order">Заявка</Link><Link to="/orders">Мои заказы</Link>
          <button onClick={() => window.scrollTo({ top: 0 })} aria-label="Наверх">↑</button>
        </div></footer>
      </ShopProvider>}
  </ThemeProvider>
}
