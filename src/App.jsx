import { useCallback, useEffect, useState } from 'react'
import AgriTab from './components/AgriTab'
import DairyTab from './components/DairyTab'
import Footer from './components/Footer'
import GroupTab from './components/GroupTab'
import InquiryModal from './components/InquiryModal'
import ItSolutionsTab from './components/ItSolutionsTab'
import Navbar from './components/Navbar'
import ResortsTab from './components/ResortsTab'
import { ENTITIES } from './data/kaivalyaData'
import './App.css'

const VALID_TABS = new Set(ENTITIES.map((e) => e.id))

function getInitialTab() {
  if (typeof window === 'undefined') return 'group'
  const hash = window.location.hash.replace('#', '').toLowerCase()
  return VALID_TABS.has(hash) ? hash : 'group'
}

export default function App() {
  const [activeTab, setActiveTab] = useState(getInitialTab)
  const [inquiryOpen, setInquiryOpen] = useState(false)
  const [inquiryEntity, setInquiryEntity] = useState('group')

  const handleSelectTab = useCallback((tabId) => {
    if (!VALID_TABS.has(tabId)) return
    setActiveTab(tabId)
    if (typeof window !== 'undefined') {
      const targetHash = `#${tabId}`
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash)
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  const handleOpenInquiry = useCallback(
    (entityId) => {
      setInquiryEntity(VALID_TABS.has(entityId) ? entityId : activeTab)
      setInquiryOpen(true)
    },
    [activeTab],
  )

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialTab()
      setActiveTab(next)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const current = ENTITIES.find((e) => e.id === activeTab)
    document.title = current
      ? `${current.label} — Kaivalya Group`
      : 'Kaivalya Group'
  }, [activeTab])

  return (
    <div className="app-shell" data-entity={activeTab}>
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenInquiry={handleOpenInquiry}
      />

      <main className="main-content">
        {activeTab === 'group' && (
          <GroupTab onSelectTab={handleSelectTab} onOpenInquiry={handleOpenInquiry} />
        )}
        {activeTab === 'dairy' && (
          <DairyTab onSelectTab={handleSelectTab} onOpenInquiry={handleOpenInquiry} />
        )}
        {activeTab === 'agri' && (
          <AgriTab onSelectTab={handleSelectTab} onOpenInquiry={handleOpenInquiry} />
        )}
        {activeTab === 'resorts' && (
          <ResortsTab onSelectTab={handleSelectTab} onOpenInquiry={handleOpenInquiry} />
        )}
        {activeTab === 'it' && (
          <ItSolutionsTab onSelectTab={handleSelectTab} onOpenInquiry={handleOpenInquiry} />
        )}
      </main>

      <Footer
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenInquiry={handleOpenInquiry}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        initialEntity={inquiryEntity}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  )
}
