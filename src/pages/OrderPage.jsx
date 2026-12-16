import { useEffect, useRef, useState } from 'react'
import { Alert, Button, CircularProgress } from '@mui/material'
import { Link } from 'react-router-dom'
import FormField from '../components/FormField'
import Receipt from '../components/Receipt'
import { blank, restoreDraft, validate } from '../utils/formValidation'
import { read, write } from '../utils/storage'
import { useShop } from '../hooks/useShop'
import { price } from '../utils/productUtils'

const fields = [
  { name: 'name', label: 'Имя', autoComplete: 'name' },
  { name: 'email', label: 'Электронная почта', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Телефон', type: 'tel', autoComplete: 'tel' },
  { name: 'comment', label: 'Комментарий (необязательно)' },
]

export default function OrderPage() {
  const { shop, count, total, complete } = useShop()
  const [formData, setFormData] = useState(() => restoreDraft(read('draft', blank)))
  const [submitted, setSubmitted] = useState(false)
  const [result, setResult] = useState('')
  const [busy, setBusy] = useState(false)
  const [changed, setChanged] = useState(false)
  const timer = useRef(null)
  const errors = submitted ? validate(formData) : {}

  useEffect(() => {
    write('draft', Object.values(formData).some(Boolean) ? formData : null)
  }, [formData])
  useEffect(() => () => clearTimeout(timer.current), [])

  function handleChange(event) {
    const { name, value } = event.target
    setFormData(previous => ({ ...previous, [name]: value }))
  }

  function submit(event) {
    event.preventDefault()
    if (busy) return
    setSubmitted(true)
    const first = Object.keys(validate(formData))[0]
    if (first) {
      event.currentTarget.elements.namedItem(first).focus()
      return
    }
    const expected = JSON.stringify([shop.cart, shop.promo])
    setBusy(true)
    setChanged(false)
    timer.current = setTimeout(() => {
      setBusy(false)
      if (!complete(expected)) {
        setChanged(true)
        return
      }
      setResult(count ? 'Заказ на сумму ' + price(total) + ' сохранён в разделе «Мои заказы».' : 'Заявка на консультацию подготовлена.')
      setFormData(blank)
      setSubmitted(false)
    }, 500)
  }

  return <>
    <h1 className="heading">{result ? 'Готово' : count ? 'Оформление заказа' : 'Заявка на консультацию'}</h1>
    {result ? <div className="stack"><Alert severity="success">{result}</Alert>
      <Link to="/orders">Мои заказы</Link><Link to="/catalog">Вернуться в каталог</Link></div>
      : <div className="split">
        <form className="panel stack" onSubmit={submit} noValidate>
          <h2>Контактные данные</h2>
          <fieldset className="stack" disabled={busy}>
            {fields.map(field => <FormField key={field.name} {...field} value={formData[field.name]}
              error={errors[field.name]} onChange={handleChange} />)}
          </fieldset>
          <small>Черновик сохраняется в этом браузере до оформления или очистки.</small>
          {changed && <Alert severity="warning">Корзина изменилась. Проверьте состав заказа.</Alert>}
          <div className="row">
            <Button type="submit" variant="contained" disabled={busy} startIcon={busy && <CircularProgress size={16} />}>
              {busy ? 'Подготовка…' : count ? 'Оформить заказ' : 'Подготовить заявку'}
            </Button>
            <Button disabled={busy} onClick={() => { setFormData(blank); setSubmitted(false); setChanged(false) }}>Очистить</Button>
          </div>
        </form>
        {count > 0 && <Receipt checkout />}
      </div>}
  </>
}
