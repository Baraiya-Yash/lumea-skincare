import { useRef } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { Navigation } from '../components/Navigation'
import { StillLife } from '../components/StillLife'
import { Sprig } from '../components/Sprig'
import type { Panel } from '../components/Drawer'
import { useHeroMotion } from '../animation/useHeroMotion'
import garden from '../assets/garden.webp'

interface HeroProps {
  open: (panel: Panel) => void
  count: number
  hidden: boolean
  paused: boolean
  toggleMotion: () => void
}

export function Hero({ open, count, hidden, paused, toggleMotion }: HeroProps) {
  const hero = useRef<HTMLElement>(null)
  useHeroMotion(hero, paused || hidden)
  const explore = () => open('shop')
  return (
    <section className="hero" id="home" ref={hero} tabIndex={-1} aria-labelledby="headline">
      <img className="garden" src={garden} alt="" fetchPriority="high" />
      <Navigation open={open} count={count} />
      <div className="hero-copy">
        <p className="eyebrow reveal"><Sprig /> Let your skin bloom.</p>
        <h1 id="headline">
          <span className="headline-line"><span>Nature meets</span></span>{' '}
          <span className="headline-line"><em>your glow.</em></span>
        </h1>
        <p className="intro reveal">Discover a more intentional skincare ritual, inspired by nature and designed for everyday radiance.</p>
        <div className="actions reveal flex items-center">
          <a href="#shop" className="primary magnetic">
            Explore the Collection <ArrowRight />
          </a>
          <a href="#ritual" className="text-link">
            Discover Our Ritual <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
      <StillLife explore={explore} />
      <div className="hero-controls reveal">
        <a className="scroll-link inline-flex items-center" href="#signature">
          <span className="circle"><ArrowDown size={18} /></span>Scroll to explore
        </a>
        <button className="circle motion-button" type="button" onClick={toggleMotion}
          aria-label={paused ? 'Play animation' : 'Pause animation'}>
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      </div>
    </section>
  )
}
