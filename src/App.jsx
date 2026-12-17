import { useEffect, useMemo, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { getProducts } from './api/productsApi'
import { useRequest } from './hooks/useRequest'
import RequestState from './components/RequestState'
import ShopProvider from './components/ShopProvider'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import StoreLocation from './components/StoreLocation'
import AboutPage from './pages/AboutPage'
import CartLayout from './pages/CartLayout'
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
  const { pathname, key, state, hash } = useLocation()
  useEffect(() => {
    if (hash === '#contacts') document.getElementById('contacts')?.scrollIntoView()
    else if (!state?.catalogKey) window.scrollTo(0, 0)
  }, [pathname, key, state, hash])
  return <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/catalog" element={<CatalogPage key={state?.catalogKey || key} />} />
    <Route path="/catalog/:productId" element={<ProductPage key={pathname} />} />
    <Route path="/favorites" element={<CatalogPage key={state?.catalogKey || key} favorites />} />
    <Route path="/compare" element={<ComparePage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/contacts" element={<StoreLocation standalone />} />
    <Route path="/cart" element={<CartLayout />}>
      <Route index element={<CartPage />} />
      <Route path="orders" element={<OrdersPage />} />
    </Route>
    <Route path="/order" element={<OrderPage key={key} />} />
    <Route path="/orders" element={<Navigate to="/cart/orders" replace />} />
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
        <main className="wrap" id="main" tabIndex={-1}><StoreRoutes /></main>
        <Footer />
      </ShopProvider>}
  </ThemeProvider>
}
