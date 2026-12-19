import { useEffect, useState } from 'react'
import { ENTITIES, INQUIRY_TYPES } from '../data/kaivalyaData'
import { CheckCircleIcon, CloseIcon } from './Icons'

export default function InquiryModal({ isOpen, initialEntity = 'group', onClose }) {
  if (!isOpen) return null
  return <InquiryModalDialog key={initialEntity} initialEntity={initialEntity} onClose={onClose} />
}

function InquiryModalDialog({ initialEntity, onClose }) {
  const [entityId, setEntityId] = useState(initialEntity)
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[initialEntity]?.[0] || '')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [organization, setOrganization] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const handleEntityChange = (nextId) => {
    setEntityId(nextId)
    setInquiryType(INQUIRY_TYPES[nextId]?.[0] || '')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please enter your name, email address, and a brief message.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  const selectedEntity = ENTITIES.find((e) => e.id === entityId) || ENTITIES[0]

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <p className="eyebrow-sm">Direct Desk</p>
            <h2 id="inquiry-modal-title">Connect with Kaivalya Group</h2>
          </div>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Close inquiry dialog">
            <CloseIcon size={20} />
          </button>
        </div>

        {submitted ? (
          <div className="modal-success">
            <div className="success-badge">
              <CheckCircleIcon size={28} />
            </div>
            <h3>Inquiry Recorded</h3>
            <p>
              Thank you, <strong>{name}</strong>. Your message regarding{' '}
              <strong>{selectedEntity.label}</strong> ({inquiryType}) has been captured in this preview.
              Connect a backend or email service before publishing live to dispatch notifications automatically.
            </p>
            <button type="button" className="btn-primary" onClick={onClose}>
              Return to Website
            </button>
          </div>
        ) : (
          <form className="modal-form" onSubmit={handleSubmit} noValidate>
            <div className="form-grid-2">
              <label className="field">
                <span>Entity</span>
                <select value={entityId} onChange={(e) => handleEntityChange(e.target.value)}>
                  {ENTITIES.map((entity) => (
                    <option key={entity.id} value={entity.id}>
                      {entity.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Inquiry Topic</span>
                <select value={inquiryType} onChange={(e) => setInquiryType(e.target.value)}>
                  {(INQUIRY_TYPES[entityId] || []).map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="form-grid-2">
              <label className="field">
                <span>Full Name *</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  required
                />
              </label>

              <label className="field">
                <span>Email Address *</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  required
                />
              </label>
            </div>

            <div className="form-grid-2">
              <label className="field">
                <span>Phone (Optional)</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91"
                />
              </label>

              <label className="field">
                <span>Organization (Optional)</span>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Company or institution"
                />
              </label>
            </div>

            <label className="field">
              <span>Message *</span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Tell us about your requirements for ${selectedEntity.label}...`}
                required
              />
            </label>

            {error && <p className="form-error">{error}</p>}

            <div className="modal-actions">
              <button type="button" className="btn-outline" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Submit Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
