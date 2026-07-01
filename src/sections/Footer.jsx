import { Linkedin, Twitter, Instagram } from 'lucide-react'

const cols = [
  {
    title: 'Platform',
    links: ['Payments', 'Investing', 'Treasury', 'Compliance'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Newsroom', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Security', 'Status', 'Docs', 'Pricing'],
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <h2>
            Let’s build the next<br />chapter of finance.
          </h2>
          <a href="mailto:hello@Fintech.io" className="footer-email" data-cursor>hello@Fintech.io</a>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <span className="footer-logo">Fintech</span>
            <p>Mumbai · Bengaluru · Remote<br />Est. 2021</p>
            <div className="footer-social">
              <a href="#" data-cursor><Linkedin size={18} /></a>
              <a href="#" data-cursor><Twitter size={18} /></a>
              <a href="#" data-cursor><Instagram size={18} /></a>
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title} className="footer-col">
              <span className="footer-col-title">{c.title}</span>
              {c.links.map((l) => (
                <a href="#" key={l} data-cursor>{l}</a>
              ))}
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Fintech Financial Technologies Pvt. Ltd.</span>
          <span>Privacy · Terms · Regulatory disclosures</span>
        </div>
      </div>
      <style>{`
        .footer {
          padding: 110px 0 36px;
          border-top: 1px solid var(--line);
          background: var(--bg-soft);
        }
        .footer-top {
          display: flex; justify-content: space-between; align-items: flex-end;
          flex-wrap: wrap; gap: 24px;
          padding-bottom: 80px;
          border-bottom: 1px solid var(--line);
          margin-bottom: 64px;
        }
        .footer-top h2 { font-size: clamp(28px, 4.6vw, 52px); max-width: 14ch; }
        .footer-email { font-family: var(--font-mono); font-size: 16px; color: var(--accent); }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 80px;
        }
        .footer-brand { display: flex; flex-direction: column; gap: 16px; }
        .footer-logo { font-family: var(--font-display); font-weight: 700; font-size: 20px; }
        .footer-brand p { font-size: 13px; }
        .footer-social { display: flex; gap: 14px; margin-top: 6px; }
        .footer-social a { color: var(--text-muted); transition: color .3s; }
        .footer-social a:hover { color: var(--accent); }
        .footer-col { display: flex; flex-direction: column; gap: 14px; }
        .footer-col-title { font-family: var(--font-mono); font-size: 12px; color: var(--text-dim); text-transform: uppercase; letter-spacing: .06em; margin-bottom: 4px; }
        .footer-col a { font-size: 14px; color: var(--text-muted); transition: color .3s; }
        .footer-col a:hover { color: var(--text); }
        .footer-bottom {
          display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px;
          font-family: var(--font-mono); font-size: 12px; color: var(--text-dim);
        }
        @media (max-width: 860px) {
          .footer-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 540px) {
          .footer-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </footer>
  )
}
