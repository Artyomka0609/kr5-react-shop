import { Link } from 'react-router-dom'
import { Alert, Button } from '@mui/material'
import { useShop } from '../hooks/useShop'
import ProductPhoto from '../components/ProductPhoto'
import { itemUrl, price } from '../utils/productUtils'

export default function ComparePage() {
  const { shop, products, toggle } = useShop()
  const items = shop.compare.map(id => products.find(product => product.id === id))
  const labels = [...new Set(items.flatMap(item => item.specs.map(([label]) => label)))]
  const rows = [
    ['Цена', item => price(item.price)],
    ['Наличие', item => item.isAvailable ? 'В наличии' : 'Нет в наличии'],
    ...labels.map(label => [label, item => new Map(item.specs).get(label) || '—']),
  ]
  return <>
    <div className="row heading"><h1>Сравнение</h1><Link to="/catalog">В каталог</Link></div>
    {!items.length ? <Alert severity="info">Нажмите «Сравнить» на карточках, чтобы выбрать до трёх моделей.</Alert>
      : <div className="scroll" tabIndex={0}><table>
        <thead><tr><th>Модель</th>{items.map(item => <th key={item.id}>
          <Link to={itemUrl(item)}><ProductPhoto product={item} />{item.title}</Link>
          <Button onClick={() => toggle('compare', item)}>Убрать</Button>
        </th>)}</tr></thead>
        <tbody>{rows.map(([label, getValue]) => <tr key={label}>
          <th scope="row">{label}</th>
          {items.map(item => <td key={item.id}>{getValue(item)}</td>)}
        </tr>)}</tbody>
      </table></div>}
  </>
}
