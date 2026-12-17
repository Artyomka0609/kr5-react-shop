import { copyFile, mkdir, readFile } from 'node:fs/promises'
import { build } from 'vite'

await build({ base: '/kr5-react-shop/' })
const products = JSON.parse(await readFile('dist/products.json', 'utf8'))
const routes = ['catalog', 'about', 'contacts', 'cart', 'cart/orders', 'order', 'orders', 'compare', 'favorites',
  ...products.map(product => 'catalog/' + product.id)]

// GitHub Pages ищет index.html при прямом открытии вложенной страницы.
for (const route of routes) {
  const directory = 'dist/' + route
  await mkdir(directory, { recursive: true })
  await copyFile('dist/index.html', directory + '/index.html')
}
await copyFile('dist/index.html', 'dist/404.html')
