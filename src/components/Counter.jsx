import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from '../hooks/useScrollReveal.js'

export default function Counter({ to, prefix = '', suffix = '', decimals = 0 }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const obj = { n: 0 }
    const tween = gsap.to(obj, {
      n: to,
      duration: 1.8,
      ease: 'power2.out',
      onUpdate: () => setVal(obj.n),
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 88%',
        once: true,
      },
    })
    return () => tween.kill()
  }, [to])

  return (
    <span ref={ref} className="counter">
      {prefix}{val.toFixed(decimals)}{suffix}
    </span>
  )
}
