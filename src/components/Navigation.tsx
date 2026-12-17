import { Heart, ChevronDown, Menu, Search, ShoppingBag } from 'lucide-react'
import type { Panel } from './Drawer'

interface NavigationProps {
  open: (panel: Panel) => void
  count: number
}

export function Navigation({ open, count }: NavigationProps) {
  return (
    <header className="masthead">
      <button type="button" className="icon-button menu-toggle" aria-label="Open menu"
        aria-haspopup="dialog" onClick={() => open('menu')}><Menu /></button>
      <a className="wordmark" href="#home" aria-label="Luméa home">LUMÉA</a>
      <nav className="main-nav" aria-label="Main">
        <a href="#shop">
          Shop <ChevronDown size={14} />
        </a>
        <a href="#story">Our Story</a>
        <a href="#ingredients">Ingredients</a>
        <a href="#ritual">Skin Rituals</a>
      </nav>
      <div className="tools flex items-center justify-self-end">
        <button type="button" className="icon-button" aria-label="Search" aria-haspopup="dialog"
          onClick={() => open('search')}><Search /></button>
        <button className="icon-button desktop-heart" aria-label="Wishlist" onClick={()=>open('wishlist')}><Heart /></button>
        <button type="button" className="icon-button relative" aria-label={`Shopping bag, ${count} items`}
          aria-haspopup="dialog" onClick={() => open('bag')}>
          <ShoppingBag />
          <span className="badge" key={count}>{count}</span>
        </button>
      </div>
    </header>
  )
}
