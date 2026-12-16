import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'

export default function Brand({ onClick }) {
  return <Link className="brand" to="/" aria-label="ShopProject, главная" onClick={onClick}>
    <span className="brand-icon"><ShoppingBag size={21} strokeWidth={1.6} /></span>
    <span>Shop<span>Project</span></span>
  </Link>
}
