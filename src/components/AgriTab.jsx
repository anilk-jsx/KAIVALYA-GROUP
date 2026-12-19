import agriLogo from '../assets/Kaivalya Agri Products Logo.png'
import { AGRI_LOOP_STEPS, AGRI_PILLARS } from '../data/kaivalyaData'
import { ArrowRightIcon, CheckCircleIcon, LeafIcon } from './Icons'

export default function AgriTab({ onSelectTab, onOpenInquiry }) {
  return (
    <div id="panel-agri" role="tabpanel" aria-labelledby="tab-agri" className="tab-panel-enter">
      {/* HERO */}
      <section className="hero-band hero-agri">
        <div className="hero-bg-glow" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">
              <LeafIcon size={14} />
              <span>Kaivalya Group &middot; Sustainable Agriculture</span>
            </p>
            <h1 className="hero-title">Kaivalya Agri Products</h1>
            <p className="hero-lead">
              Cultivating soil vitality and resilient regional value chains in Odisha.{' '}
              <strong>Kaivalya Agri Products</strong> connects regenerative crop inputs, organic biogas
              fertiliser, clean fodder cultivation, and farm-to-market produce within a single
              closed-loop group ecosystem.
            </p>
            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-gold"
                onClick={() => onOpenInquiry('agri')}
              >
                <span>Agri &amp; Offtake Inquiry</span>
                <ArrowRightIcon size={16} />
              </button>
              <a href="#agri-pillars" className="btn-ghost-light">
                Explore Our Focus
              </a>
            </div>
          </div>

          <div className="hero-logo-stage hero-logo-stage--ivory bg-agri-pistachio">
            <img
              src={agriLogo}
              alt="Kaivalya Agri Products official logo"
              className="hero-entity-logo hero-entity-logo--wide"
            />
            <p className="logo-stage-caption caption-dark">Soil Nutrition &middot; Fodder &middot; Produce</p>
          </div>
        </div>
      </section>

      {/* FACT STRIP */}
      <section className="fact-strip">
        <div className="container fact-grid">
          <div className="fact-item">
            <span className="fact-value">Organic</span>
            <span className="fact-label">Biogas Fertiliser Input</span>
            <span className="fact-note">Linked to Kaivalya Dairy digestate</span>
          </div>
          <div className="fact-item">
            <span className="fact-value">Clean</span>
            <span className="fact-label">Fodder Ecosystem</span>
            <span className="fact-note">Green fodder, dry fodder &amp; maize</span>
          </div>
          <div className="fact-item">
            <span className="fact-value">Direct</span>
            <span className="fact-label">Group Synergy</span>
            <span className="fact-note">Serving Dairy &amp; Resort kitchens</span>
          </div>
          <div className="fact-item">
            <span className="fact-value">Odisha</span>
            <span className="fact-label">Agrarian Roots</span>
            <span className="fact-note">Community &amp; regional focus</span>
          </div>
        </div>
      </section>

      {/* CORE PILLARS */}
      <section id="agri-pillars" className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Agricultural Focus</p>
            <h2 className="section-title">Four Pillars of Regenerative Growth</h2>
            <p className="section-sub">
              Our agri division bridges sustainable soil stewardship with reliable feed security and
              quality-conscious regional supply.
            </p>
          </div>

          <div className="portfolio-grid">
            {AGRI_PILLARS.map((pillar) => (
              <article key={pillar.code} className="agri-card">
                <div className="agri-card-head">
                  <span className="mono-badge">{pillar.code}</span>
                  <h3>{pillar.title}</h3>
                </div>
                <p>{pillar.description}</p>
                <ul className="check-list compact">
                  {pillar.points.map((pt) => (
                    <li key={pt}>
                      <CheckCircleIcon size={16} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSED LOOP */}
      <section className="section section-tint">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Circular Agriculture</p>
            <h2 className="section-title">How Dairy &amp; Agri Strengthen Each Other</h2>
            <p className="section-sub">
              By integrating livestock, biogas processing, and cultivation, waste becomes wealth and
              soil fertility compounds year after year.
            </p>
          </div>

          <div className="loop-timeline">
            {AGRI_LOOP_STEPS.map((item, idx) => (
              <div key={item.label} className="loop-step">
                <span className="loop-index">{String(idx + 1).padStart(2, '0')}</span>
                <h4>{item.label}</h4>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="agri-links-row">
            <button type="button" className="btn-outline" onClick={() => onSelectTab('dairy')}>
              Explore Biogas Output in Dairy Farms
            </button>
            <button type="button" className="btn-outline" onClick={() => onSelectTab('resorts')}>
              Explore Dining at Kaivalya Resorts
            </button>
          </div>
        </div>
      </section>

      {/* COMMITMENT NOTE */}
      <section className="section">
        <div className="container">
          <div className="callout-card">
            <div>
              <p className="eyebrow-sm">Expanding Portfolio Notice</p>
              <h3>Growing with Odisha&rsquo;s Farming Ecosystem</h3>
              <p>
                Kaivalya Agri Products continues to formalize product catalogs, regional distribution
                networks, and farmer partnerships alongside our established Dairy Farms and Resorts
                operations. Contact us directly for current seasonal availability, organic fertiliser
                batches, or bulk collaboration inquiries.
              </p>
            </div>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onOpenInquiry('agri')}
            >
              <span>Request Product Info</span>
              <ArrowRightIcon size={15} />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
