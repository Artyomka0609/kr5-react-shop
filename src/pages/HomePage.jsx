import { useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, ChartNoAxesColumn, Headphones, Mouse, Keyboard } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductList from '../components/ProductList'
import RecentlyViewed from '../components/RecentlyViewed'
import { price } from '../utils/productUtils'
import { useShop } from '../hooks/useShop'

const images = import.meta.env.BASE_URL + 'images/'
const categories = [
  { name: 'Наушники', brand: 'Sony', note: 'Модели Sony', icon: Headphones, tag: 'Для музыки', image: 'desk-hero-1280' },
  { name: 'Мыши', brand: 'Logitech', note: 'Для работы и игр', icon: Mouse, tag: 'Для работы и игр', image: 'category-mice' },
  { name: 'Клавиатуры', brand: 'Logitech', note: 'Компактные и полноразмерные', icon: Keyboard, tag: 'Для набора текста', image: 'category-keyboards' },
]

function categoryUrl(name) {
  return '/catalog?category=' + encodeURIComponent(name)
}

function startPrice(items) {
  return price(Math.min(...items.map(item => item.price)))
}

function Spotlight({ slides }) {
  const [index, setIndex] = useState(0)
  const current = slides[index] || slides[0]
  const move = step => setIndex((index + step + slides.length) % slides.length)
  return <div className="spotlight">
    <Link to={categoryUrl(current.name)}>
      <picture>
        {current.image === 'desk-hero-1280' && <source type="image/webp"
          srcSet={images + 'desk-hero-640.webp 640w, ' + images + 'desk-hero-1280.webp 1280w'}
          sizes="(min-width: 75rem) 630px, (min-width: 48rem) 50vw, 100vw" />}
        <img src={images + current.image + '.webp'} alt="" fetchPriority="high" />
      </picture>
      <span className="spotlight-label">Выбор магазина</span>
      <span className="spotlight-caption" aria-live="polite">
        <small>{current.tag}</small>
        <strong>{current.name} {current.brand}</strong><span>от {startPrice(current.items)}</span>
      </span>
    </Link>
    <div className="spotlight-pager" role="group" aria-label="Показать категорию">
      <span>{String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
      <button aria-label="Предыдущая категория" onClick={() => move(-1)}><ChevronLeft size={17} /></button>
      <button aria-label="Следующая категория" onClick={() => move(1)}><ChevronRight size={17} /></button>
    </div>
  </div>
}

export default function HomePage() {
  const { products } = useShop()
  const slides = categories.map(category => ({
    ...category, items: products.filter(product => product.category === category.name),
  })).filter(category => category.items.length)
  const popular = [1, 7, 8, 4].map(id => products.find(item => item.id === id)).filter(Boolean)
  const modelForm = new Intl.PluralRules('ru').select(products.length)
  const models = { one: 'модель', few: 'модели', many: 'моделей' }[modelForm]

  return <>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Каталог Sony и Logitech</p>
        <h1>Техника для<br /><span>рабочего стола</span></h1>
        <p className="hero-description">Наушники для музыки, мыши и клавиатуры для работы. Сравните модели и соберите свой комплект.</p>
        <div className="hero-actions">
          <Link className="button button--primary" to="/catalog">Выбрать технику <ArrowUpRight size={23} strokeWidth={1.4} /></Link>
          <Link className="underlink" to="/compare">Сравнить модели</Link>
        </div>
        {products.length > 0 && <div className="hero-facts">
          <div><small>Цены от</small><strong>{startPrice(products)}</strong></div>
          <p>{products.length} {models} в каталоге.<br />Sony и Logitech.</p>
        </div>}
      </div>
      {slides.length > 0 && <Spotlight slides={slides} />}
    </section>
    {slides.length > 0 && <nav className="category-strip" aria-label="Категории товаров">
      {slides.map(category => <Link key={category.name} to={categoryUrl(category.name)}>
        <category.icon size={20} />
        <span><b>{category.name}</b><small>{category.note}</small></span>
      </Link>)}
      <Link to="/compare"><ChartNoAxesColumn size={20} /><span><b>Сравнение</b><small>До трёх моделей</small></span></Link>
    </nav>}
    <section className="section">
      <p className="eyebrow">Выбор покупателей</p>
      <div className="section-head">
        <h2>Популярные товары</h2><Link className="more" to="/catalog">Весь каталог <ArrowUpRight size={18} /></Link>
      </div>
      <ProductList products={popular.length ? popular : products.slice(0, 4)} empty="В каталоге пока нет товаров." />
    </section>
    <RecentlyViewed products={products} />
    <section className="section reading" id="faq">
      <p className="eyebrow">Помощь покупателям</p>
      <h2>Вопросы о магазине</h2>
      <details className="faq">
        <summary>Где сравнить модели?</summary>
        <p>Нажмите «Сравнить» у двух или трёх товаров и откройте <Link to="/compare">сравнение</Link>. В таблице можно сопоставить цены и характеристики.</p>
      </details>
      <details className="faq">
        <summary>Как оформить заказ?</summary>
        <p>Добавьте товары в <Link to="/cart">корзину</Link>, проверьте количество и перейдите к оформлению. Заполните контактные данные и скачайте готовую заявку.</p>
      </details>
      <details className="faq">
        <summary>Как повторить заказ?</summary>
        <p>Откройте раздел <Link to="/orders">«Мои заказы»</Link> в том же браузере и нажмите «Повторить». Товары снова появятся в корзине.</p>
      </details>
    </section>
  </>
}
