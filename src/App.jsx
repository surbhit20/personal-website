import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import OpenSource from './components/OpenSource'
import Writing from './components/Writing'
import About from './components/About'
import Footer from './components/Footer'
import { getSectionFromURL } from './utils/sections'

const SECTION_COMPONENTS = {
  projects: Projects,
  'open-source': OpenSource,
  writing: Writing,
  about: About,
}

export default function App() {
  const [activeTab, setActiveTab] = useState(getSectionFromURL)

  useEffect(() => {
    const onPopState = () => setActiveTab(getSectionFromURL())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (typeof window.gtag !== 'function') return
    window.gtag('event', 'page_view', {
      page_path: window.location.pathname,
      page_title: document.title,
      page_location: window.location.href,
    })
  }, [activeTab])

  function handleTabChange(tab) {
    if (tab === activeTab) return
    setActiveTab(tab)
    window.history.pushState({}, '', `/${tab}`)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const ActiveSection = SECTION_COMPONENTS[activeTab]

  return (
    <>
      <Navbar activeTab={activeTab} onTabChange={handleTabChange} />
      <main className="flex-1 pb-24">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.15 }}
        >
          <ActiveSection />
        </motion.div>
      </main>
      <Footer />
    </>
  )
}
