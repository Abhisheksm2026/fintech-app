import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollReveal(selector = '[data-reveal]', scope) {
  useEffect(() => {
    const root = scope?.current || document
    const els = root.querySelectorAll(selector)
    const triggers = []
    els.forEach((el) => {
      const tween = gsap.fromTo(
        el,
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
          },
        }
      )
      triggers.push(tween)
    })
    return () => {
      triggers.forEach((t) => t.scrollTrigger && t.scrollTrigger.kill())
    }
  }, [selector, scope])
}

export { ScrollTrigger }
