import { createContext, useContext, useState } from 'react'
import { products, type Product } from './products'
export type Panel =
  | 'menu'
  | 'search'
  | 'bag'
  | 'wishlist'
  | 'detail'
  | 'checkout'
  | 'confirmation'
  | 'shop'
  | 'ritual'
  | 'ingredients'
type Counts = Record<string, number>
function read(key: string) {
  const counts: Counts = {}
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}')
    for (const { id } of products)
      if (Number.isSafeInteger(saved[id]) && saved[id] > 0) counts[id] = saved[id]
  } catch {
    /* Storage is optional */
  }
  return counts
}
function persist(key: string, data: Counts) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch {
    /* Continue in memory */
  }
}
export function useBag() {
  const [items, set] = useState(() => read('lumea.bag'))
  const [saved, save] = useState(() => read('lumea.saved'))
  const [panel, show] = useState<Panel | null>(null)
  const [selected, select] = useState(products[0])
  const [origin, remember] = useState<Panel | null>(null)
  const [receipt, record] = useState(0)
  function open(next: Panel | null) {
    if (next === 'shop' || next === 'ingredients' || next === 'ritual') {
      show(null)
      requestAnimationFrame(() => {
        const section = document.getElementById(next)
        section?.focus({ preventScroll: true })
        section?.scrollIntoView({
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        })
      })
    } else show(next)
  }
  function commit(next: Counts) {
    set(next)
    persist('lumea.bag', next)
  }
  function add(list: Product[], qty = 1) {
    const next = { ...items }
    for (const { id } of list) next[id] = (next[id] || 0) + qty
    commit(next)
    show('bag')
  }
  function toggle({ id }: Product) {
    const next = { ...saved, [id]: saved[id] ? 0 : 1 }
    save(next)
    persist('lumea.saved', next)
  }
  const total = products.reduce((sum, p) => sum + (items[p.id] || 0) * p.price, 0)
  return {
    items,
    saved,
    panel,
    open,
    selected,
    origin,
    total,
    receipt,
    toggle,
    add,
    count: products.reduce((sum, p) => sum + (items[p.id] || 0), 0),
    detail(p: Product) {
      if (panel !== 'detail') remember(panel)
      select(p)
      show('detail')
    },
    update(id: string, n: number) {
      commit({ ...items, [id]: Math.max(0, n) })
    },
    checkout() {
      record(total)
      commit({})
      show('confirmation')
    },
  }
}
export const Store = createContext<ReturnType<typeof useBag> | null>(null)
export const useStore = () => useContext(Store)!
