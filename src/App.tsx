import { useState, useRef, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { useScrollSnap } from './hooks/useScrollSnap'
import ErrorBoundary from './components/shared/ErrorBoundary'
import HeroNavSection from './components/HeroNav/HeroNavSection'
import AltNavbar from './components/AltNav/AltNavbar'
import NeedAndRegulationSection from './components/NeedAndRegulation/NeedAndRegulationSection'
import BPAPSection from './components/BPAP/BPAPSection'
import MADPPSection from './components/MADPP/MADPPSection'
import UYBPCERSection from './components/UYBPCER/UYBPCERSection'
import YDNLYCSection from './components/YDNLYC/YDNLYCSection'
import InsightSection from './components/Insight/InsightSection'
import PartnersSection from './components/Partners/PartnersSection'
import BQEGVIRSection from './components/BQEGVIR/BQEGVIRSection'
import BatteryStorySection from './components/BatteryStory/BatteryStorySection'
import FooterSection from './components/Footer/FooterSection'
import BlogPage from './pages/BlogPage'
import BookDemoModal from './components/BookDemo/BookDemoModal'
import ContactModal from './components/Contact/ContactModal'

const SNAP_IDS = [
  'snap-hero',
  'snap-gap',
  'snap-bqegvir', 'snap-bqegvir-2',
  'snap-madpp-0', 'snap-madpp-1', 'snap-madpp-2',
  'snap-uybpcer',
  'snap-ydnlyc',
  'snap-insight',
  'snap-bpap',
  'snap-partners',
  'snap-battery',
  'snap-footer',
]

function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const [altNavVisible, setAltNavVisible] = useState(false)
  const location = useLocation()

  const [isMobile, setIsMobile] = useState(window.innerWidth < 769)
  useEffect(() => {
    const c = () => setIsMobile(window.innerWidth < 769)
    window.addEventListener('resize', c)
    return () => window.removeEventListener('resize', c)
  }, [])
  useScrollSnap(isMobile ? [] : SNAP_IDS)

  // Jump to section when navigating back from blog pages
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo
    if (target) {
      const el = document.getElementById(target)
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setAltNavVisible(!entry.isIntersecting),
      { threshold: 0 }
    )
    if (heroRef.current) observer.observe(heroRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-black text-white">
      <AltNavbar visible={altNavVisible} />
      <main id="main-content">
        <div id="snap-hero" ref={heroRef}>
          <ErrorBoundary><HeroNavSection /></ErrorBoundary>
        </div>
        <div id="snap-gap">
          <ErrorBoundary><NeedAndRegulationSection /></ErrorBoundary>
        </div>
        <div id="snap-bqegvir" style={{ position: 'relative' }}>
          <ErrorBoundary><BQEGVIRSection /></ErrorBoundary>
          <div id="snap-bqegvir-2" style={{ position: 'absolute', top: '58%' }} />
        </div>
        <ErrorBoundary><MADPPSection /></ErrorBoundary>
        <div id="snap-uybpcer">
          <ErrorBoundary><UYBPCERSection /></ErrorBoundary>
        </div>
        <div id="snap-ydnlyc">
          <ErrorBoundary><YDNLYCSection /></ErrorBoundary>
        </div>
        <div id="snap-insight">
          <ErrorBoundary><InsightSection /></ErrorBoundary>
        </div>
        <div id="snap-bpap">
          <ErrorBoundary><BPAPSection /></ErrorBoundary>
        </div>
        <div id="snap-partners">
          <ErrorBoundary><PartnersSection /></ErrorBoundary>
        </div>
        <div id="snap-battery">
          <ErrorBoundary><BatteryStorySection /></ErrorBoundary>
        </div>
        <div id="snap-footer">
          <ErrorBoundary><FooterSection /></ErrorBoundary>
        </div>
      </main>
    </div>
  )
}

function App() {
  return (
    <>
      <BookDemoModal />
      <ContactModal />
      <Routes>
        <Route path="/"         element={<HomePage />} />
        <Route path="/blog/:id" element={<BlogPage />} />
      </Routes>
    </>
  )
}

export default App
