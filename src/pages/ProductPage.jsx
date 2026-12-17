import { useEffect } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import { Button } from '@mui/material'
import { ArrowLeft } from 'lucide-react'
import NotFoundPage from './NotFoundPage'
import { Price, Purchase, Rating, SelectionButtons } from '../components/ProductCard'
import ProductPhoto from '../components/ProductPhoto'
import ProductList from '../components/ProductList'
import ShareProduct from '../components/ShareProduct'
import { similarProducts } from '../utils/productUtils'
import { rememberProduct } from '../utils/recent'
import { useShop } from '../hooks/useShop'
import { getProductById } from '../api/productsApi'
import { useRequest } from '../hooks/useRequest'
import RequestState from '../components/RequestState'

export default function ProductPage() {
  const { productId } = useParams()
  const { state } = useLocation()
  const { products } = useShop()
  const request = useRequest(getProductById, productId, products)
  const product = request.data
  useEffect(() => {
    if (product) rememberProduct(product.id)
  }, [product])
  if (request.isLoading || request.error) return <RequestState request={request} />
  if (!product) return <NotFoundPage product />
  const similar = similarProducts(products, product)
  return <>
    <Link className="more back" to={state?.catalog || '/catalog'}><ArrowLeft size={18} />
      {state?.catalog?.startsWith('/favorites') ? 'Назад в избранное' : 'Назад в каталог'}
    </Link>
    <section className="details">
      <div className="visual">
        <ProductPhoto product={product} />
        <SelectionButtons product={product} />
      </div>
      <div className="stack">
        <div className="row">
          <Link to={'/catalog?category=' + encodeURIComponent(product.category)}>{product.category}</Link>
          <Rating product={product} />
        </div>
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <Price product={product} />
        {product.isAvailable && <span className="saving">В наличии</span>}
        <div className="actions">
          <Purchase product={product} />
          <Button component={Link} to={'/order?product=' + product.id} variant="outlined">Задать вопрос</Button>
        </div>
        <ShareProduct />
        <h2>Характеристики</h2>
        <dl>{product.specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div>
    </section>
    {similar.length > 0 && <section className="section similar">
      <p className="eyebrow">{product.category}</p>
      <div className="section-head"><h2>Похожие модели</h2></div>
      <ProductList products={similar} />
    </section>}
  </>
}
