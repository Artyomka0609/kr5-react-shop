import { Link } from 'react-router-dom'
import { Alert, Button, IconButton } from '@mui/material'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useShop } from '../hooks/useShop'
import ProductPhoto from '../components/ProductPhoto'
import { itemUrl, price } from '../utils/productUtils'
import { limit } from '../utils/basket'
import Receipt from '../components/Receipt'

export default function CartPage() {
  const { lines, change } = useShop()
  if (!lines.length) return <Alert severity="info" action={<Button component={Link} to="/catalog">В каталог</Button>}>Корзина пока пуста</Alert>

  return <div className="split">
    <div>{lines.map(item => <article className="basket-line" key={item.id}>
      <ProductPhoto product={item} />
      <Link to={itemUrl(item)}>{item.title}</Link>
      <div className="quantity">
        <IconButton title="Уменьшить" disabled={item.quantity === 1} onClick={() => change(item, -1)}><Minus size={16} /></IconButton>
        {item.quantity}
        <IconButton title="Увеличить" disabled={item.quantity === limit} onClick={() => change(item, 1)}><Plus size={16} /></IconButton>
      </div>
      <strong>{price(item.quantity * item.price)}</strong>
      <IconButton title={'Удалить ' + item.title} onClick={() => change(item, -item.quantity)}><Trash2 size={19} /></IconButton>
    </article>)}</div>
    <Receipt />
  </div>
}
