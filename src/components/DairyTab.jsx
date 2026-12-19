import { useState } from 'react'
import dairyLogo from '../assets/Kaivalya Dairy Logo.png'
import {
  DAIRY_COSTING_CHAIN,
  DAIRY_GOVERNANCE_ITEMS,
  DAIRY_KEY_FACTS,
  DAIRY_LIFECYCLE,
  DAIRY_OUTPUTS,
} from '../data/kaivalyaData'
import { ArrowRightIcon, CheckCircleIcon, CycleIcon, ShieldIcon } from './Icons'

export default function DairyTab({ onSelectTab, onOpenInquiry }) {
  const [activeStageId, setActiveStageId] = useState(DAIRY_LIFECYCLE[0].id)
  const activeStage = DAIRY_LIFECYCLE.find((s) => s.id === activeStageId) || DAIRY_LIFECYCLE[0]

  return (
    <div id="panel-dairy" role="tabpanel" aria-labelledby="tab-dairy" className="tab-panel-enter">
      {/* HERO */}
      <section className="hero-band hero-dairy">
        <div className="hero-bg-glow" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">
              <span>Kaivalya Group &middot; Dairy &amp; Biogas</span>
            </p>
            <h1 className="hero-title">Kaivalya Dairy Farms</h1>
            <p className="hero-lead">
              From ear-tagged indigenous Gir cattle and veterinary withdrawal safeguards to a{' '}
              <strong>2,000 L Bulk Milk Chiller</strong>, batch-released packaging, and zero-waste{' '}
              <strong>biogas organic fertiliser</strong>—every litre is traceable, quality-gated, and
              cost-accounted from farm to pack.
            </p>
            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-gold"
                onClick={() => onOpenInquiry('dairy')}
              >
                <span>Supply &amp; Distribution Inquiry</span>
                <ArrowRightIcon size={16} />
              </button>
              <a href="#dairy-lifecycle" className="btn-ghost-light">
                Explore Farm-to-Pack
              </a>
            </div>
          </div>

          <div className="hero-logo-stage bg-navy">
            <div className="logo-stage-ring" aria-hidden="true" />
            <img
              src={dairyLogo}
              alt="Kaivalya Dairy official logo"
              className="hero-entity-logo"
            />
            <p className="logo-stage-caption">Farm &middot; Production &middot; Inventory &middot; Biogas</p>
          </div>
        </div>
      </section>

      {/* KEY FACTS */}
      <section className="fact-strip">
        <div className="container fact-grid">
          {DAIRY_KEY_FACTS.map((fact) => (
            <div key={fact.label} className="fact-item">
              <span className="fact-value">{fact.value}</span>
              <span className="fact-label">{fact.label}</span>
              <span className="fact-note">{fact.note}</span>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE LIFECYCLE EXPLORER */}
      <section id="dairy-lifecycle" className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Integrated Operations</p>
            <h2 className="section-title">Farm-to-Pack Lifecycle &amp; Quality Gates</h2>
            <p className="section-sub">
              Every operational stage—from herd care and milking to cold-chain chilling, packaging, and
              biogas fertiliser—runs on documented controls and hard safety checks.
            </p>
          </div>

          <div className="stage-switcher" role="tablist" aria-label="Dairy lifecycle stages">
            {DAIRY_LIFECYCLE.map((stage) => (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={activeStageId === stage.id}
                className={`stage-pill ${activeStageId === stage.id ? 'is-active' : ''}`}
                onClick={() => setActiveStageId(stage.id)}
              >
                <span className="stage-pill-num">{stage.step}</span>
                <span>{stage.title}</span>
              </button>
            ))}
          </div>

          <div className="stage-detail-card" key={activeStage.id}>
            <div className="stage-detail-left">
              <p className="eyebrow-sm">Stage {activeStage.step}</p>
              <h3>{activeStage.title}</h3>
              <p className="stage-subtitle">{activeStage.subtitle}</p>
              <p className="stage-desc">{activeStage.description}</p>
              <div className="chip-row">
                {activeStage.modules.map((mod) => (
                  <span key={mod} className="chip chip-soft">
                    {mod}
                  </span>
                ))}
              </div>
            </div>

            <div className="stage-detail-right">
              <p className="panel-kicker">
                <ShieldIcon size={16} />
                <span>Documented Safeguards</span>
              </p>
              <ul className="check-list">
                {activeStage.controls.map((ctrl) => (
                  <li key={ctrl}>
                    <CheckCircleIcon size={17} />
                    <span>{ctrl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS & OUTPUTS */}
      <section className="section section-tint">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Portfolio &amp; Outputs</p>
            <h2 className="section-title">Pure Dairy. Circular Value.</h2>
            <p className="section-sub">
              Every accepted litre and farm byproduct is accounted for—yielding clean nutrition for
              consumers and organic soil wealth for agriculture.
            </p>
          </div>

          <div className="cards-3">
            {DAIRY_OUTPUTS.map((item) => (
              <article key={item.title} className="feature-card">
                <p className="eyebrow-sm">{item.tag}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="chip-row">
                  {item.specs.map((spec) => (
                    <span key={spec} className="chip">
                      {spec}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="synergy-banner">
            <div className="synergy-icon">
              <CycleIcon size={22} />
            </div>
            <div className="synergy-copy">
              <h4>Connected to Kaivalya Agri Products</h4>
              <p>
                Wet digestate from our dairy herd is processed into quality-checked dry organic
                fertiliser bags—closing the sustainability loop and enriching fodder and farmland.
              </p>
            </div>
            <button
              type="button"
              className="link-arrow-btn"
              onClick={() => onSelectTab('agri')}
            >
              <span>Visit Agri Products</span>
              <ArrowRightIcon size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* 5-STEP UNIT COSTING */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Cost Transparency</p>
            <h2 className="section-title">How Every Cost Reaches Each Pack</h2>
            <p className="section-sub">
              Unlike opaque bulk dairies, our operations platform tracks real cost accumulation from
              daily farm inputs straight to every finished retail pack.
            </p>
          </div>

          <div className="costing-flow">
            {DAIRY_COSTING_CHAIN.map((item, idx) => (
              <div key={item.step} className="costing-step">
                <span className="costing-num">{item.step}</span>
                <h4>{item.stage}</h4>
                <p>{item.formula}</p>
                {idx < DAIRY_COSTING_CHAIN.length - 1 && (
                  <span className="costing-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                )}
              </div>
            ))}
          </div>
          <p className="footnote-note">
            Note: Actual department electricity meter readings override defaults automatically, and
            missing purchase prices are flagged rather than hidden.
          </p>
        </div>
      </section>

      {/* GOVERNANCE & DIGITAL WORKSPACE */}
      <section className="section section-dark-split">
        <div className="container split-2">
          <div>
            <p className="eyebrow eyebrow-gold">Digital Operations</p>
            <h2 className="section-title title-light">
              Managed on the Kaivalya Dairy Operations Platform
            </h2>
            <p className="section-sub sub-light">
              Private role-controlled operations software covering Farm, Milk-to-Market, and Business
              ledgers—engineered for daily traceability, FSSAI compliance, and clean reconciliation.
            </p>
            <button
              type="button"
              className="btn-gold"
              onClick={() => onSelectTab('it')}
            >
              <span>See Platform Architecture</span>
              <ArrowRightIcon size={16} />
            </button>
          </div>

          <div className="dark-grid-2">
            {DAIRY_GOVERNANCE_ITEMS.map((item) => (
              <div key={item.title} className="dark-tile">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <p className="eyebrow eyebrow-gold">Dairy Partnerships</p>
            <h2>Interested in fresh milk supply, distribution, or biogas organic fertiliser?</h2>
            <p>Reach out to the Kaivalya Dairy Farms team to discuss retail, bulk, or partnership requirements.</p>
          </div>
          <button
            type="button"
            className="btn-gold"
            onClick={() => onOpenInquiry('dairy')}
          >
            <span>Contact Dairy Farms</span>
            <ArrowRightIcon size={16} />
          </button>
        </div>
      </section>
    </div>
  )
}
