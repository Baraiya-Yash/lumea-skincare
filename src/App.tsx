import { useState } from 'react'
import { usePageScroll } from './animation/usePageScroll'
import { useBag } from './data/useBag'
import { Drawer } from './components/Drawer'
import { Hero } from './sections/Hero'
import { Story } from './sections/Story'

export function App() {
  const [paused, setPaused] = useState(false)
  const bag = useBag()
  const { panel, open: setPanel } = bag
  usePageScroll(paused, panel !== null)
  return (
    <Store.Provider value={bag}>
      <main>
        <Hero
          open={setPanel}
          count={bag.count}
          paused={paused}
          hidden={!!panel}
          toggleMotion={() => setPaused(!paused)}
        />
        <Experience paused={paused} />
        <Story explore={() => setPanel('shop')} />
      </main>
      <Closing />
      {panel && <Drawer />}
    </Store.Provider>
  )
}
import { Store } from './data/useBag'
import { Experience, Closing } from './sections/Experience'
import './styles/shop.css'
