import { ArrowRight } from 'lucide-react'
import textures from '../assets/textures.webp'

export function Story({ explore }: { explore: () => void }) {
  return (
    <section id="story" aria-labelledby="story-title" tabIndex={-1}>
      <div className="story-body grid md:grid-cols-2 items-center">
        <img src={textures} alt="Rose petal, golden drops of serum and a swirl of cream" loading="lazy" width="1080" height="720" />
        <div className="story-copy">
          <p className="eyebrow">Our Story</p>
          <h2 id="story-title">Let your skin <em>bloom.</em></h2>
          <p>Inspired by petals and seeds, LUMÉA began with three textures we love. A milk that melts into water, a silky drop of serum and a cloud of cream. Together they make a little room for stillness at the start and end of each day.</p>
          <button className="text-link" type="button" aria-haspopup="dialog" onClick={explore}>
            Explore the Collection <ArrowRight size={18} />
          </button>
        </div>
      </div>

    </section>
  )
}
