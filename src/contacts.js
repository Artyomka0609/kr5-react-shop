export const contacts = {
  address: 'Москва, ул. Тверская, 1',
  phone: '+7 (495) 128-47-36',
  phoneHref: 'tel:+74951284736',
  email: 'hello@shopproject.example',
  hours: 'Ежедневно, 09:00–21:00',
  socials: [
    { name: 'ВКонтакте', url: 'https://vk.com/', icon: '💬' },
    { name: 'Telegram', url: 'https://t.me/', icon: '📨' },
  ],
}

const latitude = 55.75692
const longitude = 37.61456
const point = longitude + ',' + latitude
export const mapUrl = 'https://yandex.ru/maps/?ll=' + point + '&z=16&pt=' + point
export const widgetUrl = 'https://yandex.ru/map-widget/v1/?ll=' + point + '&z=16&pt=' + point + ',pm2blm'
export const routeUrl = (mode = 'auto') =>
  'https://yandex.ru/maps/?rtext=~' + latitude + ',' + longitude + '&rtt=' + mode
