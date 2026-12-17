import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function AboutPage() {
  return <section className="about">
    <div>
      <p className="eyebrow">О нас</p>
      <h1>Shop<span>Project</span></h1>
      <p>В ShopProject можно собрать комплект для рабочего стола. В каталоге есть наушники Sony, мыши и клавиатуры Logitech.</p>
      <p>Сравните до трёх моделей по цене и характеристикам. Добавьте понравившиеся товары в избранное, чтобы вернуться к ним позже.</p>
      <div className="hero-actions">
        <Link className="button button--primary" to="/catalog">В каталог <ArrowUpRight size={19} /></Link>
        <Link className="underlink" to="/order?consultation=1">Задать вопрос</Link>
      </div>
    </div>
    <img src={import.meta.env.BASE_URL + 'images/category-keyboards.webp'} alt="Клавиатура Logitech" />
  </section>
}
