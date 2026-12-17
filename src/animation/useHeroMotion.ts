import { type RefObject, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

type Playback = (paused: boolean) => void

export function useHeroMotion(ref: RefObject<HTMLElement | null>, paused: boolean) {
  const playback = useRef<Playback | null>(null)
  const stopped = useRef(paused)

  useLayoutEffect(() => {
    const root = ref.current!
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const select = gsap.utils.selector(root)
      const layers = Array.from(root.querySelectorAll<HTMLElement>('.layer'))
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from(select('.wordmark'), { y: -10, opacity: 0, duration: 0.8 }, 0)
        .from(select('.main-nav > *, .tools, .menu-toggle'), {
          opacity: 0, y: -6, stagger: 0.055, duration: 0.65,
        }, 0.1)
        .from(select('.eyebrow'), { opacity: 0, y: 10, duration: 0.8 }, 0.12)
        .from(select('.headline-line > *'), {
          yPercent: 87, opacity: 0, stagger: 0.12, duration: 1.05,
        }, 0.16)
        .from(select('.intro, .actions, .hero-controls'), {
          opacity: 0, y: 14, stagger: 0.1, duration: 0.9,
        }, 0.46)
        .from(select('.composition'), {
          scale: 0.9, yPercent: 4, rotation: -4, opacity: 0, duration: 1.55,
        }, 0.04)
        .from(select('.layer-serum, .layer-cleanser, .layer-cream'), {
          opacity: 0, yPercent: 10, rotation: -5, stagger: 0.09, duration: 1.25,
        }, 0.07)

      const idle = gsap.timeline()
      layers.forEach((layer, index) => {
        const depth = Number(layer.dataset.depth)
        const floating = layer.querySelector<HTMLElement>('[data-float]')!
        const product = ['serum', 'cleanser', 'cream'].includes(floating.dataset.float!)
        idle.to(floating, {
          y: (depth > 0 ? -1 : 1) * (product ? 9 : 13),
          x: product ? 1.5 : depth * 7,
          rotation: product ? depth * 1.4 : depth * 5,
          duration: 3.8 + (index % 5) * 0.56,
          ease: 'sine.inOut', repeat: -1, yoyo: true,
        }, 0.3 + (index % 4) * 0.37)
      })

      const magnet = root.querySelector<HTMLElement>('.magnetic')!
      const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
      const move = (element: HTMLElement) => ({
        x: gsap.quickTo(element, 'x', { duration: 0.8, ease: 'power3.out' }),
        y: gsap.quickTo(element, 'y', { duration: 0.8, ease: 'power3.out' }),
      })
      const pull = move(magnet)
      const depths = layers.map(layer => ({ ...move(layer), depth: Number(layer.dataset.depth) }))
      function onPointer(event: PointerEvent) {
        if (stopped.current || !fine.matches || intro.progress() < 1) return
        const dx = event.clientX / window.innerWidth - 0.5
        const dy = event.clientY / window.innerHeight - 0.5
        for (const point of depths) {
          point.x(dx * 25 * point.depth)
          point.y(dy * 20 * point.depth)
        }
        const box = magnet.getBoundingClientRect()
        const over = magnet.contains(event.target as Node)
        pull.x(over ? (event.clientX - box.left - box.width / 2) * 0.075 : 0)
        pull.y(over ? (event.clientY - box.top - box.height / 2) * 0.18 : 0)
      }
      function reset() {
        for (const point of [...depths, pull]) {
          point.x(0)
          point.y(0)
        }
      }

      playback.current = pause => {
        if (pause) {
          intro.progress(1)
          reset()
        }
        idle.paused(pause)
      }
      if (stopped.current) playback.current(true)
      root.addEventListener('pointermove', onPointer)
      root.addEventListener('pointerleave', reset)
      return () => {
        playback.current = null
        root.removeEventListener('pointermove', onPointer)
        root.removeEventListener('pointerleave', reset)
      }
    })
    return () => media.revert()
  }, [ref])

  useLayoutEffect(() => {
    stopped.current = paused
    playback.current?.(paused)
  }, [paused])
}
