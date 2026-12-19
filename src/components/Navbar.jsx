import { useRef } from 'react'
import groupSealIcon from '../assets/Kaivalya Group Seal Icon.png'
import { ENTITIES } from '../data/kaivalyaData'

export default function Navbar({ activeTab, onSelectTab, onOpenInquiry }) {
  const tabRefs = useRef({})

  const handleKeyDown = (event, index) => {
    let nextIndex = null
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % ENTITIES.length
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + ENTITIES.length) % ENTITIES.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = ENTITIES.length - 1

    if (nextIndex !== null) {
      event.preventDefault()
      const next = ENTITIES[nextIndex]
      onSelectTab(next.id)
      tabRefs.current[next.id]?.focus()
    }
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button
          type="button"
          className="brand-mark"
          onClick={() => onSelectTab('group')}
          aria-label="Go to Kaivalya Group overview"
        >
          <img
            src={groupSealIcon}
            alt="Kaivalya Group emblem"
            className="brand-seal-img"
            width="40"
            height="40"
          />
          <span className="brand-text">
            <span className="brand-title">Kaivalya Group</span>
            <span className="brand-subtitle">Odisha &middot; India</span>
          </span>
        </button>

        <nav className="entity-nav" aria-label="Kaivalya Group entities">
          <div role="tablist" aria-label="Group entities" className="entity-tablist">
            {ENTITIES.map((entity, idx) => {
              const isActive = activeTab === entity.id
              return (
                <button
                  key={entity.id}
                  ref={(el) => {
                    tabRefs.current[entity.id] = el
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${entity.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${entity.id}`}
                  tabIndex={isActive ? 0 : -1}
                  className={`entity-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => onSelectTab(entity.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                >
                  <span className="tab-full">{entity.shortLabel === 'Group' ? 'Kaivalya Group' : entity.shortLabel}</span>
                </button>
              )
            })}
          </div>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn-gold-sm"
            onClick={() => onOpenInquiry(activeTab)}
          >
            Inquire
          </button>
        </div>
      </div>

      {/* Dedicated mobile scrollable tab strip */}
      <div className="mobile-tab-strip" role="tablist" aria-label="Switch entity">
        {ENTITIES.map((entity) => {
          const isActive = activeTab === entity.id
          return (
            <button
              key={`mob-${entity.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`mobile-tab ${isActive ? 'is-active' : ''}`}
              onClick={() => onSelectTab(entity.id)}
            >
              {entity.shortLabel === 'Group' ? 'Group' : entity.shortLabel}
            </button>
          )
        })}
      </div>
    </header>
  )
}
