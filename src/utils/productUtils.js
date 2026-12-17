const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', minimumFractionDigits: 0, maximumFractionDigits: 2,
})

export const price = value => currency.format(value)
export const imageUrl = product => import.meta.env.BASE_URL + product.image
export const itemUrl = product => '/catalog/' + product.id

export function selectProducts(products, { query, category, sort, available, min = '', max = '' }) {
  const search = query.trim().toLowerCase()
  const result = products.filter(product =>
    product.title.toLowerCase().includes(search) &&
    (!category || product.category === category) &&
    (!available || product.isAvailable) &&
    (min === '' || product.price >= Number(min)) &&
    (max === '' || product.price <= Number(max))
  )
  if (sort === 'asc') result.sort((a, b) => a.price - b.price)
  if (sort === 'desc') result.sort((a, b) => b.price - a.price)
  if (sort === 'name') result.sort((a, b) => a.title.localeCompare(b.title, 'ru', { numeric: true }))
  return result
}

export function similarProducts(products, product) {
  const difference = item => Math.abs(item.price - product.price)
  return products
    .filter(item => item.id !== product.id && item.category === product.category)
    .sort((a, b) => Number(b.isAvailable) - Number(a.isAvailable) || difference(a) - difference(b))
    .slice(0, 3)
}

export function priceInput(value) {
  return typeof value === 'string' && /^\d{1,9}$/.test(value) ? value : ''
}
