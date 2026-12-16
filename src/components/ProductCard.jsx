import { Link, useLocation } from 'react-router-dom'
import { Card, IconButton, Button } from '@mui/material'
import StarRounded from '@mui/icons-material/StarRounded'
import { Heart, ChartNoAxesColumn, ShoppingBag, Check } from 'lucide-react'
import { useShop } from '../hooks/useShop'
import { imageUrl, itemUrl, price } from '../utils/productUtils'

export function SelectionButtons({ product }) {
  const { shop, toggle } = useShop()
  const liked = shop.favorites.includes(product.id)
  const compared = shop.compare.includes(product.id)
  return <div className="pick">
    <IconButton aria-pressed={liked} title={liked ? 'Убрать из избранного' : 'В избранное'} onClick={() => toggle('favorites', product)}>
      <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
    </IconButton>
    <IconButton aria-pressed={compared} title={compared ? 'Убрать из сравнения' : 'Сравнить'} onClick={() => toggle('compare', product)}>
      <ChartNoAxesColumn size={20} />
    </IconButton>
  </div>
}

export function Purchase({ product, full = false }) {
  const { shop, change } = useShop()
  const inCart = Boolean(shop.cart[product.id])
  const label = inCart ? 'В корзине' : 'В корзину'
  if (!product.isAvailable) return <span className="muted">Нет в наличии</span>
  const props = inCart ? { component: Link, to: '/cart' } : { onClick: () => change(product, 1) }
  const icon = inCart ? <Check size={19} /> : <ShoppingBag size={19} />
  return full
    ? <Button {...props} variant="contained" startIcon={icon}>{label}</Button>
    : <IconButton {...props} className="buy" aria-label={label + ' — ' + product.title}>{icon}</IconButton>
}

export function Price({ product }) {
  return <div className="price"><strong>{price(product.price)}</strong>
    {product.oldPrice && <del>{price(product.oldPrice)}</del>}
  </div>
}

export function Rating({ product }) {
  return <span className="rating" aria-label={'Рейтинг ' + product.rating + ' из 5'}>
    <StarRounded fontSize="small" />{product.rating.toLocaleString('ru-RU')}
  </span>
}

export default function ProductCard({ product }) {
  const { pathname, search } = useLocation()
  const state = pathname === '/catalog' ? { catalog: pathname + search } : null
  return <Card variant="outlined" component="article" className="product-card">
    <div className="visual">
      <Link to={itemUrl(product)} state={state} tabIndex={-1} aria-hidden="true">
        <img src={imageUrl(product)} alt={product.title} loading="lazy" />
      </Link>
      {product.badge && <span className={product.oldPrice ? 'flag sale' : 'flag'}>{product.badge}</span>}
      <SelectionButtons product={product} />
    </div>
    <div className="card-copy">
      <div className="row"><span className="muted">{product.category}</span><Rating product={product} /></div>
      <h3><Link to={itemUrl(product)} state={state}>{product.title.replace(/^(Наушники|Мышь|Клавиатура) /, '')}</Link></h3>
      <div className="row purchase"><Price product={product} /><Purchase product={product} /></div>
    </div>
  </Card>
}
