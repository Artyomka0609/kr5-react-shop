import { Link, NavLink, Outlet, useMatch } from 'react-router-dom'
import { Package, ShoppingCart } from 'lucide-react'

export default function CartLayout() {
  const cartActive = useMatch('/cart')
  return <>
    <h1 className="heading">Корзина</h1>
    <nav className="cart-nav" aria-label="Разделы корзины">
      <Link to="/cart" aria-current={cartActive ? 'page' : undefined}><ShoppingCart size={18} />Товары</Link>
      <NavLink to="/cart/orders"><Package size={18} />Мои заказы</NavLink>
    </nav>
    <Outlet />
  </>
}
