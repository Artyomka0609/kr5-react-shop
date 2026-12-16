import { useState } from 'react'
import { Button, TextField } from '@mui/material'
import { Link } from 'react-router-dom'
import { useShop } from '../hooks/useShop'
import { promoCode } from '../utils/basket'
import { price } from '../utils/productUtils'

export default function Receipt({ checkout = false }) {
  const { shop, lines, count, subtotal, discount, total, applyPromo } = useShop()
  const [code, setCode] = useState('')
  const [error, setError] = useState(false)
  function apply(event) {
    event.preventDefault()
    if (code.trim().toUpperCase() !== promoCode) return setError(true)
    applyPromo(promoCode)
    setCode('')
  }
  return <aside className="panel receipt">
    <h2>Ваш заказ</h2>
    {checkout && lines.map(item => <p key={item.id}>{item.title} × {item.quantity}</p>)}
    <div className="row"><span>Товары ({count})</span><strong>{price(subtotal)}</strong></div>
    {discount > 0 && <div className="row saving"><span>Скидка {promoCode}</span><strong>−{price(discount)}</strong></div>}
    {!checkout && (shop.promo
      ? <Button onClick={() => applyPromo('')}>Убрать промокод</Button>
      : <form onSubmit={apply} className="promo">
          <TextField size="small" label="Промокод" value={code} error={error}
            helperText={error ? 'Проверьте код' : 'SHOP10 даёт скидку 10%'}
            onChange={event => { setError(false); setCode(event.target.value) }} />
          <Button type="submit">Применить</Button>
        </form>)}
    <div className="row total"><b>Итого</b><strong>{price(total)}</strong></div>
    <Button component={Link} to={checkout ? '/cart' : '/order'} variant={checkout ? 'outlined' : 'contained'}>
      {checkout ? 'Изменить корзину' : 'Перейти к оформлению'}
    </Button>
  </aside>
}
