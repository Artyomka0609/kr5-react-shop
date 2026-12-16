import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import Brand from './Brand'
import { Search, X, Menu, MapPin, Moon, Sun, Package } from 'lucide-react'
import { useShop } from '../hooks/useShop'

const contact = '/order?consultation=1'

export default function Header({ dark, toggleTheme }) {
  const { shop, count } = useShop()
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const navigate = useNavigate()
  const themeName = dark ? 'Светлая тема' : 'Тёмная тема'

  function close() {
    setOpen(false)
    setSearchOpen(false)
  }

  function search(event) {
    event.preventDefault()
    const query = new FormData(event.currentTarget).get('q').trim()
    navigate(query ? '/catalog?q=' + encodeURIComponent(query) : '/catalog')
    close()
    window.scrollTo(0, 0)
  }

  return <>
    <a className="skip-link" href="#main">К содержанию</a>
    <div className="topbar"><div className="wrap">
      <span><MapPin size={13} /> Москва · магазин техники</span>
      <div className="quick-links">
        <button aria-label="Поиск по сайту" aria-expanded={searchOpen}
          onClick={() => { setOpen(false); setSearchOpen(!searchOpen) }}>
          {searchOpen ? <X size={15} /> : <Search size={14} />} Поиск товаров
        </button>
      </div>
    </div></div>
    <header className="site-header">
      <div className="wrap header-inner">
        <Brand onClick={close} />
        <nav className={open ? 'site-nav open' : 'site-nav'} id="site-nav" aria-label="Основная навигация" onClick={close}>
          <NavLink to="/">Главная</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/favorites" aria-label="Избранное">Избранное{shop.favorites.length > 0 && ' (' + shop.favorites.length + ')'}</NavLink>
          <NavLink to="/compare" aria-label="Сравнение">Сравнение{shop.compare.length > 0 && ' (' + shop.compare.length + ')'}</NavLink>
          <NavLink to={contact}>Контакты</NavLink>
        </nav>
        <div className="header-actions">
          <Link to="/orders" onClick={close}><Package size={15} /> Мои заказы</Link>
          <Link className="button button--primary cart-link" to="/cart" aria-label="Корзина" onClick={close}>
            Корзина <span className="cart-count" aria-live="polite">{count}</span>
          </Link>
        </div>
        <button className="theme-toggle" onClick={toggleTheme} title={themeName} aria-label={themeName}>
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </button>
        <button className="menu-toggle" onClick={() => { setSearchOpen(false); setOpen(!open) }}
          aria-label="Меню" aria-controls="site-nav" aria-expanded={open}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {searchOpen && <form className="wrap site-search" role="search" onSubmit={search}>
        <input autoFocus aria-label="Поиск по магазину" type="search" name="q" placeholder="Поиск товаров"
          onKeyDown={event => { if (event.key === 'Escape') close() }} />
        <button className="button button--primary" type="submit">Искать</button>
      </form>}
    </header>
  </>
}
