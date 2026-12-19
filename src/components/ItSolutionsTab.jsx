import {
  IT_ARCHITECTURE_LAYERS,
  IT_CASE_STUDIES,
  IT_GOLIVE_GATES,
  IT_LOGO,
  IT_SERVICES,
} from '../data/kaivalyaData'
import { ArrowRightIcon, CheckCircleIcon, LayersIcon, ShieldIcon } from './Icons'

export default function ItSolutionsTab({ onSelectTab, onOpenInquiry }) {
  return (
    <div id="panel-it" role="tabpanel" aria-labelledby="tab-it" className="tab-panel-enter">
      {/* HERO */}
      <section className="hero-band hero-it">
        <div className="hero-bg-glow" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">
              <LayersIcon size={14} />
              <span>Kaivalya Group &middot; Digital Engineering</span>
            </p>
            <h1 className="hero-title">Kaivalya IT Solutions</h1>
            <p className="hero-lead">
              Enterprise software proven in live operational environments. From our{' '}
              <strong>20-module Cloud Resort PMS/ERP</strong> to the{' '}
              <strong>Kaivalya Dairy Operations Platform</strong>, we engineer compliant, secure,
              maker-checker governed business systems built for real Indian enterprises.
            </p>
            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-gold"
                onClick={() => onOpenInquiry('it')}
              >
                <span>Request ERP Consultation</span>
                <ArrowRightIcon size={16} />
              </button>
              <a href="#it-case-studies" className="btn-ghost-light">
                View Case Studies
              </a>
            </div>
          </div>

          <div className="hero-logo-stage hero-logo-stage--full" style={{ backgroundColor: IT_LOGO.bg }}>
            <img
              src={IT_LOGO.src}
              alt={`Kaivalya IT Solutions official logo — ${IT_LOGO.name}`}
              className="hero-entity-logo--full"
            />
          </div>
        </div>
      </section>

      {/* FACT STRIP */}
      <section className="fact-strip">
        <div className="container fact-grid">
          <div className="fact-item">
            <span className="fact-value">20</span>
            <span className="fact-label">PMS / ERP Modules</span>
            <span className="fact-note">Hospitality production foundation</span>
          </div>
          <div className="fact-item">
            <span className="fact-value">SHA-256</span>
            <span className="fact-label">Document Integrity</span>
            <span className="fact-note">Verified records &amp; legal hold</span>
          </div>
          <div className="fact-item">
            <span className="fact-value">AES-256</span>
            <span className="fact-label">Credential Vault</span>
            <span className="fact-note">Encrypted API secret rotation</span>
          </div>
          <div className="fact-item">
            <span className="fact-value">8 Gates</span>
            <span className="fact-label">Go-Live Readiness</span>
            <span className="fact-note">Disciplined production cutover</span>
          </div>
        </div>
      </section>

      {/* PROVEN CASE STUDIES */}
      <section id="it-case-studies" className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Real-World Proof</p>
            <h2 className="section-title">Flagship Platforms Powering Kaivalya Group</h2>
            <p className="section-sub">
              Every capability we offer external organizations is grounded in the production-grade
              platforms designed for our own hospitality and dairy operations.
            </p>
          </div>

          <div className="portfolio-grid">
            {IT_CASE_STUDIES.map((study) => (
              <article key={study.title} className="case-card">
                <span className="chip chip-soft">{study.badge}</span>
                <h3>{study.title}</h3>
                <p className="case-sub">{study.subtitle}</p>
                <p className="case-summary">{study.summary}</p>
                <ul className="check-list compact">
                  {study.specs.map((spec) => (
                    <li key={spec}>
                      <CheckCircleIcon size={16} />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="link-arrow-btn"
                  onClick={() => onSelectTab(study.targetTab)}
                >
                  <span>{study.ctaLabel}</span>
                  <ArrowRightIcon size={15} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5-LAYER ARCHITECTURE STACK */}
      <section className="section section-tint">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">System Blueprint</p>
            <h2 className="section-title">Layered Enterprise Cloud Architecture</h2>
            <p className="section-sub">
              A single role-based platform uniting operational workflows, back-office accounting,
              maker-checker governance, and encrypted data security.
            </p>
          </div>

          <div className="arch-stack">
            {IT_ARCHITECTURE_LAYERS.map((item, idx) => (
              <div key={item.layer} className="arch-wrap">
                <div className={`arch-layer arch-${item.tone}`}>
                  <div className="arch-meta">
                    <span className="mono-badge">{item.layer}</span>
                    <h3>{item.name}</h3>
                  </div>
                  <p>{item.items}</p>
                </div>
                {idx < IT_ARCHITECTURE_LAYERS.length - 1 && (
                  <div className="arch-arrow" aria-hidden="true">
                    &darr;
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Capabilities</p>
            <h2 className="section-title">Enterprise Engineering Services</h2>
            <p className="section-sub">
              Practical, audit-ready software engineering tailored for growing Indian businesses that
              cannot afford spreadsheet sprawl or compliance gaps.
            </p>
          </div>

          <div className="cards-3">
            {IT_SERVICES.map((service) => (
              <article key={service.title} className="feature-card">
                <div className="service-icon-dot">
                  <ShieldIcon size={17} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8-GATE PRODUCTION READINESS */}
      <section className="section section-dark-split">
        <div className="container">
          <div className="section-head section-head-light">
            <p className="eyebrow eyebrow-gold">Deployment Discipline</p>
            <h2 className="section-title title-light">8 Production Readiness &amp; Go-Live Gates</h2>
            <p className="section-sub sub-light">
              Before any system processes live guest, payroll, tax, or banking data, it passes eight
              documented verification gates.
            </p>
          </div>

          <div className="gates-grid">
            {IT_GOLIVE_GATES.map((gate) => (
              <div key={gate.num} className="gate-card">
                <span className="gate-num">{gate.num}</span>
                <h4>{gate.title}</h4>
                <p>{gate.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <p className="eyebrow eyebrow-gold">Build With Us</p>
            <h2>Need a compliant ERP, hospitality PMS, or operations platform?</h2>
            <p>Talk to Kaivalya IT Solutions about custom development, integrations, or governance automation.</p>
          </div>
          <button
            type="button"
            className="btn-gold"
            onClick={() => onOpenInquiry('it')}
          >
            <span>Schedule a Consultation</span>
            <ArrowRightIcon size={16} />
          </button>
        </div>
      </section>
    </div>
  )
}
