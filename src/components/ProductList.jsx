import { Alert } from '@mui/material'
import ProductCard from './ProductCard'

export default function ProductList({ products, empty = 'Подходящих товаров нет', action }) {
  if (!products.length) return <Alert severity="info" action={action}>{empty}</Alert>
  return <div className="grid">
    {products.map(product => <ProductCard key={product.id} product={product} />)}
  </div>
}
