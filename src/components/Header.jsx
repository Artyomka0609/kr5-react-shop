import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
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
      <span>Москва<span className="location-extra"> · магазин техники</span></span>
      <div className="quick-links">
        <Link to="/compare" aria-label="Сравнение" onClick={close}>
          Сравнение{shop.compare.length > 0 && ' (' + shop.compare.length + ')'}
        </Link>
        <Link to="/orders" onClick={close}>Мои заказы</Link>
        <Link className="feedback" to={contact} onClick={close}>Обратная связь</Link>
        <button aria-label="Поиск по сайту" aria-expanded={searchOpen}
          onClick={() => { setOpen(false); setSearchOpen(!searchOpen) }}>
          {searchOpen ? <X size={17} /> : <Search size={16} />}
        </button>
      </div>
    </div></div>
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" to="/" aria-label="ShopProject, главная" onClick={close}>
          <span className="brand-icon" aria-hidden="true"><i /></span>
          <span className="brand-word">Shop<span>Project</span></span>
        </Link>
        <nav className={open ? 'site-nav open' : 'site-nav'} id="site-nav" aria-label="Основная навигация" onClick={close}>
          <NavLink to="/">Главная</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/favorites" aria-label="Избранное">Избранное{shop.favorites.length > 0 && ' (' + shop.favorites.length + ')'}</NavLink>
          <NavLink to={contact}>Контакты</NavLink>
        </nav>
        <Link className="mobile-catalog" to="/catalog" onClick={close}>Каталог товаров</Link>
        <Link className="cart-link" to="/cart" aria-label="Корзина" onClick={close}>
          Корзина <span className="cart-count" aria-live="polite">{count}</span>
        </Link>
        <button className="theme-toggle" onClick={toggleTheme} title={themeName} aria-label={themeName}>
          <span aria-hidden="true">{dark ? '☀' : '☾'}</span>
        </button>
        <button className="menu-toggle" onClick={() => { setSearchOpen(false); setOpen(!open) }}
          aria-label="Меню" aria-controls="site-nav" aria-expanded={open}>
          {open ? <X size={19} /> : <i aria-hidden="true" />}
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
