import groupSealIcon from '../assets/Kaivalya Group Seal Icon.png'
import { ENTITIES } from '../data/kaivalyaData'
import { ArrowRightIcon, MapPinIcon } from './Icons'

export default function Footer({ onSelectTab, onOpenInquiry, activeTab }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-brand-row">
            <img
              src={groupSealIcon}
              alt="Kaivalya Group emblem"
              className="brand-seal-img brand-seal-footer"
              width="48"
              height="48"
            />
            <div>
              <p className="footer-title">Kaivalya Group</p>
              <p className="footer-sub">Dairy &middot; Agri &middot; Resorts &middot; IT Solutions</p>
            </div>
          </div>
          <p className="footer-desc">
            An integrated Odisha enterprise uniting ethical dairy operations, sustainable agriculture,
            refined sanctuary hospitality, and compliance-ready enterprise software.
          </p>
          <p className="footer-location">
            <MapPinIcon size={15} />
            <span>Dandiri, Hindol, Dhenkanal, Odisha, India</span>
          </p>
        </div>

        <div className="footer-col">
          <h4>Group Entities</h4>
          <ul>
            {ENTITIES.map((entity) => (
              <li key={entity.id}>
                <button
                  type="button"
                  className={`footer-link ${activeTab === entity.id ? 'is-active' : ''}`}
                  onClick={() => onSelectTab(entity.id)}
                >
                  <span>{entity.label}</span>
                  <ArrowRightIcon size={13} />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Connect &amp; Partnerships</h4>
          <p className="footer-note">
            Reach out for dairy distribution, organic fertiliser offtake, resort stays and banquets,
            or enterprise Cloud ERP consultations.
          </p>
          <button
            type="button"
            className="btn-gold-sm footer-cta"
            onClick={() => onOpenInquiry(activeTab)}
          >
            <span>Send an Inquiry</span>
            <ArrowRightIcon size={14} />
          </button>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} Kaivalya Group. All rights reserved.</p>
          <p className="footer-bottom-meta">
            Built with operational transparency &amp; Indian compliance standards
          </p>
        </div>
      </div>
    </footer>
  )
}
