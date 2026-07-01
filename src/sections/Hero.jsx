import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import PulseGrid from '../components/PulseGrid.jsx'

export default function Hero() {
  const lineRefs = useRef([])
  const subRef = useRef(null)
  const metaRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 })
    tl.fromTo(
      lineRefs.current,
      { yPercent: 110 },
      { yPercent: 0, duration: 1.1, stagger: 0.1, ease: 'power4.out' }
    )
    tl.fromTo(subRef.current, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8 }, '-=0.5')
    tl.fromTo(metaRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, '-=0.5')
  }, [])

  return (
    <section className="hero" id="top">
      <PulseGrid />
      <div className="hero-vignette" />
      <div className="container hero-inner">
        <p className="eyebrow hero-eyebrow">Licensed · RBI-aligned infrastructure</p>
        <h1 className="hero-title">
          <span className="reveal-line"><span ref={(el) => (lineRefs.current[0] = el)} className="line-el">Building the Software,</span></span>
          <span className="reveal-line"><span ref={(el) => (lineRefs.current[1] = el)} className="line-el">Behind Next-Gen <em>Finance.</em></span></span>
        </h1>
        <div ref={subRef} className="hero-sub">
          <p>
            FINTECH is the operating layer for modern money — investing, payments and
            treasury, built on infrastructure designed to be understood at a glance,
            not just used.
          </p>
          <div className="hero-cta-row">
            <a href="#cta" className="btn btn-primary" data-cursor>Open an account</a>
            <a href="#platform" className="btn btn-ghost" data-cursor>See the platform</a>
          </div>
        </div>
      </div>

      <div ref={metaRef} className="hero-footer container">
        <div className="hero-ticker-wrap">
          <Ticker />
        </div>
        <div className="hero-scroll-cue">
          <span>Scroll</span>
          <i />
        </div>
      </div>

      <style>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding-top: 140px;
          overflow: hidden;
        }
        .pulse-grid-canvas {
          position: absolute; inset: 0;
          width: 100%; height: 100%;
        }
        .hero-vignette {
          position: absolute; inset: 0;
          background: radial-gradient(120% 80% at 50% 0%, rgba(6,7,10,0.2), #06070a 78%);
          pointer-events: none;
        }
        .hero-inner { position: relative; z-index: 2; }
        .hero-eyebrow { margin-bottom: 28px; }
        .hero-title {
          font-size: clamp(30px, 7.4vw, 70px);
          max-width: 16ch;
        }
        .line-el { display: inline-block; }
        .hero-title em { color: var(--accent); font-style: normal; }
        .hero-sub {
          margin-top: 36px;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 40px;
          flex-wrap: wrap;
        }
        .hero-sub p { max-width: 420px; font-size: 16px; }
        .hero-cta-row { display: flex; gap: 14px; flex-wrap: wrap; }
        .hero-footer {
          position: relative; z-index: 2;
          margin-top: 90px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          border-top: 1px solid var(--line);
          padding-top: 22px;
        }
        .hero-ticker-wrap { flex: 1; overflow: hidden; }
        .hero-scroll-cue {
          display: flex; align-items: center; gap: 10px;
          font-family: var(--font-mono); font-size: 12px; color: var(--text-dim);
          letter-spacing: .08em; text-transform: uppercase;
          white-space: nowrap;
        }
        .hero-scroll-cue i {
          width: 1px; height: 28px; background: var(--text-dim);
          position: relative; overflow: hidden; display:block;
        }
        .hero-scroll-cue i::after {
          content: ''; position: absolute; top: -100%; left: 0; width: 100%; height: 100%;
          background: var(--accent);
          animation: scrollcue 1.8s ease-in-out infinite;
        }
        @keyframes scrollcue {
          0% { top: -100%; } 50% { top: 0; } 100% { top: 100%; }
        }
        @media (max-width: 700px) {
          .hero { padding-top: 110px; }
          .hero-footer { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
    </section>
  )
}

const tickerItems = [
  'NIFTY 50  24,812.40  +0.62%',
  'SETTLEMENT  T+0 LIVE',
  'AUM  ₹14,200 Cr',
  'SENSEX  81,355.10  +0.48%',
  'UPTIME  99.992%',
  'PAYOUTS PROCESSED  2.1M / day',
]

function Ticker() {
  return (
    <div className="ticker">
      <div className="ticker-track">
        {[...tickerItems, ...tickerItems].map((t, i) => (
          <span key={i} className="ticker-item">{t}</span>
        ))}
      </div>
      <style>{`
        .ticker { overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
        .ticker-track {
          display: flex; gap: 48px; white-space: nowrap;
          animation: tickerScroll 26s linear infinite;
        }
        .ticker-item {
          font-family: var(--font-mono); font-size: 12px; color: var(--text-dim);
          letter-spacing: .04em;
        }
        @keyframes tickerScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
