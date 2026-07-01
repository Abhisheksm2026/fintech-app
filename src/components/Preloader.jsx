import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0)
  const wrapRef = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    let val = { n: 0 }
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(wrapRef.current, {
          yPercent: -100,
          duration: 0.9,
          ease: 'power4.inOut',
          delay: 0.15,
          onComplete: onDone,
        })
      },
    })
    tl.to(val, {
      n: 100,
      duration: 2.1,
      ease: 'power2.inOut',
      onUpdate: () => setCount(Math.floor(val.n)),
    })
    tl.fromTo(
      barRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 2.1, ease: 'power2.inOut' },
      0
    )
  }, [onDone])

  return (
    <div ref={wrapRef} className="preloader">
      <div className="preloader-top">
        <span>Fintech</span>
        <span>{count}%</span>
      </div>
      <div className="preloader-bar-track">
        <div ref={barRef} className="preloader-bar" />
      </div>
      <style>{`
        .preloader {
          position: fixed; inset: 0;
          background: #06070a;
          z-index: 10000;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 32px;
        }
        .preloader-top {
          display: flex;
          justify-content: space-between;
          font-family: 'Space Grotesk', sans-serif;
          font-size: 14px;
          letter-spacing: 0.05em;
          color: #f4f6f5;
          margin-bottom: 12px;
        }
        .preloader-bar-track {
          width: 100%;
          height: 1px;
          background: rgba(244,246,245,0.15);
        }
        .preloader-bar {
          height: 1px;
          background: #F55614;
          transform-origin: left;
          transform: scaleX(0);
        }
      `}</style>
    </div>
  )
}
