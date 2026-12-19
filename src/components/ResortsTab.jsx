import { useState } from 'react'
import resortLogo from '../assets/Kaivalya Resort Logo.png'
import {
  RESORT_APPROVAL_MATRIX,
  RESORT_COMPLIANCE_BADGES,
  RESORT_GUEST_JOURNEY,
  RESORT_KEY_FACTS,
  RESORT_OUTLETS,
  RESORT_PMS_MODULES,
  RESORT_STAYS,
} from '../data/kaivalyaData'
import { ArrowRightIcon, CheckCircleIcon, MapPinIcon, ShieldIcon } from './Icons'

const MODULE_FILTERS = [
  { id: 'all', label: 'All 20 Modules' },
  { id: 'operational', label: 'Operational (8)' },
  { id: 'business', label: 'Business (8)' },
  { id: 'control', label: 'Control & Security (4)' },
]

export default function ResortsTab({ onSelectTab, onOpenInquiry }) {
  const [moduleFilter, setModuleFilter] = useState('all')

  const visibleModules =
    moduleFilter === 'all'
      ? RESORT_PMS_MODULES
      : RESORT_PMS_MODULES.filter((m) => m.layer === moduleFilter)

  return (
    <div id="panel-resorts" role="tabpanel" aria-labelledby="tab-resorts" className="tab-panel-enter">
      {/* HERO */}
      <section className="hero-band hero-resorts">
        <div className="hero-bg-glow" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">
              <MapPinIcon size={14} />
              <span>Dandiri, Hindol, Dhenkanal, Odisha</span>
            </p>
            <h1 className="hero-title">Kaivalya Resorts &amp; Properties</h1>
            <p className="hero-lead">
              A tranquil <strong>50-room sanctuary</strong> uniting Deluxe Rooms, Premium Cottages,
              Pool Villas, curated dining, banquets, and Kaivalya Spa—backed by a{' '}
              <strong>20-module Cloud PMS/ERP</strong> with maker-checker controls and full India
              statutory compliance.
            </p>
            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-gold"
                onClick={() => onOpenInquiry('resorts')}
              >
                <span>Reserve &amp; Event Inquiry</span>
                <ArrowRightIcon size={16} />
              </button>
              <a href="#resort-pms" className="btn-ghost-light">
                Explore Cloud PMS Stack
              </a>
            </div>
          </div>

          <div className="hero-logo-stage bg-forest">
            <div className="logo-stage-ring" aria-hidden="true" />
            <img
              src={resortLogo}
              alt="Kaivalya Resort official logo"
              className="hero-entity-logo"
            />
            <p className="logo-stage-caption">50-Room Sanctuary &middot; Hindol, Odisha</p>
          </div>
        </div>
      </section>

      {/* KEY FACTS */}
      <section className="fact-strip">
        <div className="container fact-grid">
          {RESORT_KEY_FACTS.map((fact) => (
            <div key={fact.label} className="fact-item">
              <span className="fact-value">{fact.value}</span>
              <span className="fact-label">{fact.label}</span>
              <span className="fact-note">{fact.note}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ACCOMMODATIONS */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Accommodations</p>
            <h2 className="section-title">Three Distinct Ways to Stay</h2>
            <p className="section-sub">
              Every room across our 50-key inventory passes dedicated housekeeping cleaning and
              supervisor inspection gates before release to the front desk.
            </p>
          </div>

          <div className="cards-3">
            {RESORT_STAYS.map((stay) => (
              <article key={stay.name} className="feature-card stay-card">
                <p className="eyebrow-sm">{stay.category}</p>
                <h3>{stay.name}</h3>
                <p>{stay.description}</p>
                <ul className="check-list compact">
                  {stay.features.map((f) => (
                    <li key={f}>
                      <CheckCircleIcon size={16} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DINING, EVENTS & WELLNESS */}
      <section className="section section-tint">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Culinary, Events &amp; Wellness</p>
            <h2 className="section-title">Outlets &amp; Experiences</h2>
            <p className="section-sub">
              Seamless hospitality across five dedicated resort spaces—all synchronized with POS,
              recipe control, and guest folio billing.
            </p>
          </div>

          <div className="outlets-grid">
            {RESORT_OUTLETS.map((outlet) => (
              <article key={outlet.name} className="outlet-card">
                <span className="chip chip-soft">{outlet.type}</span>
                <h3>{outlet.name}</h3>
                <p>{outlet.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GUEST-TO-LEDGER PROCESS */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Integrated Operating Sequence</p>
            <h2 className="section-title">End-to-End Guest-to-Ledger Journey</h2>
            <p className="section-sub">
              Every reservation, stay charge, GST tax invoice, and Night Audit closure flows cleanly
              through a single business date.
            </p>
          </div>

          <div className="journey-grid">
            {RESORT_GUEST_JOURNEY.map((step, idx) => (
              <div key={step.step} className="journey-step">
                <span className="journey-num">{step.step}</span>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
                {idx < RESORT_GUEST_JOURNEY.length - 1 && (
                  <span className="journey-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 20-MODULE CLOUD PMS BROWSER */}
      <section id="resort-pms" className="section section-tint">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Operational Excellence</p>
            <h2 className="section-title">20-Module Cloud PMS / ERP Architecture</h2>
            <p className="section-sub">
              Engineered as the digital production foundation of Kaivalya Resort—filter by layer to
              inspect the modules governing every department.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter PMS modules by layer">
            {MODULE_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={moduleFilter === f.id}
                className={`filter-pill ${moduleFilter === f.id ? 'is-active' : ''}`}
                onClick={() => setModuleFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="modules-grid">
            {visibleModules.map((mod) => (
              <article key={mod.num} className="module-card">
                <div className="module-card-top">
                  <span className="mono-badge">{mod.num}</span>
                  <span className={`layer-tag layer-${mod.layer}`}>{mod.layer}</span>
                </div>
                <h4>{mod.name}</h4>
                <p>{mod.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MAKER-CHECKER APPROVAL MATRIX & COMPLIANCE */}
      <section className="section section-dark-split">
        <div className="container split-2">
          <div>
            <p className="eyebrow eyebrow-gold">
              <ShieldIcon size={14} />
              <span>Financial Governance</span>
            </p>
            <h2 className="section-title title-light">
              Common Maker-Checker Approval Framework
            </h2>
            <p className="section-sub sub-light">
              No requester can approve their own transaction. Value bands route automatically across
              departments, retaining identity, timestamp, remarks, and revision history.
            </p>

            <div className="compliance-wrap">
              <p className="panel-kicker light">India &amp; Odisha Statutory Readiness</p>
              <div className="badge-cloud">
                {RESORT_COMPLIANCE_BADGES.map((badge) => (
                  <span key={badge} className="compliance-badge">
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="btn-ghost-light"
              onClick={() => onSelectTab('it')}
            >
              <span>Built by Kaivalya IT Solutions</span>
              <ArrowRightIcon size={15} />
            </button>
          </div>

          <div className="matrix-card">
            <div className="matrix-head">
              <span>Amount Band</span>
              <span>Approval Authority</span>
            </div>
            {RESORT_APPROVAL_MATRIX.map((row) => (
              <div key={row.band} className="matrix-row">
                <div>
                  <strong className="matrix-band">{row.band}</strong>
                  <p className="matrix-note">{row.note}</p>
                </div>
                <span className="matrix-auth">{row.authority}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <p className="eyebrow eyebrow-gold">Plan Your Visit</p>
            <h2>Stays, Destination Weddings, Banquets &amp; Corporate Retreats</h2>
            <p>Connect with Kaivalya Resorts &amp; Properties at Dandiri, Hindol, Dhenkanal, Odisha.</p>
          </div>
          <button
            type="button"
            className="btn-gold"
            onClick={() => onOpenInquiry('resorts')}
          >
            <span>Make a Resort Inquiry</span>
            <ArrowRightIcon size={16} />
          </button>
        </div>
      </section>
    </div>
  )
}
