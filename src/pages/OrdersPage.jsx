import { Alert, Button } from '@mui/material'
import { useShop } from '../hooks/useShop'
import { price } from '../utils/productUtils'

export default function OrdersPage() {
  const { shop, repeat } = useShop()
  return <>
    {!shop.orders.length && <Alert severity="info">Здесь появятся последние пять заказов с этого устройства.</Alert>}
    <div className="orders">{shop.orders.map(order => <article className="panel" key={order.id}>
      <h2>Заказ от {new Date(order.date).toLocaleString('ru-RU')}</h2>
      {order.lines.map(line => <p key={line.id}>{line.title} × {line.quantity}</p>)}
      <div className="row"><b>{price(order.total)}</b>
        <Button variant="outlined" onClick={() => repeat(order)}>Повторить</Button>
      </div>
    </article>)}</div>
  </>
}
