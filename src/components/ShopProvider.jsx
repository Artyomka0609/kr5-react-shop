import { useEffect, useRef, useState } from 'react'
import { Snackbar } from '@mui/material'
import { ShopContext } from '../hooks/useShop'
import { read, write } from '../utils/storage'
import { restore, summarize, limit } from '../utils/basket'

export default function ShopProvider({ children, products }) {
  const [shop, setShop] = useState(() => restore(read('shop', {}), products))
  const [notice, notify] = useState('')
  const current = useRef(shop)
  const summary = summarize(shop, products)

  useEffect(() => {
    function sync(event) {
      if (event.key && event.key !== 'shopproject.5.shop') return
      current.current = restore(read('shop', {}), products)
      setShop(current.current)
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [products])

  function save(changes) {
    const next = restore({ ...current.current, ...changes }, products)
    current.current = next
    setShop(next)
    if (!write('shop', next)) notify('Хранилище недоступно. Изменения действуют до перезагрузки.')
  }

  function change(product, delta) {
    const cart = { ...current.current.cart }
    const before = cart[product.id] || 0
    cart[product.id] = before + delta
    save({ cart })
    if (!before && delta > 0) notify('Товар добавлен в корзину')
  }

  function toggle(key, product) {
    const ids = current.current[key]
    if (ids.includes(product.id)) save({ [key]: ids.filter(id => id !== product.id) })
    else if (key === 'compare' && ids.length === 3) notify('Можно сравнить до трёх моделей. Уберите одну из списка.')
    else {
      save({ [key]: [...ids, product.id] })
      notify(key === 'compare' ? 'Товар добавлен к сравнению' : 'Товар добавлен в избранное')
    }
  }

  function complete(expected) {
    const state = current.current
    if (JSON.stringify([state.cart, state.promo]) !== expected) return false
    const { lines, total } = summarize(state, products)
    if (lines.length) {
      const order = {
        id: crypto.randomUUID?.() ?? String(Date.now()), date: new Date().toISOString(), total,
        lines: lines.map(({ id, title, quantity }) => ({ id, title, quantity })),
      }
      save({ orders: [order, ...state.orders], cart: {}, promo: '' })
    }
    return true
  }

  function repeat(order) {
    const cart = { ...current.current.cart }
    let added = 0
    for (const line of order.lines) {
      if (!products.some(p => p.id === line.id && p.isAvailable)) continue
      const quantity = Math.min(limit - (cart[line.id] || 0), line.quantity)
      cart[line.id] = (cart[line.id] || 0) + quantity
      added += quantity
    }
    if (added) save({ cart })
    notify(added ? 'Добавлено в корзину — ' + added + ' шт.' : 'Нет доступных позиций или достигнут лимит')
  }

  const value = { shop, products, ...summary, change, toggle, complete, repeat, applyPromo: promo => save({ promo }) }
  return <ShopContext.Provider value={value}>
    {children}
    <Snackbar open={Boolean(notice)} message={notice} key={notice} autoHideDuration={2400} onClose={() => notify('')} />
  </ShopContext.Provider>
}
