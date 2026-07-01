import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import gsap from 'gsap'

export default function CTA() {
  const ref = useRef(null)
  const btnRef = useRef(null)
  useScrollReveal('[data-reveal]', ref)

  const onMove = (e) => {
    const r = btnRef.current.getBoundingClientRect()
    const x = e.clientX - (r.left + r.width / 2)
    const y = e.clientY - (r.top + r.height / 2)
    gsap.to(btnRef.current, { x: x * 0.3, y: y * 0.3, duration: 0.4, ease: 'power3.out' })
  }
  const onLeave = () => gsap.to(btnRef.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.4)' })

  return (
    <section className="section cta" id="cta" ref={ref}>
      <div className="container cta-inner">
        <p className="eyebrow" data-reveal>Get started</p>
        <h2 data-reveal>
          Open an account in <span className="hl">under five minutes.</span>
        </h2>
        <p className="cta-sub" data-reveal>
          No paperwork queues, no branch visits. Verified, funded, and trading
          or transacting the same day.
        </p>
        <div className="cta-btn-wrap" data-reveal onMouseMove={onMove} onMouseLeave={onLeave}>
          <a ref={btnRef} href="#top" className="cta-btn" data-cursor>
            Start now <ArrowUpRight size={20} />
          </a>
        </div>
      </div>
      <style>{`
        .cta-inner { text-align: center; display: flex; flex-direction: column; align-items: center; }
        .cta h2 {
          font-size: clamp(34px, 6vw, 64px);
          max-width: 18ch;
          margin: 22px 0 18px;
        }
        .cta h2 .hl { color: var(--accent); }
        .cta-sub { max-width: 44ch; margin-bottom: 56px; }
        .cta-btn-wrap { display: inline-block; }
        .cta-btn {
          display: inline-flex; align-items: center; gap: 12px;
          background: var(--accent); color: #06070a;
          padding: 22px 40px; 
          font-family: var(--font-display); font-weight: 600; font-size: 18px;
        }
      `}</style>
    </section>
  )
}
