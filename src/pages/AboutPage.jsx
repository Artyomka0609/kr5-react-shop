import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import './AboutPage.css'

const categories = [
  { name: 'Наушники', brand: 'Sony', text: 'В нашей коллекции есть лёгкие накладные модели для звонков и полноразмерные наушники с активным шумоподавлением для музыки и поездок.' },
  { name: 'Мыши', brand: 'Logitech', text: 'В одной серии собраны разные характеры — от тихой беспроводной M240 Silent до игровой G203 с подсветкой и шестью программируемыми кнопками.' },
  { name: 'Клавиатуры', brand: 'Logitech', text: 'Рядом с классической полноразмерной K120 в каталоге есть компактная K380 и тонкая K580 с отдельным местом для телефона.' },
]

export default function AboutPage() {
  return <>
    <section className="about">
      <div>
        <p className="eyebrow">О нас</p>
        <h1>Lyn<span>acy</span></h1>
        <p>Lynacy — московский интернет-магазин техники для рабочего стола. Мы собрали в одном каталоге наушники Sony, мыши и клавиатуры Logitech.</p>
        <p>Нас интересуют вещи, которыми люди пользуются каждый день. За одним и тем же столом мы утром созваниваемся с коллегами, днём работаем или учимся, а вечером слушаем музыку и играем. Именно так устроен и наш ассортимент — от компактных беспроводных устройств до полноразмерных клавиатур и игровых мышей.</p>
        <p>Для каждой модели мы собрали фотографии, цены и характеристики. На сайте можно сравнить несколько товаров в одной таблице, сохранить понравившиеся модели и вернуться к ним позже. История заказов доступна в корзине.</p>
        <div className="hero-actions">
          <Link className="button button--primary" to="/catalog">В каталог <ArrowUpRight size={19} /></Link>
          <Link className="underlink" to="/contacts">Как нас найти</Link>
        </div>
      </div>
      <img src={import.meta.env.BASE_URL + 'images/category-keyboards.webp'} alt="Клавиатура на рабочем столе" />
    </section>
    <div className="about-story">
      <section className="story-photo">
        <img src={import.meta.env.BASE_URL + 'images/desk-hero-1280.webp'} alt="Наушники, мышь и клавиатура на деревянном столе" loading="lazy" />
        <div>
          <p className="eyebrow">Идея Lynacy</p>
          <h2>Один стол.<br />Много разных дел.</h2>
          <p>Утром здесь открывают ноутбук и ставят рядом чашку кофе. К вечеру на месте рабочих документов появляется плейлист или любимая игра. В центре нашего магазина — это небольшое пространство, которое меняется вместе с человеком.</p>
        </div>
      </section>

      <section className="collection">
        <p className="eyebrow">Наш ассортимент</p>
        <h2>Три направления Lynacy</h2>
        <div className="collection-links">
          {categories.map(({ name, brand, text }, index) =>
            <Link key={name} to={'/catalog?category=' + encodeURIComponent(name)}>
              <span>0{index + 1} / {brand}</span>
              <h3>{name}<ArrowUpRight size={23} /></h3>
              <p>{text}</p>
            </Link>)}
        </div>
      </section>

      <section className="about story-details">
        <img src={import.meta.env.BASE_URL + 'images/category-mice.webp'} alt="Компьютерная мышь на рабочем столе" loading="lazy" />
        <div>
          <p className="eyebrow">За витриной</p>
          <h2>Что мы рассказываем о каждой модели</h2>
          <p>Две похожие мыши могут по-разному звучать при нажатии, а две клавиатуры одинаковой ширины — отличаться расположением клавиш. Такие детали редко видны на общей фотографии. Поэтому рядом со снимком мы описываем, как устроена конкретная модель.</p>
          <p>Для мышей мы указываем тип сенсора и количество кнопок. Для наушников — способы подключения и время работы. Характеристики в каждой категории собраны в одном порядке, чтобы различия между моделями были видны сразу.</p>
          <Link className="underlink" to="/contacts">Связаться с Lynacy ↗</Link>
        </div>
      </section>
    </div>
  </>
}
