import { useState } from 'react'
import { Heart, Minus, Plus } from 'lucide-react'
import { useStore } from '../data/useBag'
import { type Product, money, photo } from '../data/products'
type Props = { p: Product }
export function Save({ p }: Props) {
  const { saved, toggle } = useStore()
  return (
    <button
      className="icon-button"
      aria-label={'Wishlist ' + p.name}
      aria-pressed={!!saved[p.id]}
      onClick={() => toggle(p)}
    >
      <Heart fill={saved[p.id] ? 'currentColor' : 'none'} />
    </button>
  )
}
export function Quantity({ p, n, set }: { p: Product; n: number; set: (n: number) => void }) {
  return (
    <div className="quantity inline-flex items-center">
      <button disabled={n === 1} aria-label={'Decrease ' + p.name} onClick={() => set(n - 1)}>
        <Minus size={15} />
      </button>
      <output>{n}</output>
      <button aria-label={'Increase ' + p.name} onClick={() => set(n + 1)}>
        <Plus size={15} />
      </button>
    </div>
  )
}
export function Buy({ p }: Props) {
  const [n, set] = useState(1)
  const { add } = useStore()
  return (
    <div className="buy">
      <Quantity p={p} n={n} set={set} />
      <button className="primary" onClick={() => add([p], n)}>
        Add to Bag · {money(n * p.price)}
      </button>
    </div>
  )
}
export function Gallery({ p }: Props) {
  const [index, set] = useState(0)
  const shots = [p.image, p.texture, photo('m' + p.notes[0])]
  return (
    <div className="shots">
      <img
        loading="lazy"
        key={index}
        src={shots[index]}
        alt={[p.name, 'Texture', p.highlights][index]}
      />
      <div>
        {shots.map((url, i) => (
          <button
            key={url}
            aria-label={['Packaging', 'Texture', 'Ingredient'][i]}
            aria-pressed={i === index}
            onClick={() => set(i)}
          >
            <img loading="lazy" src={url} alt="" />
          </button>
        ))}
      </div>
    </div>
  )
}
export function ProductList({ list }: { list: Product[] }) {
  const { panel, items, detail, update } = useStore()
  return (
    <ul>
      {list.map((p) => {
        const n = items[p.id]
        return (
          <li className="product-row" key={p.id}>
            <img width="72" src={p.image} alt="" />
            <div className="flex-1">
              {panel === 'checkout' ? (
                <span>
                  {p.name} × {n}
                </span>
              ) : (
                <button className="text-left" onClick={() => detail(p)}>
                  {p.name} ↗
                </button>
              )}
              <p>
                {p.size} · {money((panel === 'bag' || panel === 'checkout' ? n : 1) * p.price)}
              </p>
              {panel === 'bag' && (
                <>
                  <Quantity p={p} n={n} set={(v) => update(p.id, v)} />
                  <button
                    className="underline text-xs ml-4"
                    onClick={() => {
                      update(p.id, 0)
                      document.getElementById('panel-title')?.focus()
                    }}
                  >
                    Remove
                  </button>
                </>
              )}
            </div>
            {panel === 'wishlist' && <Save p={p} />}
          </li>
        )
      })}
    </ul>
  )
}
