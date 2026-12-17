import { read, write } from './storage'

function recentIds() {
  const ids = read('recent', [])
  return Array.isArray(ids) ? [...new Set(ids.filter(Number.isInteger))].slice(0, 6) : []
}

export function rememberProduct(id) {
  const ids = recentIds().filter(previous => previous !== id)
  write('recent', [id, ...ids].slice(0, 6))
}

export function recentProducts(products) {
  return recentIds().map(id => products.find(product => product.id === id)).filter(Boolean)
}
