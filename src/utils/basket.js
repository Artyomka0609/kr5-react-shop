export const promoCode = 'SHOP10'
export const limit = 99

export function restore(value, products) {
  const ids = new Set(products.map(product => product.id))
  const known = list => Array.isArray(list) ? [...new Set(list.filter(id => ids.has(id)))] : []
  const cart = {}
  for (const product of products) {
    const quantity = value?.cart?.[product.id]
    if (product.isAvailable && Number.isInteger(quantity) && quantity > 0) {
      cart[product.id] = Math.min(quantity, limit)
    }
  }
  const orders = Array.isArray(value?.orders) ? value.orders.filter(order =>
    typeof order?.id === 'string' && Number.isFinite(Date.parse(order.date)) &&
    Number.isFinite(order.total) && Array.isArray(order.lines) && order.lines.length &&
    order.lines.every(line => typeof line?.title === 'string' && Number.isInteger(line.quantity) &&
      line.quantity > 0 && Number.isInteger(line.id))
  ).slice(0, 5) : []
  return { cart, orders, favorites: known(value?.favorites), compare: known(value?.compare).slice(0, 3),
    promo: Object.keys(cart).length && value?.promo === promoCode ? promoCode : '' }
}

export function summarize(shop, products) {
  const lines = products.filter(p => shop.cart[p.id]).map(p => ({ ...p, quantity: shop.cart[p.id] }))
  const count = lines.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = lines.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const discount = shop.promo === promoCode ? Math.round(subtotal * 10) / 100 : 0
  return { lines, count, subtotal, discount, total: Math.round((subtotal - discount) * 100) / 100 }
}
