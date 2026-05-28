// Blog page — Fixes: dynamic page title + meta description update

import { useParams, useNavigate } from 'react-router-dom'
import { useLayoutEffect, useEffect } from 'react'
import AltNavbar from '../components/AltNav/AltNavbar'
import Blog1Content from '../components/Blog/Blog1Content'
import Blog2Content from '../components/Blog/Blog2Content'
import Blog3Content from '../components/Blog/Blog3Content'

const BLOG_META: Record<string, { title: string; description: string }> = {
  '1': {
    title: 'Compliant by Design — LW3 Insights',
    description: "How LW3's Battery Passport meets Europe's Twin Regulatory Frontier: EU Battery Regulation and Post-Quantum Cryptography.",
  },
  '2': {
    title: 'Programmable Money Meets the Battery Passport — LW3 Insights',
    description: 'How eRupee and USDC unlock financial traceability and an end-of-life marketplace for battery passports.',
  },
  '3': {
    title: 'The Intelligent Passport — LW3 Insights',
    description: 'How Agentic AI transforms EU Battery Compliance from record-keeping to real-time intelligence.',
  },
}

const BLOG_COMPONENTS: Record<string, React.ComponentType> = {
  '1': Blog1Content,
  '2': Blog2Content,
  '3': Blog3Content,
}

export default function BlogPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const blogId = id ?? '1'
  const BlogContent = BLOG_COMPONENTS[blogId] ?? BLOG_COMPONENTS['1']
  const meta = BLOG_META[blogId] ?? BLOG_META['1']

  // Update document title and meta description per blog
  useEffect(() => {
    const prevTitle = document.title
    document.title = meta.title
    const metaDesc = document.querySelector('meta[name="description"]')
    const prevDesc = metaDesc?.getAttribute('content') ?? ''
    metaDesc?.setAttribute('content', meta.description)
    return () => {
      document.title = prevTitle
      metaDesc?.setAttribute('content', prevDesc)
    }
  }, [meta])

  const handleBack = () => {
    navigate('/', { state: { scrollTo: 'snap-insight' } })
  }

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  return (
    <div style={{ minHeight: '100vh', background: '#000' }}>
      <AltNavbar visible={true} />

      <div style={{ paddingTop: '4.83vw' }}>
        <button
          onClick={handleBack}
          aria-label="Back to insights section"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.4em',
            padding: '1vw 8.14%',
            fontFamily: "'D-DINCondensed', 'D-DIN', sans-serif",
            fontSize: 'clamp(11px, 0.84vw, 14px)',
            color: 'rgba(255,255,255,0.6)', letterSpacing: '0.08em', textTransform: 'uppercase',
            background: 'none', border: 'none', cursor: 'pointer',
          }}
        >
          ← Back
        </button>
      </div>

      <main id="main-content" style={{ padding: '0 8.14% clamp(48px, 6vw, 80px) 8.14%' }}>
        <BlogContent />
      </main>
    </div>
  )
}
