import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal.js'

const points = [
  { tag: 'Encryption', text: 'AES-256 at rest, TLS 1.3 in transit, hardware-backed key custody.' },
  { tag: 'Compliance', text: 'RBI, SEBI and PCI-DSS aligned controls audited on a quarterly cycle.' },
  { tag: 'Monitoring', text: 'Real-time anomaly detection across every transaction, every account.' },
  { tag: 'Resilience', text: 'Multi-region failover with a 99.99% uptime commitment, published live.' },
]

export default function Security() {
  const ref = useRef(null)
  useScrollReveal('[data-reveal]', ref)

  return (
    <section className="section security" id="security" ref={ref}>
      <div className="container security-grid">
        <div className="security-left" data-reveal>
          <p className="eyebrow">Security</p>
          <h2>Trust isn’t a feature.<br />It’s the foundation.</h2>
          <p className="security-copy">
            Every layer of Fintech is built assuming it will be tested. We design
            for the failure case first, then build the experience on top of it.
          </p>
        </div>
        <div className="security-list">
          {points.map((p, i) => (
            <div className="security-row" data-reveal key={i}>
              <span className="security-tag">{p.tag}</span>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .security-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 60px;
        }
        .security-left h2 { font-size: clamp(28px, 4vw, 42px); margin: 18px 0 24px; max-width: 14ch; }
        .security-copy { max-width: 36ch; font-size: 15px; }
        .security-list { display: flex; flex-direction: column; }
        .security-row {
          display: grid;
          grid-template-columns: 140px 1fr;
          gap: 24px;
          padding: 26px 0;
          border-top: 1px solid var(--line);
        }
        .security-row:last-child { border-bottom: 1px solid var(--line); }
        .security-tag { font-family: var(--font-mono); font-size: 13px; color: var(--accent); }
        .security-row p { font-size: 15px; max-width: 46ch; }
        @media (max-width: 860px) {
          .security-grid { grid-template-columns: 1fr; gap: 32px; }
          .security-row { grid-template-columns: 1fr; gap: 8px; }
        }
      `}</style>
    </section>
  )
}
