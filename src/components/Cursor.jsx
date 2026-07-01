import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    let mx = 0, my = 0, rx = 0, ry = 0

    const move = (e) => {
      mx = e.clientX
      my = e.clientY
      gsap.set(dot, { x: mx, y: my })
    }

    const ticker = () => {
      rx += (mx - rx) * 0.16
      ry += (my - ry) * 0.16
      gsap.set(ring, { x: rx, y: ry })
    }
    gsap.ticker.add(ticker)
    window.addEventListener('mousemove', move)

    const onEnter = () => ring.classList.add('cursor-hover')
    const onLeave = () => ring.classList.remove('cursor-hover')

    const interactive = document.querySelectorAll('a, button, [data-cursor]')
    interactive.forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      window.removeEventListener('mousemove', move)
      gsap.ticker.remove(ticker)
      interactive.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
      <style>{`
        .cursor-dot, .cursor-ring {
          position: fixed;
          top: 0; left: 0;
          pointer-events: none;
          z-index: 9999;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          mix-blend-mode: difference;
        }
        .cursor-dot {
          width: 6px; height: 6px;
          background: #f4f6f5;
        }
        .cursor-ring {
          width: 36px; height: 36px;
          border: 1px solid rgba(246, 245, 244, 0.6);
          transition: width .25s, height .25s, border-color .25s, background .25s;
        }
        .cursor-ring.cursor-hover {
          width: 64px; height: 64px;
          background: rgba(240, 122, 53, 0.12);
          border-color: #f66123;
        }
        @media (pointer: coarse) {
          .cursor-dot, .cursor-ring { display: none; }
        }
      `}</style>
    </>
  )
}
