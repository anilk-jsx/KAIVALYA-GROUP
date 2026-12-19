import {
  ECOSYSTEM_NODES,
  GROUP_LOGO,
  GROUP_PILLARS,
  GROUP_PORTFOLIO,
} from '../data/kaivalyaData'
import {
  ArrowRightIcon,
  CycleIcon,
  LayersIcon,
  MapPinIcon,
  ShieldIcon,
  SparkleIcon,
} from './Icons'

const PILLAR_ICONS = [SparkleIcon, ShieldIcon, LayersIcon, CycleIcon]

export default function GroupTab({ onSelectTab, onOpenInquiry }) {
  return (
    <div id="panel-group" role="tabpanel" aria-labelledby="tab-group" className="tab-panel-enter">
      {/* HERO */}
      <section className="hero-band hero-group">
        <div className="hero-bg-glow" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">
              <MapPinIcon size={14} />
              <span>Dandiri, Hindol &middot; Dhenkanal, Odisha</span>
            </p>
            <h1 className="hero-title">
              Where purity, hospitality &amp; digital discipline converge.
            </h1>
            <p className="hero-lead">
              <strong>Kaivalya Group</strong> is an integrated, multi-sector enterprise bringing together
              ethical dairy farming, regenerative agri-products, a 50-room sanctuary resort, and
              compliance-ready enterprise software under one governance standard.
            </p>
            <div className="hero-cta-row">
              <a href="#entities-showcase" className="btn-gold">
                <span>Explore Our Ventures</span>
                <ArrowRightIcon size={16} />
              </a>
              <button
                type="button"
                className="btn-ghost-light"
                onClick={() => onOpenInquiry('group')}
              >
                Partner With Us
              </button>
            </div>
          </div>

          <div className="hero-showcase-card hero-group-card">
            <div className="group-logo-frame" style={{ backgroundColor: GROUP_LOGO.bg }}>
              <img
                src={GROUP_LOGO.src}
                alt={`Kaivalya Group logo — ${GROUP_LOGO.name}`}
                className="group-hero-logo-img"
              />
            </div>
            <div className="lockup-divider" />
            <div className="hero-mini-logos">
              {GROUP_PORTFOLIO.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="mini-entity-tile"
                  onClick={() => onSelectTab(item.id)}
                >
                  <div className={`mini-logo-box bg-${item.logoBg} ${item.fullBleed ? 'is-full' : ''}`}>
                    <img src={item.logo} alt={`${item.name} logo`} />
                  </div>
                  <span>{item.name.replace('Kaivalya ', '')}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="fact-strip">
        <div className="container fact-grid">
          <div className="fact-item">
            <span className="fact-value">4</span>
            <span className="fact-label">Integrated Entities</span>
            <span className="fact-note">Dairy, Agri, Resorts &amp; IT</span>
          </div>
          <div className="fact-item">
            <span className="fact-value">50</span>
            <span className="fact-label">Resort Rooms &amp; Villas</span>
            <span className="fact-note">Dandiri, Hindol, Odisha</span>
          </div>
          <div className="fact-item">
            <span className="fact-value">2,000 L</span>
            <span className="fact-label">Dairy BMC Capacity</span>
            <span className="fact-note">Quality-gated bulk chilling</span>
          </div>
          <div className="fact-item">
            <span className="fact-value">20</span>
            <span className="fact-label">Cloud ERP Modules</span>
            <span className="fact-note">In-house governance stack</span>
          </div>
        </div>
      </section>

      {/* 4 ENTITIES SHOWCASE */}
      <section id="entities-showcase" className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Our Portfolio</p>
            <h2 className="section-title">Four Specialized Entities. One Standard.</h2>
            <p className="section-sub">
              Select any entity below to explore its dedicated profile, operational workflows, products,
              and governance architecture.
            </p>
          </div>

          <div className="portfolio-grid">
            {GROUP_PORTFOLIO.map((entity) => (
              <article key={entity.id} className="portfolio-card">
                <div className={`portfolio-visual bg-${entity.logoBg} ${entity.fullBleed ? 'is-full' : ''}`}>
                  <span className="portfolio-code">{entity.code}</span>
                  <img
                    src={entity.logo}
                    alt={`${entity.name} official logo`}
                    className={`portfolio-logo-img ${entity.fullBleed ? 'is-full' : ''} ${entity.id === 'agri' ? 'is-wide' : ''}`}
                  />
                </div>

                <div className="portfolio-body">
                  <p className="portfolio-category">{entity.category}</p>
                  <h3>{entity.name}</h3>
                  <p className="portfolio-summary">{entity.summary}</p>
                  <div className="chip-row">
                    {entity.highlights.map((h) => (
                      <span key={h} className="chip">
                        {h}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="link-arrow-btn"
                    onClick={() => onSelectTab(entity.id)}
                  >
                    <span>Open {entity.name}</span>
                    <ArrowRightIcon size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CIRCULAR ECOSYSTEM */}
      <section className="section section-tint">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Synergy by Design</p>
            <h2 className="section-title">The Kaivalya Closed-Loop Ecosystem</h2>
            <p className="section-sub">
              Each venture strengthens the others—connecting soil, livestock, clean energy, guest
              hospitality, and enterprise technology into a resilient value cycle.
            </p>
          </div>

          <div className="ecosystem-row">
            {ECOSYSTEM_NODES.map((node, index) => (
              <button
                key={node.id}
                type="button"
                className="ecosystem-card"
                onClick={() => onSelectTab(node.id)}
              >
                <div className="eco-top">
                  <span className="eco-step">{node.step}</span>
                  <span className="eco-role">{node.role}</span>
                </div>
                <h3>{node.title}</h3>
                <p>{node.detail}</p>
                <span className="eco-link">
                  View entity <ArrowRightIcon size={13} />
                </span>
                {index < ECOSYSTEM_NODES.length - 1 && (
                  <span className="eco-connector" aria-hidden="true">
                    &rarr;
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* GOVERNANCE PILLARS */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Group Ethos</p>
            <h2 className="section-title">Built on Operational Discipline &amp; Trust</h2>
            <p className="section-sub">
              Across farms, kitchens, guest rooms, and cloud servers, the same four principles guide
              every decision at Kaivalya Group.
            </p>
          </div>

          <div className="pillars-grid">
            {GROUP_PILLARS.map((pillar, i) => {
              const Icon = PILLAR_ICONS[i % PILLAR_ICONS.length]
              return (
                <article key={pillar.title} className="pillar-card">
                  <div className="pillar-icon">
                    <Icon size={20} />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <p className="eyebrow eyebrow-gold">Work With Kaivalya Group</p>
            <h2>Looking to partner across dairy, agriculture, hospitality, or IT?</h2>
            <p>
              Connect directly with our team in Dandiri, Hindol, Dhenkanal, Odisha for distribution,
              supply, hospitality bookings, or enterprise software consultations.
            </p>
          </div>
          <div className="cta-band-actions">
            <button
              type="button"
              className="btn-gold"
              onClick={() => onOpenInquiry('group')}
            >
              <span>Start a Conversation</span>
              <ArrowRightIcon size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
