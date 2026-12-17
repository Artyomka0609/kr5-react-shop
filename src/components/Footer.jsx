import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material'
import { ChevronUp, ShieldCheck } from 'lucide-react'
import Brand from './Brand'

const year = new Date().getFullYear()

export default function Footer() {
  const [privacy, setPrivacy] = useState(false)
  const close = () => setPrivacy(false)

  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-inner">
        <Brand />
        <nav aria-label="Разделы магазина">
          <h2>Покупателям</h2>
          <Link to="/order?consultation=1"><span aria-hidden="true">💬</span>Задать вопрос</Link>
          <Link to="/catalog"><span aria-hidden="true">🎧</span>Каталог товаров</Link>
          <Link to="/favorites"><span aria-hidden="true">💚</span>Избранное</Link>
          <Link to="/compare"><span aria-hidden="true">📊</span>Сравнение моделей</Link>
        </nav>
        <section>
          <h2>На связи</h2>
          <a href="https://yandex.ru/maps/?rtext=~55.75692,37.61456&amp;rtt=auto" target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">📍</span>Москва, ул. Тверская, 1
          </a>
          <a className="footer-contact" href="tel:+74951284736"><span aria-hidden="true">📞</span>+7 (495) 128-47-36</a>
          <p><span aria-hidden="true">🕘</span>Ежедневно, 09:00–21:00</p>
          <a href="mailto:hello@shopproject.example"><span aria-hidden="true">✉️</span>hello@shopproject.example</a>
          <div className="footer-socials">
            <a href="https://vk.com/" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">💬</span>ВКонтакте ↗</a>
            <a href="https://t.me/" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">📨</span>Telegram ↗</a>
          </div>
        </section>
      </div>
      <div className="footer-base">
        <span>© {year} ShopProject. Все права защищены.</span>
        <button onClick={() => setPrivacy(true)}>Конфиденциальность</button>
        <span><ShieldCheck size={14} /> Данные хранятся в браузере</span>
      </div>
    </div>
    <button className="back-to-top" onClick={() => window.scrollTo({ top: 0 })} aria-label="Наверх" title="Наверх">
      <ChevronUp size={21} />
    </button>
    <Dialog open={privacy} onClose={close} aria-labelledby="privacy-title">
      <DialogTitle id="privacy-title">Конфиденциальность</DialogTitle>
      <DialogContent className="stack">
        <p>Корзина, избранное, сравнение, недавно просмотренные товары, история заказов и выбранная тема сохраняются в этом браузере.</p>
        <p>Черновик заявки содержит введённые контактные данные. Он удаляется после оформления или нажатия «Очистить» в форме. В историю заказов контактные данные не попадают.</p>
        <p>Скачанная заявка остаётся на устройстве. Чтобы убрать сохранённые настройки и заказы, очистите данные сайта в браузере.</p>
      </DialogContent>
      <DialogActions><Button onClick={close}>Закрыть</Button></DialogActions>
    </Dialog>
  </footer>
}
