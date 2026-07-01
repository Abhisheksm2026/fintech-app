import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import Counter from '../components/Counter.jsx'

const facts = [
  { value: 14200, prefix: '₹', suffix: ' Cr+', label: 'Assets under custody', decimals: 0 },
  { value: 99.99, suffix: '%', label: 'Platform uptime, trailing 12mo', decimals: 2 },
  { value: 2.1, suffix: 'M', label: 'Transactions settled / day', decimals: 1 },
  { value: 340, suffix: 'K+', label: 'Active accounts on Nuvera', decimals: 0 },
]

export default function KeyFacts() {
  const ref = useRef(null)
  useScrollReveal('[data-reveal]', ref)

  return (
    <section className="section keyfacts" ref={ref}>
      <div className="container">
        <div className="keyfacts-head" data-reveal>
          <p className="eyebrow">Key facts</p>
          <h2>A snapshot of scale and reliability.</h2>
        </div>
        <div className="keyfacts-grid">
          {facts.map((f, i) => (
            <div className="fact-card" data-reveal key={i}>
              <div className="fact-value">
                <Counter to={f.value} prefix={f.prefix || ''} suffix={f.suffix || ''} decimals={f.decimals} />
              </div>
              <p className="fact-label">{f.label}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .keyfacts-head { margin-bottom: 64px; }
        .keyfacts-head h2 { font-size: clamp(28px, 4vw, 44px); margin-top: 18px; max-width: 14ch; }
        .keyfacts-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: var(--line);
          border: 1px solid var(--line);
        }
        .fact-card {
          background: var(--bg);
          padding: 40px 28px;
        }
        .fact-value {
          font-family: var(--font-display);
          font-size: clamp(30px, 4vw, 44px);
          color: var(--accent);
          font-weight: 600;
        }
        .fact-label { margin-top: 14px; font-size: 14px; max-width: 20ch; }
        @media (max-width: 860px) {
          .keyfacts-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 540px) {
          .keyfacts-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}
