const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', minimumFractionDigits: 0, maximumFractionDigits: 2,
})

export const price = value => currency.format(value)
export const imageUrl = product => import.meta.env.BASE_URL + product.image
export const itemUrl = product => '/catalog/' + product.id

export function selectProducts(products, { query, category, sort, available }) {
  const search = query.trim().toLowerCase()
  const result = products.filter(product =>
    product.title.toLowerCase().includes(search) &&
    (!category || product.category === category) &&
    (!available || product.isAvailable)
  )
  if (sort === 'asc') result.sort((a, b) => a.price - b.price)
  if (sort === 'desc') result.sort((a, b) => b.price - a.price)
  if (sort === 'name') result.sort((a, b) => a.title.localeCompare(b.title, 'ru', { numeric: true }))
  return result
}
