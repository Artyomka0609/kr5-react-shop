import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Badge, IconButton, Drawer } from '@mui/material'
import { ChartNoAxesColumn, Heart, Menu, Moon, Search, ShoppingBag, Sun, X } from 'lucide-react'
import { useShop } from '../hooks/useShop'

export function Brand() {
  return <Link className="brand" to="/" aria-label="ShopProject, главная">
    <span className="mark" aria-hidden="true"><i /><i /><i /></span>ShopProject
  </Link>
}

export default function Header({ dark, toggleTheme }) {
  const { shop, count } = useShop()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const nav = <nav onClick={() => setOpen(false)}>
    <NavLink to="/">Главная</NavLink>
    <NavLink to="/catalog">Каталог</NavLink>
    <NavLink to="/order">Заявка</NavLink>
    <NavLink to="/orders">Мои заказы</NavLink>
  </nav>

  function search(event) {
    event.preventDefault()
    navigate('/catalog?q=' + encodeURIComponent(query.trim()))
    setQuery('')
  }

  return <header>
    <div className="wrap header-inner">
      <IconButton className="menu-toggle" onClick={() => setOpen(true)} aria-label="Меню"><Menu /></IconButton>
      <Brand />
      <form className="site-search" role="search" onSubmit={search}>
        <input aria-label="Поиск по магазину" type="search" placeholder="Поиск товаров" value={query} onChange={event => setQuery(event.target.value)} />
        <IconButton type="submit" aria-label="Искать"><Search size={20} /></IconButton>
      </form>
      <div className="desktop-nav">{nav}</div>
      <div className="tools">
        <IconButton onClick={toggleTheme} title={dark ? 'Светлая тема' : 'Тёмная тема'}>{dark ? <Sun /> : <Moon />}</IconButton>
        <IconButton component={Link} to="/compare" aria-label="Сравнение">
          <Badge badgeContent={shop.compare.length} color="primary"><ChartNoAxesColumn /></Badge>
        </IconButton>
        <IconButton component={Link} to="/favorites" aria-label="Избранное">
          <Badge badgeContent={shop.favorites.length} color="primary"><Heart /></Badge>
        </IconButton>
        <IconButton component={Link} to="/cart" aria-label="Корзина">
          <Badge badgeContent={count} color="primary"><ShoppingBag /></Badge>
        </IconButton>
      </div>
    </div>
    <Drawer open={open} onClose={() => setOpen(false)}>
      <div className="mobile-nav">
        <IconButton onClick={() => setOpen(false)} aria-label="Закрыть меню"><X /></IconButton>
        {nav}
      </div>
    </Drawer>
  </header>
}
