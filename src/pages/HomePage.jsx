import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, IconButton } from '@mui/material'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import ProductList from '../components/ProductList'
import { imageUrl, itemUrl, price } from '../utils/productUtils'
import { useShop } from '../hooks/useShop'

const slides = [
  { id: 5, heading: 'Только вы\nи музыка', model: 'Sony WH-1000XM5' },
  { id: 8, heading: 'Печатайте\nгде угодно', model: 'Logitech K380' },
  { id: 6, heading: 'Клик без\nлишнего шума', model: 'Logitech M240 Silent' },
]

export default function HomePage() {
  const { products } = useShop()
  const [index, setIndex] = useState(0)
  const featured = slides.filter(slide => products.some(item => item.id === slide.id))
  const slide = featured[index] || featured[0]
  const current = products.find(item => item.id === slide?.id)
  const popular = [1, 7, 8, 4].map(id => products.find(item => item.id === id)).filter(Boolean)
  const move = step => setIndex((index + step + featured.length) % featured.length)
  return <>
    {current && <section className={'hero slide-' + slide.id} aria-label="Выбор магазина">
      <img className="hero-art" alt="" src={slide.id === 5 ? import.meta.env.BASE_URL + 'images/hero.png' : imageUrl(current)} />
      <div className="hero-copy" aria-live="polite">
        <div className="model">{slide.model}</div>
        <h1>{slide.heading}</h1>
        <div className="hero-buy">
          <Button component={Link} to={itemUrl(current)} variant="contained" endIcon={<ArrowRight size={19} />}>Подробнее</Button>
          <strong>{price(current.price)}</strong>
        </div>
      </div>
      {featured.length > 1 && <>
        <div className="dots">{featured.map((entry, i) =>
          <button key={entry.id} aria-label={entry.model} aria-pressed={slide.id === entry.id} onClick={() => setIndex(i)} />)}
        </div>
        <div className="arrows">
          <IconButton aria-label="Предыдущий товар" onClick={() => move(-1)}><ChevronLeft /></IconButton>
          <IconButton aria-label="Следующий товар" onClick={() => move(1)}><ChevronRight /></IconButton>
        </div>
      </>}
    </section>}
    <div className="section-title row"><h2>Популярные товары</h2>
      <Link className="more" to="/catalog">Весь каталог <ArrowRight size={19} /></Link>
    </div>
    <ProductList products={popular.length ? popular : products.slice(0, 4)} empty="В каталоге пока нет товаров." />
  </>
}
