import { imageUrl } from '../utils/productUtils'

export default function ProductPhoto({ product }) {
  const photo = <img src={imageUrl(product)} alt={product.title} loading="lazy" />
  // На фотографиях Sony несколько расцветок в одном кадре. Показываем графитовую.
  const multiple = ['wh-ch520', 'wh-ch720n', 'wh-1000xm5'].includes(product.sku)
  return <div className="photo">
    {multiple ? <div className={'color-view ' + product.sku}>{photo}</div> : photo}
  </div>
}
