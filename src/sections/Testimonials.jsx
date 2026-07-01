import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal.js'

const quotes = [
  {
    text: 'Switching our treasury operations to Fintech cut our reconciliation time from days to minutes.',
    name: 'Anjali Rao',
    role: 'CFO, Veloce Logistics',
  },
  {
    text: 'The clearest fintech dashboard our finance team has used — and the fastest payout rail by far.',
    name: 'Karthik Subramaniam',
    role: 'Founder, Loomstack',
  },
  {
    text: 'Their compliance tooling alone saved us a quarter of audit prep. It just works.',
    name: 'Megha Iyer',
    role: 'Head of Risk, Northbridge Capital',
  },
]

const partners = ['HDFC', 'ICICI', 'NPCI', 'Razorpay', 'Axis', 'Kotak', 'SBI', 'Yes Bank']

export default function Testimonials() {
  const ref = useRef(null)
  useScrollReveal('[data-reveal]', ref)

  return (
    <section className="section testimonials" id="solutions" ref={ref}>
      <div className="container">
        <p className="eyebrow" data-reveal>Trusted by</p>
        <h2 className="testimonials-head" data-reveal>Built alongside the institutions<br />that move real capital.</h2>

        <div className="quote-grid">
          {quotes.map((q, i) => (
            <div className="quote-card" data-reveal key={i}>
              <p className="quote-text">“{q.text}”</p>
              <div className="quote-meta">
                <span className="quote-name">{q.name}</span>
                <span className="quote-role">{q.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="partner-marquee">
        <div className="partner-track">
          {[...partners, ...partners].map((p, i) => (
            <span key={i} className="partner-item">{p}</span>
          ))}
        </div>
      </div>

      <style>{`
        .testimonials-head { font-size: clamp(26px, 3.6vw, 42px); margin: 18px 0 56px; max-width: 24ch; }
        .quote-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        .quote-card {
          background: var(--surface);
          border: 1px solid var(--line);
          // border-radius: 16px;
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 220px;
        }
        .quote-text { font-size: 16px; color: var(--text); line-height: 1.55; }
        .quote-meta { margin-top: 24px; display: flex; flex-direction: column; gap: 2px; }
        .quote-name { font-family: var(--font-display); font-size: 14px; color: var(--text); }
        .quote-role { font-family: var(--font-mono); font-size: 12px; color: var(--text-dim); }
        @media (max-width: 860px) {
          .quote-grid { grid-template-columns: 1fr; }
        }
        .partner-marquee {
          margin-top: 90px;
          border-top: 1px solid var(--line);
          padding-top: 36px;
          overflow: hidden;
          mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
        }
        .partner-track {
          display: flex; gap: 80px;
          animation: partnerScroll 24s linear infinite;
          white-space: nowrap;
        }
        .partner-item {
          font-family: var(--font-display); font-size: 22px; color: var(--text-dim);
          letter-spacing: 0.02em;
        }
        @keyframes partnerScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
