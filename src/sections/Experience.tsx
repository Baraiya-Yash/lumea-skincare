import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ShoppingBag, Heart } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { products, ingredients, photo, money } from '../data/products'
import { useStore } from '../data/useBag'
import { Buy, Save, Gallery } from '../components/ProductList'
import { CampaignImage } from '../components/CampaignImage'
import { StillLife } from '../components/StillLife'

function Collection({ paused }: { paused: boolean }) {
  const { detail } = useStore()
  const [filter, choose] = useState('All Products')
  const list = products.filter((p) => filter === 'All Products' || p.category === filter)
  const rail = useRef<HTMLDivElement>(null)
  const pin = useRef<ScrollTrigger | null>(null)
  const bar = useRef<HTMLDivElement>(null)
  function progress() {
    const r = rail.current!
    bar.current!.style.width = (100 * (r.scrollLeft + r.clientWidth)) / r.scrollWidth + '%'
  }
  useLayoutEffect(() => {
    const r = rail.current!
    const media = gsap.matchMedia()
    r.scrollLeft = 0
    progress()
    if (!paused && list.length > 3)
      media.add(
        '(min-width: 1024px) and (min-height: 740px) and (pointer:fine) and (prefers-reduced-motion:no-preference)',
        () => {
          const distance = () => r.scrollWidth - r.clientWidth
          pin.current = ScrollTrigger.create({
            trigger: '#shop',
            pin: '.shelf',
            start: 'top top',
            end: () => '+=' + distance(),
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              r.scrollLeft = self.progress * distance()
            },
            onRefresh: progress,
          })
          return () => {
            pin.current = null
          }
        },
      )
    window.addEventListener('resize', progress)
    ScrollTrigger.refresh()
    return () => {
      media.revert()
      window.removeEventListener('resize', progress)
    }
  }, [filter, paused, list.length])
  function slide(direction: number) {
    const r = rail.current!
    const x = Math.min(
      r.scrollWidth - r.clientWidth,
      Math.max(
        0,
        r.scrollLeft +
          direction *
            (r.children[1].getBoundingClientRect().left - r.children[0].getBoundingClientRect().left),
      ),
    )
    if (pin.current) window.scrollTo(0, pin.current.start + x)
    else
      r.scrollTo({
        left: x,
        behavior:
          paused || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      })
  }
  return (
    <section id="shop" tabIndex={-1}>
      <div className="shelf">
        <div className="split">
          <h2>
            The <em>Collection</em>
          </h2>
          {list.length > 1 && (
            <div className="flex gap-2">
              <button className="circle" aria-label="Previous products" onClick={() => slide(-1)}>
                <ArrowLeft />
              </button>
              <button className="circle" aria-label="Next products" onClick={() => slide(1)}>
                <ArrowRight />
              </button>
            </div>
          )}
        </div>
        <div className="choices">
          {['All Products', 'Serums', 'Cleansers', 'Moisturizers', 'Oils', 'Essentials'].map((f) => (
            <button
              key={f}
              aria-pressed={f === filter}
              onClick={() => {
                if (pin.current?.isActive) window.scrollTo(0, pin.current.start)
                choose(f)
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="rail" ref={rail} onScroll={progress}>
          {list.map((p) => (
            <article key={filter + p.id}>
              <button className="pack" aria-label={'Quick view ' + p.name} onClick={() => detail(p)}>
                <img loading="lazy" src={p.image} alt={p.name} />
                <img loading="lazy" src={p.texture} alt="" />
                <span>Quick view ↗</span>
              </button>
              <div className="split">
                <small>
                  {p.category} · {p.size}
                </small>
                <Save p={p} />
              </div>
              <h3>
                <button onClick={() => detail(p)}>{p.name}</button>
              </h3>
              <p>{p.description}</p>
              <Buy p={p} />
            </article>
          ))}
        </div>
        <div className="track">
          <div ref={bar} />
        </div>
      </div>
    </section>
  )
}

function Botanicals() {
  const { detail } = useStore()
  const [index, set] = useState(0)
  const [texture, pick] = useState(0)
  const [name, text, color] = ingredients[index]
  const order = [0, 3, 1, 2, 4]
  const p = products[order[texture]]
  return (
    <>
      <section id="ingredients" className="spread" tabIndex={-1} style={{ background: color }}>
        <div className="copy">
          <small>Ingredient index / 0{index + 1}</small>
          <div className="herbs">
            {ingredients.map(([title], i) => (
              <button key={title} aria-pressed={index === i} onClick={() => set(i)}>
                {title}
              </button>
            ))}
          </div>
          <div className="change" key={name}>
            <p>{text}</p>
            {products
              .filter((p) => p.notes.includes(index))
              .map((p) => (
                <button className="text-link mr-5" key={p.id} onClick={() => detail(p)}>
                  {p.name} ↗
                </button>
              ))}
          </div>
        </div>
        <div className="botany">
          <img key={name} loading="lazy" src={photo('m' + index)} alt={name} />
          <div>
            <CampaignImage name="leaf" />
          </div>
        </div>
      </section>
      <section className="textures">
        <small>The texture library</small>
        <h2>
          From drop <em>to cloud.</em>
        </h2>
        <div className="swatches">
          {['Serum', 'Oil', 'Cream', 'Foam', 'Rose water'].map((label, i) => (
            <button key={label} aria-pressed={texture === i} onClick={() => pick(i)}>
              <img loading="lazy" src={products[order[i]].texture} alt="" />
              <span>{label}</span>
            </button>
          ))}
        </div>
        <button key={p.id} className="text-link change" onClick={() => detail(p)}>
          {p.name} ↗
        </button>
      </section>
    </>
  )
}

function Ritual() {
  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => ScrollTrigger.refresh())
    observer.observe(document.getElementById('ritual')!)
    return () => observer.disconnect()
  }, [])
  const { detail, add } = useStore()
  const [skin, set] = useState(-1)
  const [time, switchTo] = useState(-1)
  const evening = time === 1
  const routine = [
    2,
    ...(skin === 4 ? [] : [4]),
    ...(skin === 4 || (skin === 2 && evening) ? [] : [0]),
    ...(evening && [0, 2, 3].includes(skin) ? [5] : []),
    1,
    ...(evening && [0, 1].includes(skin) ? [3] : []),
  ].map((i) => products[i])
  return (
    <section id="ritual" tabIndex={-1} className={'spread ritual ' + (evening ? 'night' : '')}>
      <div className="portrait">
        <img
          key={String(evening)}
          loading="lazy"
          src={photo('day' + Number(evening))}
          alt={evening ? 'Evening oil ritual' : 'Morning in the garden'}
        />
      </div>
      <div className="copy">
        <small>Build your ritual</small>
        <h2 key={'heading-' + time} className="change">
          {evening ? 'After' : 'First'} <em>{evening ? 'dark.' : 'light.'}</em>
        </h2>
        <p>01 — Your skin type</p>
        <div className="choices">
          {['Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'].map((s, i) => (
            <button key={s} aria-pressed={skin === i} onClick={() => set(i)}>
              {s}
            </button>
          ))}
        </div>
        <p>02 — Time of day</p>
        <div className="choices">
          {['Morning Ritual', 'Evening Ritual'].map((s, i) => (
            <button key={s} aria-pressed={time === i} onClick={() => switchTo(i)}>
              {s}
            </button>
          ))}
        </div>
        {skin >= 0 && time >= 0 ? (
          <div className="change" key={skin + '-' + time}>
            <p>03 — Your suggested ritual</p>
            {routine.map((p, i) => (
              <button className="step" key={p.id} onClick={() => detail(p)}>
                <img width="54" src={p.image} alt="" />
                <span>
                  0{i + 1} / {p.step} · {p.name}
                  <br />
                  <small>{p.usage}</small>
                </span>
                ↗
              </button>
            ))}
            <button className="primary mt-4" onClick={() => add(routine)}>
              Add Routine to Bag · {money(routine.reduce((s, p) => s + p.price, 0))}
            </button>
          </div>
        ) : (
          <button className="step change" key={time} onClick={() => detail(products[evening ? 3 : 0])}>
            <img width="64" src={products[evening ? 3 : 0].image} alt="" />
            {products[evening ? 3 : 0].name} ↗
          </button>
        )}
        <p className="disclaimer">
          Illustrative shopping suggestions only. These do not constitute personalized medical or
          dermatological advice.
        </p>
      </div>
    </section>
  )
}

export function Experience({ paused }: { paused: boolean }) {
  const p = products[0]
  const { detail, open, count } = useStore()
  useLayoutEffect(() => {
    if (paused) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion:no-preference)', () => {
      const scrub = (trigger: string) => ({
        trigger,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      })
      gsap
        .timeline({ scrollTrigger: { ...scrub('#signature'), end: 'top 15%' } })
        .fromTo(
          '.signature .shots',
          { xPercent: 32, yPercent: -20, scale: 0.68, clipPath: 'ellipse(30% 42% at 50% 50%)' },
          { xPercent: 0, yPercent: 0, scale: 1, clipPath: 'ellipse(75% 75% at 50% 50%)', duration: 1 },
        )
        .from('.signature .copy>*', { xPercent: 8, opacity: 0, stagger: 0.07 }, 0.12)
      gsap.to('.botany div', { yPercent: -80, rotation: 24, scrollTrigger: scrub('#ingredients') })
      gsap.from('.botany', {
        clipPath: 'inset(22% 15% round 46%)',
        scrollTrigger: { ...scrub('#ingredients'), end: 'center center' },
      })
      gsap.from('.swatches button', {
        yPercent: (i) => (i % 2 ? 16 : -16),
        scrollTrigger: { ...scrub('.textures'), end: 'center center' },
      })
      gsap.fromTo(
        '.editorial img',
        { yPercent: -6 },
        { yPercent: 6, scrollTrigger: scrub('.editorial') },
      )
      gsap.from('.editorial h2', { xPercent: -12, scrollTrigger: scrub('.editorial') })
      gsap.from('.closing h2 span', {
        yPercent: 75,
        opacity: 0,
        stagger: 0.15,
        scrollTrigger: { ...scrub('.closing'), end: 'center center' },
      })
      gsap.from('.closing .stage', { yPercent: 19, rotation: 5, scrollTrigger: scrub('.closing') })
    })
    return () => media.revert()
  }, [paused])
  return (
    <>
      <section className="spread signature" id="signature" tabIndex={-1}>
        <Gallery p={p} />
        <div className="copy">
          <small>LUMÉA / The signature serum</small>
          <h2>
            Botanical
            <br />
            <em>Glow Serum</em>
          </h2>
          <p>{p.description}</p>
          <p>{p.highlights}</p>
          <div className="split">
            {p.size} · {money(p.price)}
            <Save p={p} />
          </div>
          <Buy p={p} />
          <button className="text-link" onClick={() => detail(p)}>
            View details ↗
          </button>
        </div>
      </section>
      <div className="dock">
        <a href="#shop">Shop</a>
        <a href="#ritual">Rituals</a>
        <button aria-label="Saved products" onClick={() => open('wishlist')}>
          <Heart size={18} />
        </button>
        <button aria-label="View bag" onClick={() => open('bag')}>
          <ShoppingBag size={18} /> {count}
        </button>
      </div>
      <Collection paused={paused} />
      <Botanicals />
      <Ritual />
      <section className="editorial">
        <img loading="lazy" src={photo('day0')} alt="Morning light on skin" />
        <img loading="lazy" src={photo('day1')} alt="Evening with Midnight Renewal Oil" />
        <h2>
          Beauty in the <em>rhythm of nature.</em>
        </h2>
      </section>
    </>
  )
}

export function Closing() {
  const { open } = useStore()
  const [sent, send] = useState(false)
  return (
    <>
      <section className="closing">
        <div>
          <h2>
            <span>Your glow.</span> <span>Your ritual.</span>{' '}
            <span>
              <em>Your LUMÉA.</em>
            </span>
          </h2>
          <a className="primary" href="#shop">
            Explore the Collection <ArrowRight />
          </a>
        </div>
        <StillLife explore={() => open('shop')} />
      </section>
      <footer>
        <div>
          <a href="#shop">Shop</a>
          <a href="#story">Our Story</a>
          <a href="#ingredients">Ingredients</a>
          <a href="#ritual">Skin Rituals</a>
        </div>
        <div>
          Fictional contact
          <br />
          hello@lumea.example<p>Instagram · Pinterest (placeholders)</p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            send(true)
            e.currentTarget.reset()
          }}
        >
          Newsletter · Demo only
          {sent ? (
            <p role="status">Thank you. No email was saved.</p>
          ) : (
            <label>
              <input required type="email" placeholder="Email address" aria-label="Newsletter email" />
              <button>Join ↗</button>
            </label>
          )}
        </form>
        <strong>LUMÉA</strong>
        <small>© LUMÉA · Fictional portfolio concept · Illustrative prices</small>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  )
}
