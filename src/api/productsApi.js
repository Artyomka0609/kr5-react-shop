const catalogUrl = import.meta.env.BASE_URL + 'products.json'

async function requestJson(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('Ошибка загрузки каталога (' + response.status + ')')
  return response.json()
}

function validProduct(item) {
  return Number.isSafeInteger(item?.id) && item.id > 0 &&
    ['title', 'image', 'category', 'description'].every(key => typeof item[key] === 'string') &&
    Number.isFinite(item.price) && item.price >= 0 && Number.isFinite(item.rating) &&
    typeof item.isAvailable === 'boolean' && Array.isArray(item.specs) &&
    item.specs.every(pair => Array.isArray(pair) && pair.length === 2 && pair.every(s => typeof s === 'string'))
}

export async function getProducts(signal) {
  const products = await requestJson(catalogUrl, signal)
  if (!Array.isArray(products) || !products.every(validProduct) ||
    new Set(products.map(product => product.id)).size !== products.length) {
    throw new Error('Не удалось прочитать данные каталога')
  }
  return products
}

export async function getProductById(productId, signal, products) {
  if (!/^[1-9]\d*$/.test(productId)) return null
  const list = products ?? await getProducts(signal)
  return list.find(item => item.id === Number(productId)) ?? null
}
