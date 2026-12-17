import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X, MapPin, Moon, Sun } from 'lucide-react'
import Brand from './Brand'
import ShopNavigation from './ShopNavigation'

export default function Header({ dark, toggleTheme }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const navigate = useNavigate()
  const themeName = dark ? 'Светлая тема' : 'Тёмная тема'
  const close = () => setSearchOpen(false)

  function search(event) {
    event.preventDefault()
    const query = new FormData(event.currentTarget).get('q').trim()
    navigate(query ? '/catalog?q=' + encodeURIComponent(query) : '/catalog')
    close()
  }

  return <>
    <a className="skip-link" href="#main">К содержанию</a>
    <div className="topbar"><div className="wrap">
      <span className="location"><MapPin size={13} /> Москва · магазин техники</span>
      <Brand onClick={close} />
      <div className="quick-links">
        <button aria-label="Поиск по сайту" aria-expanded={searchOpen}
          onClick={() => setSearchOpen(!searchOpen)}>
          {searchOpen ? <X size={15} /> : <Search size={14} />} Поиск товаров
        </button>
      </div>
    </div></div>
    <header className="site-header">
      <div className="wrap header-inner">
        <button className="theme-toggle" onClick={toggleTheme} title={themeName} aria-label={themeName}>
          {dark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <Brand onClick={close} />
        <ShopNavigation onNavigate={close} />
      </div>
      {searchOpen && <form className="wrap site-search" role="search" onSubmit={search}>
        <input autoFocus aria-label="Поиск по магазину" type="search" name="q" placeholder="Поиск товаров"
          onKeyDown={event => { if (event.key === 'Escape') close() }} />
        <button className="button button--primary" type="submit">Искать</button>
      </form>}
    </header>
  </>
}
