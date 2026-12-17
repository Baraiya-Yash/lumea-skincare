import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export function usePageScroll(paused: boolean, dialogOpen: boolean) {
  useLayoutEffect(() => {
    if (paused || dialogOpen) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
      const lenis = new Lenis({ duration: 1.05 })
      const tick = (seconds: number) => lenis.raf(seconds * 1000)
      // Own the anchor jump while Lenis is active. The browser otherwise jumps
      // straight to the target for a frame before the eased scroll begins.
      function navigate(event: MouseEvent) {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return
        if (!(event.target instanceof Element)) return
        const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]')
        if (!link) return
        const target = document.getElementById(link.hash.slice(1))
        if (!target) return
        event.preventDefault()
        if (location.hash !== link.hash) history.pushState(null, '', link.hash)
        lenis.scrollTo(target, { onComplete: () => target.focus({ preventScroll: true }) })
      }
      window.addEventListener('click', navigate)
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      return () => {
        window.removeEventListener('click', navigate)
        gsap.ticker.remove(tick)
        lenis.destroy()
      }
    })
    return () => media.revert()
  }, [paused, dialogOpen])

  useLayoutEffect(() => {
    if (paused) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true },
        })
        .to('.garden', { yPercent: 13, scale: 1.06 }, 0)
        .to('.hero .artwork', { yPercent: 16, rotation: 2, scale: 1.08 }, 0)
        .to('.hero .layer-cream svg, .hero .layer-cleanser svg', { opacity: 0, scale: 0.82 }, 0)
        .to('.hero .layer-serum svg', { scale: 1.14, xPercent: -12 }, 0)
        .to('.headline-line', { xPercent: (i) => (i ? 10 : -12), opacity: 0 }, 0)
        .to('.hero-copy', { yPercent: -12 }, 0)
    })
    return () => media.revert()
  }, [paused])
}
