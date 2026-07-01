import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const links = [
  { label: 'Platform', href: '#platform' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Security', href: '#security' },
  { label: 'Company', href: '#company' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const overlayRef = useRef(null)
  const linksRef = useRef([])

  useEffect(() => {
    if (open) {
      gsap.set(overlayRef.current, { display: 'flex' })
      gsap.fromTo(
        overlayRef.current,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'power4.inOut' }
      )
      gsap.fromTo(
        linksRef.current,
        { yPercent: 110 },
        { yPercent: 0, duration: 0.8, stagger: 0.06, ease: 'power3.out', delay: 0.25 }
      )
      document.body.style.overflow = 'hidden'
      window.__lenis?.stop()
    } else {
      gsap.to(overlayRef.current, {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.6,
        ease: 'power4.inOut',
        onComplete: () => gsap.set(overlayRef.current, { display: 'none' }),
      })
      document.body.style.overflow = ''
      window.__lenis?.start()
    }
  }, [open])

  const go = (href) => {
    setOpen(false)
    setTimeout(() => {
      const el = document.querySelector(href)
      if (el) window.__lenis ? window.__lenis.scrollTo(el) : el.scrollIntoView()
    }, 500)
  }

  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a href="#top" className="nav-logo" data-cursor>
            <span className="nav-logo-mark">F</span>
            FINTECH SOLUTIO
          </a>
          <nav className="nav-links-desktop">
            {links.map((l) => (
              <a key={l.label} href={l.href} data-cursor onClick={(e) => { e.preventDefault(); go(l.href) }}>{l.label}</a>
            ))}
          </nav>
          <div className="nav-right">
            <a href="#cta" className="btn btn-primary nav-cta" data-cursor onClick={(e)=>{e.preventDefault(); go('#cta')}}>Open an account</a>
            <button className="nav-burger" data-cursor onClick={() => setOpen(!open)}>
              <span className={`burger ${open ? 'is-open' : ''}`}>
                <i /><i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div ref={overlayRef} className="nav-overlay">
        <div className="container nav-overlay-inner">
          <div className="nav-overlay-links">
            {links.map((l, i) => (
              <div key={l.label} className="reveal-line">
                <a
                  ref={(el) => (linksRef.current[i] = el)}
                  href={l.href}
                  data-cursor
                  onClick={(e) => { e.preventDefault(); go(l.href) }}
                  className="nav-overlay-link"
                >
                  {l.label}
                </a>
              </div>
            ))}
          </div>
          <div className="nav-overlay-meta">
            <p>hello@Fintech.io</p>
            <p>+91 98765 43210</p>
            <p className="dim">Mumbai · Bengaluru · Remote</p>
          </div>
        </div>
      </div>

      <style>{`
        .nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 200;
  padding: 22px 0;

  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  background: transparent;

border-bottom: 1px solid var(--line-strong);
}
        .nav-inner {
          display: flex; align-items: center; justify-content: space-between;
        }
        .nav-logo {
          display: flex; align-items: center; gap: 8px;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 18px;
          letter-spacing: 0.04em;
        }
        .nav-logo-mark {
          width: 26px; height: 26px;
          display: inline-flex; align-items: center; justify-content: center;
          background: var(--accent);
          color: #06070a;
          border-radius: 6px;
          font-size: 14px;
        }
        .nav-links-desktop { display: flex; gap: 36px; }
        .nav-links-desktop a {
          font-size: 14px; color: var(--text-muted); transition: color .3s;
        }
        .nav-links-desktop a:hover { color: var(--text); }
        .nav-right { display: flex; align-items: center; gap: 20px; }
        .nav-cta { padding: 12px 22px; font-size: 13px; }
        @media (max-width: 860px) {
          .nav-links-desktop, .nav-cta { display: none; }
        }
        .nav-burger {
          width: 44px; height: 44px;
          // border-radius: 50%;
          border: 1px solid var(--line-strong);
          background: transparent;
          display: flex; align-items: center; justify-content: center;
        }
        .burger { position: relative; width: 16px; height: 10px; display:block; }
        .burger i {
          position: absolute; left: 0; width: 100%; height: 1px; background: var(--text);
          transition: transform .35s ease, top .35s ease, opacity .3s;
        }
        .burger i:first-child { top: 0; }
        .burger i:last-child { top: 100%; }
        .burger.is-open i:first-child { top: 50%; transform: rotate(45deg); }
        .burger.is-open i:last-child { top: 50%; transform: rotate(-45deg); }

        .nav-overlay {
          position: fixed; inset: 0;
          z-index: 150;
          background: #06070a;
          display: none;
          flex-direction: column;
          justify-content: center;
          clip-path: inset(0% 0% 100% 0%);
        }
        .nav-overlay-inner {
          display: flex; justify-content: space-between; align-items: flex-end;
          flex-wrap: wrap; gap: 60px;
          padding-top: 120px;
        }
        .nav-overlay-links { display: flex; flex-direction: column; gap: 6px; }
        .nav-overlay-link {
          font-family: var(--font-display);
          font-size: clamp(40px, 7vw, 88px);
          font-weight: 600;
          color: var(--text);
          line-height: 1;
          transition: color .3s;
        }
        .nav-overlay-link:hover { color: var(--accent); }
        .nav-overlay-meta { font-family: var(--font-mono); font-size: 14px; color: var(--text-muted); display:flex; flex-direction:column; gap: 8px; padding-bottom: 20px; }
        .nav-overlay-meta .dim { color: var(--text-dim); }
      `}</style>
    </>
  )
}
