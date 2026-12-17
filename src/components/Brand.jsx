import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'

export default function Brand({ onClick }) {
  return <Link className="brand" to="/" aria-label="Lynacy, главная" onClick={onClick}>
    <span className="brand-icon"><ShoppingBag size={21} strokeWidth={1.6} /></span>
    <span>Lyn<span>acy</span></span>
  </Link>
}
