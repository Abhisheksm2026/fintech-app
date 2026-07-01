import { useRef } from 'react'
import { ArrowUpRight, Wallet, LineChart, ShieldCheck, Landmark } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal.js'

const services = [
  {
    icon: Wallet,
    title: 'Payments infrastructure',
    desc: 'UPI, cards and cross-border rails unified behind a single reconciliation layer, settling in real time.',
  },
  {
    icon: LineChart,
    title: 'Investing & wealth',
    desc: 'Direct market access, model portfolios and tax-aware rebalancing, built on transparent pricing.',
  },
  {
    icon: Landmark,
    title: 'Treasury & lending',
    desc: 'Working-capital lines and yield-bearing accounts priced dynamically against live liquidity data.',
  },
  {
    icon: ShieldCheck,
    title: 'Risk & compliance',
    desc: 'Continuous KYC, transaction monitoring and audit trails designed in from day one, not bolted on.',
  },
]

export default function Platform() {
  const ref = useRef(null)
  useScrollReveal('[data-reveal]', ref)

  return (
    <section className="section platform" id="platform" ref={ref}>
      <div className="container">
        <div className="platform-head" data-reveal>
          <p className="eyebrow">Platform</p>
          <h2>Four systems.<br />One ledger of truth.</h2>
        </div>
        <div className="platform-grid">
          {services.map((s, i) => (
            <ServiceCard key={i} {...s} index={i} />
          ))}
        </div>
      </div>
      <style>{`
        .platform-head h2 { font-size: clamp(28px, 4.2vw, 48px); margin-top: 18px; max-width: 16ch; margin-bottom: 64px; }
        .platform-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1px;
          background: var(--line);
          border: 1px solid var(--line);
        }
        @media (max-width: 760px) {
          .platform-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}

function ServiceCard({ icon: Icon, title, desc, index }) {
  const cardRef = useRef(null)

  const onMove = (e) => {
    const r = cardRef.current.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * 100
    const y = ((e.clientY - r.top) / r.height) * 100
    cardRef.current.style.setProperty('--mx', `${x}%`)
    cardRef.current.style.setProperty('--my', `${y}%`)
  }

  return (
    <div
      className="service-card"
      ref={cardRef}
      onMouseMove={onMove}
      data-reveal
      data-cursor
    >
      <div className="service-glow" />
      <span className="service-index">0{index + 1}</span>
      <Icon size={28} strokeWidth={1.4} className="service-icon" />
      <h3>{title}</h3>
      <p>{desc}</p>
      <ArrowUpRight size={18} className="service-arrow" />
      <style>{`
        .service-card {
          position: relative;
          background: var(--bg);
          padding: 44px 36px;
          overflow: hidden;
          transition: background .4s ease;
        }
        .service-card:hover { background: var(--surface); }
        .service-glow {
          position: absolute; inset: 0;
          background: radial-gradient(circle at var(--mx,50%) var(--my,50%), rgba(245, 86, 20, 0.2), transparent 60%);
          opacity: 0; transition: opacity .4s;
          pointer-events: none;
        }
        .service-card:hover .service-glow { opacity: 1; }
        .service-index {
          font-family: var(--font-mono); font-size: 12px; color: var(--text-dim);
        }
        .service-icon { color: var(--accent); margin: 22px 0 18px; }
        .service-card h3 { font-size: 21px; margin-bottom: 12px; color: var(--text); }
        .service-card p { font-size: 14.5px; max-width: 38ch; }
        .service-arrow {
          position: absolute; top: 40px; right: 36px;
          color: var(--text-dim);
          transition: transform .35s ease, color .35s ease;
        }
        .service-card:hover .service-arrow { transform: translate(4px,-4px); color: var(--accent); }
      `}</style>
    </div>
  )
}
