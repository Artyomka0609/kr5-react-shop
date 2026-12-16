import { Button } from '@mui/material'
import { Link } from 'react-router-dom'

export default function NotFoundPage({ product = false }) {
  return <section className="empty">
    <strong>404</strong>
    <h1>{product ? 'Товар не найден' : 'Страница не найдена'}</h1>
    <Button component={Link} to={product ? '/catalog' : '/'} variant="contained">{product ? 'В каталог' : 'На главную'}</Button>
  </section>
}
