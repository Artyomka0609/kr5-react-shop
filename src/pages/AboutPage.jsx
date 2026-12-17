import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import StoreLocation from '../components/StoreLocation'
import './AboutPage.css'

export default function AboutPage() {
  return <>
    <section className="about">
      <div>
        <p className="eyebrow">О нас</p>
        <h1>Shop<span>Project</span></h1>
        <p>ShopProject — московский интернет-магазин техники для рабочего стола. Мы собрали в одном каталоге наушники Sony, мыши и клавиатуры Logitech.</p>
        <p>Нас интересуют вещи, которыми люди пользуются каждый день. За одним и тем же столом мы утром созваниваемся с коллегами, днём работаем или учимся, а вечером слушаем музыку и играем. Именно так устроен и наш ассортимент — от компактных беспроводных устройств до полноразмерных клавиатур и игровых мышей.</p>
        <p>Для каждой модели мы собрали фотографии, цены и характеристики. На сайте можно сравнить несколько товаров в одной таблице, сохранить понравившиеся модели и вернуться к ним позже. История заказов доступна в корзине.</p>
        <div className="hero-actions">
          <Link className="button button--primary" to="/catalog">В каталог <ArrowUpRight size={19} /></Link>
          <a className="underlink" href="#contacts">Как нас найти</a>
        </div>
      </div>
      <img src={import.meta.env.BASE_URL + 'images/category-keyboards.webp'} alt="Клавиатура на рабочем столе" />
    </section>
    <StoreLocation />
  </>
}
