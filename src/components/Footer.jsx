import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material'
import { ChevronUp, ShieldCheck } from 'lucide-react'
import { contacts, routeUrl } from '../contacts'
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
          <a href={routeUrl()} target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">📍</span>{contacts.address}
          </a>
          <a className="footer-contact" href={contacts.phoneHref}><span aria-hidden="true">📞</span>{contacts.phone}</a>
          <p><span aria-hidden="true">🕘</span>{contacts.hours}</p>
          <a href={'mailto:' + contacts.email}><span aria-hidden="true">✉️</span>{contacts.email}</a>
          <div className="footer-socials">
            {contacts.socials.map(social =>
              <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer">
                <span aria-hidden="true">{social.icon}</span>{social.name} ↗
              </a>)}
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
