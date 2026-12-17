import { NavLink } from 'react-router-dom'
import { ArrowLeftRight, Heart, House, Info, Phone, LayoutGrid, ShoppingCart } from 'lucide-react'
import { useShop } from '../hooks/useShop'

const pages = [
  { to: '/', label: 'Главная', icon: House },
  { to: '/catalog', label: 'Каталог', icon: LayoutGrid },
  { to: '/about', label: 'О нас', icon: Info },
  { to: '/contacts', label: 'Контакты', icon: Phone },
]

export default function ShopNavigation({ bottom = false, onNavigate }) {
  const { shop, count } = useShop()
  const tools = [
    { to: '/favorites', label: 'Избранное', icon: Heart, quantity: shop.favorites.length },
    { to: '/compare', label: 'Сравнение', icon: ArrowLeftRight, quantity: shop.compare.length },
    { to: '/cart', label: 'Корзина', icon: ShoppingCart, quantity: count },
  ]

  return <nav className={bottom ? 'section bottom-nav' : 'site-nav'}
    aria-label={bottom ? 'Нижняя навигация' : 'Основная навигация'}>
    {pages.map(({ to, label, icon: Icon }) =>
      <NavLink key={to} to={to} onClick={onNavigate} className="nav-page">
        {bottom && <Icon aria-hidden="true" />} {label}
      </NavLink>)}
    {tools.map(({ to, label, icon: Icon, quantity }) =>
      <NavLink key={to} to={to} onClick={onNavigate} className="nav-tool"
        aria-label={label} title={quantity ? label + ' (' + quantity + ')' : label}>
        <span className="nav-icon">
          <Icon aria-hidden="true" />
          {quantity > 0 && <span className="nav-count" aria-live="polite">{quantity}</span>}
        </span>
        {bottom && label}
      </NavLink>)}
  </nav>
}
