import { Link, useLocation } from 'react-router-dom'
import { Card, IconButton, Button } from '@mui/material'
import StarRounded from '@mui/icons-material/StarRounded'
import { Heart, ChartNoAxesColumn, ShoppingBag, Check, ArrowUpRight, Cable } from 'lucide-react'
import { useShop } from '../hooks/useShop'
import ProductPhoto from './ProductPhoto'
import { itemUrl, price } from '../utils/productUtils'

export function SelectionButtons({ product, inline }) {
  const { shop, toggle } = useShop()
  const liked = shop.favorites.includes(product.id)
  const compared = shop.compare.includes(product.id)
  if (inline) return <div className="card-links">
    <button aria-pressed={compared} title={compared ? 'Убрать из сравнения' : 'Сравнить'}
      onClick={() => toggle('compare', product)}>{compared ? 'В сравнении' : 'Сравнить'}</button>
    <button aria-pressed={liked} title={liked ? 'Убрать из избранного' : 'В избранное'}
      onClick={() => toggle('favorites', product)}>
      <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
      <span>{liked ? 'В избранном' : 'В избранное'}</span>
    </button>
  </div>
  return <div className="pick">
    <IconButton aria-pressed={liked} title={liked ? 'Убрать из избранного' : 'В избранное'} onClick={() => toggle('favorites', product)}>
      <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
    </IconButton>
    <IconButton aria-pressed={compared} title={compared ? 'Убрать из сравнения' : 'Сравнить'} onClick={() => toggle('compare', product)}>
      <ChartNoAxesColumn size={20} />
    </IconButton>
  </div>
}

export function Purchase({ product, compact }) {
  const { shop, change } = useShop()
  const inCart = Boolean(shop.cart[product.id])
  const label = inCart ? 'В корзине' : 'В корзину'
  if (!product.isAvailable) return <span className="muted">Нет в наличии</span>
  const props = inCart ? { component: Link, to: '/cart' } : { onClick: () => change(product, 1) }
  const icon = inCart ? <Check size={19} /> : <ShoppingBag size={19} />
  return <Button className="buy" {...props} variant={compact && !inCart ? 'outlined' : 'contained'}
    startIcon={compact && !inCart ? null : icon} endIcon={compact && !inCart ? <ArrowUpRight size={18} /> : null}
    aria-label={label + ' — ' + product.title}>{label}</Button>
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
  const listPath = pathname.replace(/\/$/, '')
  const state = ['/catalog', '/favorites'].includes(listPath) ? { catalog: listPath + search } : null
  return <Card variant="outlined" component="article" className="product-card">
    <div className="visual" data-category={product.category}>
      <Link to={itemUrl(product)} state={state} tabIndex={-1} aria-hidden="true">
        <ProductPhoto product={product} />
      </Link>
      {product.badge && <span className={product.oldPrice ? 'flag sale' : 'flag'}>{product.badge}</span>}
    </div>
    <div className="card-copy">
      <span className="card-category">{product.category}</span>
      <h3><Link to={itemUrl(product)} state={state}>{product.title.replace(/^(Наушники|Мышь|Клавиатура) /, '')}</Link></h3>
      <div className="card-specs">
        <span><Cable size={14} />{product.specs[0]?.[1]}</span>
        <Rating product={product} />
      </div>
      <div className="purchase">
        <div className="price-row">
          <Price product={product} />
          <Link to={itemUrl(product)} state={state}>Подробнее ↗</Link>
        </div>
        <SelectionButtons product={product} inline />
        <Purchase product={product} compact />
      </div>
    </div>
  </Card>
}
