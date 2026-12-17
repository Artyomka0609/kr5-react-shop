import { useEffect, useState } from 'react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { contacts, mapUrl, routeUrl, widgetUrl } from '../contacts'

const modes = [['auto', 'На автомобиле'], ['mt', 'Транспорт'], ['pd', 'Пешком']]
const external = { target: '_blank', rel: 'noopener noreferrer' }

function Directions() {
  const [mode, setMode] = useState('auto')
  const [offline, setOffline] = useState(!navigator.onLine)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    function update() {
      setOffline(!navigator.onLine)
      setFailed(false)
    }
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])

  return <div className="location-panel">
    <div className="map-frame">
      {offline || failed
        ? <p><MapPin />{offline ? 'Для загрузки карты нужен интернет.' : 'Не удалось загрузить карту.'}</p>
        : <iframe title={'Яндекс Карты — ' + contacts.address} src={widgetUrl}
            loading="lazy" allowFullScreen onError={() => setFailed(true)} />}
    </div>
    <div className="directions">
      <div className="route-heading">
        <MapPin />
        <div><h3>Как добраться</h3><p>{contacts.address}</p></div>
        <a className="map-open" href={mapUrl} {...external}>Открыть карту ↗</a>
      </div>
      <div className="route-modes" role="group" aria-label="Способ передвижения">
        {modes.map(([value, name]) =>
          <button key={value} aria-pressed={mode === value} onClick={() => setMode(value)}>{name}</button>)}
      </div>
      <a className="button button--primary" href={routeUrl(mode)} {...external}>Построить маршрут <ArrowUpRight size={19} /></a>
      <small>Укажите начальную точку в Яндекс Картах.</small>
    </div>
  </div>
}

export default function StoreLocation({ standalone = false }) {
  return <section className={standalone ? 'store-location' : 'section store-location'} id="contacts">
    {standalone ? <h1>Контакты</h1> : <h2>Где мы находимся</h2>}
    <p className="location-intro">Наш офис находится в центре Москвы, в начале Тверской улицы, рядом с Манежной площадью и станцией метро «Охотный Ряд». Мы на связи каждый день с 9 утра до 9 вечера по московскому времени, включая выходные.</p>
    <div className="contact-grid">
      <div className="contact-info">
        <h3>Офис в центре Москвы</h3>
        <dl>
          <div><dt>Телефон</dt><dd><a href={contacts.phoneHref}>{contacts.phone} <ArrowUpRight /></a></dd></div>
          <div><dt>Электронная почта</dt><dd><a href={'mailto:' + contacts.email}>{contacts.email} <ArrowUpRight /></a></dd></div>
          <div><dt>Адрес</dt><dd>{contacts.address}</dd></div>
          <div><dt>График работы</dt><dd>{contacts.hours}</dd></div>
        </dl>
        <div className="contact-socials">
          {contacts.socials.map(social => <a key={social.name} href={social.url} {...external}>{social.name} ↗</a>)}
        </div>
        <Link className="underlink" to="/order?consultation=1">Задать вопрос</Link>
      </div>
      <Directions />
    </div>
  </section>
}
