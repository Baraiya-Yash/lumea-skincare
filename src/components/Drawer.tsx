import { useLayoutEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { products, money } from '../data/products'
import { useStore } from '../data/useBag'
import { Buy, Gallery, ProductList, Save } from './ProductList'
export type { Panel } from '../data/useBag'
export function Drawer() {
  const { panel, open, items, saved, selected: p, origin, total, checkout, receipt } = useStore()
  const [query, set] = useState('')
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const d = ref.current!
    d.showModal()
    return () => d.close()
  }, [])
  useLayoutEffect(() => {
    const d = ref.current!
    d.scrollTop = 0
    d.querySelector<HTMLElement>(panel === 'search' ? 'input' : 'h2')?.focus({ preventScroll: true })
  }, [panel, p])
  if (!panel) return null
  const title = {
    menu: 'Menu',
    bag: 'Shopping Bag',
    search: 'Search',
    wishlist: 'Wishlist',
    checkout: 'Demo checkout',
    confirmation: 'Thank you.',
    detail: p.name,
    shop: '',
    ritual: '',
    ingredients: '',
  }[panel]
  const list = products.filter((x) =>
    panel === 'search'
      ? [x.name, x.category, x.highlights].join(' ').toLowerCase().includes(query.trim().toLowerCase())
      : panel === 'wishlist'
        ? saved[x.id]
        : items[x.id],
  )
  function close() {
    const d = ref.current!
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return open(null)
    d.animate([{ translate: '0' }, { translate: '100%' }], {
      duration: 220,
      easing: 'ease-in',
      fill: 'forwards',
    }).onfinish = () => open(null)
  }
  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-labelledby="panel-title"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="drawer-body">
        <div className="flex justify-between items-center">
          <span className="wordmark">LUMÉA</span>
          <button className="icon-button" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        <div className="drawer-content" key={panel + p.id}>
          <h2 id="panel-title" tabIndex={-1}>
            {title}
          </h2>
          {panel === 'menu' && (
            <nav>
              <a href="#shop" onClick={() => open(null)}>
                Shop
              </a>
              <a href="#story" onClick={() => open(null)}>
                Our Story
              </a>
              <a href="#ingredients" onClick={() => open(null)}>
                Ingredients
              </a>
              <a href="#ritual" onClick={() => open(null)}>
                Skin Rituals
              </a>
              <button onClick={() => open('wishlist')}>Wishlist</button>
            </nav>
          )}
          {panel === 'detail' ? (
            <>
              <Gallery p={p} />
              <div className="split">
                {p.category} · {p.size} · {money(p.price)}
                <Save p={p} />
              </div>
              <p>{p.description}</p>
              <p className="my-4">{p.highlights}</p>
              <p>{p.usage}</p>
              <Buy p={p} />
              {origin && (
                <button className="text-link" onClick={() => open(origin)}>
                  Back to {origin}
                </button>
              )}
              <h3 className="mt-8">Pairs with</h3>
              <ProductList list={products.filter((x) => x !== p).slice(0, 2)} />
            </>
          ) : panel === 'confirmation' ? (
            <>
              <p>Demo complete · {money(receipt)}. No order was placed or payment taken.</p>
              <button className="text-link" onClick={close}>
                Continue exploring
              </button>
            </>
          ) : (
            panel !== 'menu' && (
              <>
                {panel === 'search' && (
                  <input
                    className="w-full border-b py-3"
                    type="search"
                    aria-label="Search products"
                    placeholder="Product or ingredient"
                    value={query}
                    onChange={(e) => set(e.target.value)}
                  />
                )}
                {list.length ? (
                  <ProductList list={list} />
                ) : (
                  <p className="my-6">
                    {panel === 'search' ? 'No matches. Try rose.' : 'Your ' + panel + ' is empty.'}
                  </p>
                )}
                {panel === 'bag' && !!total && (
                  <>
                    <h3 className="split my-6" aria-live="polite">
                      Subtotal <span>{money(total)}</span>
                    </h3>
                    <button className="primary w-full" onClick={() => open('checkout')}>
                      Demo Checkout
                    </button>
                  </>
                )}
                {panel === 'checkout' ? (
                  <form
                    autoComplete="off"
                    onSubmit={(e) => {
                      e.preventDefault()
                      checkout()
                    }}
                  >
                    <h3 className="my-6">Customer & shipping</h3>
                    <p>Demo only. Use fictional details. Nothing is sent or saved.</p>
                    {['Full name', 'Email', 'Street address', 'City', 'Postal code', 'Country'].map(
                      (label) => (
                        <label key={label}>
                          {label}
                          <input
                            required
                            type={label === 'Email' ? 'email' : 'text'}
                            pattern={label === 'Email' ? undefined : '.*\\S.*'}
                          />
                        </label>
                      ),
                    )}
                    <h3 className="my-6">Order total · {money(total)}</h3>
                    <button className="primary w-full">Confirm demo order</button>
                  </form>
                ) : (
                  <button className="text-link mt-4" onClick={() => open('shop')}>
                    Explore the Collection
                  </button>
                )}
              </>
            )
          )}
        </div>
      </div>
    </dialog>
  )
}
