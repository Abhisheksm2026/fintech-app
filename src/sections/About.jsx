import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal.js'

export default function About() {
  const ref = useRef(null)
  useScrollReveal('[data-reveal]', ref)

  return (
    <section className="section about" id="company" ref={ref}>
      <div className="container">

        {/* Top row: eyebrow left, heading spans to right */}
        <div className="about-top" data-reveal>
          <p className="eyebrow">About FINTECH</p>
          <h2 className="about-heading">
            We build the quiet machinery behind modern finance — so the people
            using it never have to think about the machinery at all.
          </h2>
        </div>

        {/* Bottom row: divider line + paragraph + link spread full width */}
        <div className="about-bottom" data-reveal>
          <div className="about-divider" />
          <p className="about-copy">
            Founded by a team out of capital markets and product engineering,
            Fintech exists to remove friction from money: clearer statements,
            faster settlement, fewer surprises. Every screen is designed
            backward from the moment a person needs to make a decision.
          </p>
          <a href="#platform" className="about-link" data-cursor>
            Explore the platform →
          </a>
        </div>

      </div>
      <style>{`
        .about {
          padding: 80px 0;
        }

        /* ── Top row: eyebrow + headline side by side ── */
        .about-top {
          display: grid;
          grid-template-columns: 200px 1fr;
          gap: 40px;
          align-items: start;
          margin-bottom: 48px;
        }

        .about-heading {
          font-size: clamp(26px, 3.6vw, 44px);
          color: var(--text);
          max-width: 100%;
          line-height: 1.12;
          letter-spacing: -0.02em;
        }

        /* ── Bottom row: thin line + paragraph + cta in one row ── */
        .about-bottom {
          display: grid;
          grid-template-columns: 200px 1fr auto;
          gap: 40px;
          align-items: center;
        }

        .about-divider {
          height: 1px;
          background: var(--line-strong);
          width: 100%;
          margin-top: 4px;
        }

        .about-copy {
          font-size: 15px;
          line-height: 1.65;
          color: var(--text-muted);
          max-width: 100%;
        }

        .about-link {
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--accent);
          white-space: nowrap;
          transition: letter-spacing 0.3s ease;
        }
        .about-link:hover {
          letter-spacing: 0.04em;
        }

        @media (max-width: 860px) {
          .about { padding: 60px 0; }
          .about-top {
            grid-template-columns: 1fr;
            gap: 16px;
            margin-bottom: 32px;
          }
          .about-bottom {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .about-divider { display: none; }
        }
      `}</style>
    </section>
  )
}