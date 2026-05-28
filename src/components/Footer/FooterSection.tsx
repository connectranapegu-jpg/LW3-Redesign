// Footer section — responsive: proper flow layout on mobile, Figma layout on desktop
// Fixes: clamp() font sizes, mobile layout, real anchor hrefs

import React, { useEffect, useState } from 'react'
import { openContact } from '../Contact/ContactModal'
import { scrollToSection } from '../../lib/navConfig'

const cols = [
  {
    heading: 'Product',
    items: [
      { label: 'Battery Passport',  target: 'snap-bpap'    },
      { label: 'Reverse Logistics', target: 'snap-ydnlyc'  },
      { label: 'Compliance Engine', target: 'snap-uybpcer' },
    ],
  },
  {
    heading: 'Technology',
    items: [
      { label: 'Post-Quantum Blockchain', target: 'snap-madpp-0' },
      { label: 'Agentic AI',              target: 'snap-madpp-0' },
      { label: 'IoT Phygital Layer',      target: 'snap-madpp-1' },
      { label: 'Algorand Network',        target: 'snap-madpp-0' },
    ],
  },
  {
    heading: 'Company',
    items: [
      { label: 'Team',       target: 'snap-partners'  },
      { label: 'Awards',     target: 'snap-bqegvir-2' },
      { label: 'Regulation', target: 'snap-gap'       },
      { label: 'Contact us', target: 'contact'        },
    ],
  },
]

const ITEM_TOPS = ['32.43%', '42.01%', '51.60%', '61.18%']
const COL_LEFTS = ['31.70%', '54.38%', '77.06%']

function FooterLink({ label, target }: { label: string; target: string }) {
  const href = target === 'contact' ? '#contact' : `#${target}`
  return (
    <a
      href={href}
      onClick={e => { e.preventDefault(); if (target === 'contact') openContact(); else scrollToSection(target) }}
      style={{ textDecoration: 'none', color: 'inherit' }}
      onMouseEnter={e => { e.currentTarget.style.textDecoration = 'underline'; e.currentTarget.style.textUnderlineOffset = '3px'; e.currentTarget.style.opacity = '1' }}
      onMouseLeave={e => { e.currentTarget.style.textDecoration = 'none'; e.currentTarget.style.opacity = '0.7' }}
    >
      {label}
    </a>
  )
}

export default function FooterSection() {
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 769)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  if (isMobile) {
    return (
      <footer style={{ background: '#0A0A08', padding: '2.5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <svg viewBox="0 0 260 48" style={{ width:'140px', height:'auto', display:'block' }} aria-label="LW3 — Accelerating Sustainable Traceability">
          <text x="0" y="40" fontFamily="'D-DIN-Bold','D-DIN',sans-serif" fontSize="46" fill="#ffffff" letterSpacing="-1">LW3</text>
        </svg>
        <p style={{ fontFamily: "'D-DIN', sans-serif", fontSize: '13px', lineHeight: 1.6, color: '#ffffff', opacity: 0.75, maxWidth: '280px' }}>
          Accelerating Sustainable Traceability. India's full-stack cryptographic battery passport platform — built for the circular economy.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem 2rem' }}>
          {cols.map(col => (
            <div key={col.heading}>
              <p style={{ fontFamily: "'D-DINCondensed-Bold', sans-serif", fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#ffffff', marginBottom: '0.75rem' }}>
                {col.heading}
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {col.items.map(({ label, target }) => (
                  <li key={label} style={{ fontFamily: "'D-DIN', sans-serif", fontSize: '12px', color: '#ffffff', opacity: 0.7 }}>
                    <FooterLink label={label} target={target} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p style={{ fontFamily: "'D-DIN', sans-serif", fontSize: '11px', lineHeight: 1.6, color: '#ffffff', opacity: 0.45 }}>
          DPIIT Reg. No. 121125 · Guwahati, Assam, India<br />Incubated at T-Hub, Hyderabad
        </p>
      </footer>
    )
  }

  // Desktop layout — original Figma design
  const TEXT_SM: React.CSSProperties = {
    position: 'absolute',
    fontFamily: "'D-DIN', sans-serif",
    fontSize: 'clamp(12px, 0.68vw, 13px)',
    lineHeight: 1.6,
    color: '#ffffff',
  }

  return (
    <footer
      className="relative w-full"
      style={{ aspectRatio: '1905 / 319.21', background: '#0A0A08' }}
    >
      <div style={{ position:'absolute', left:'9.03%', top:'14.72%', width:'10.92%' }}>
        <svg viewBox="0 0 260 48" style={{ width:'100%', height:'auto', display:'block' }} aria-label="LW3 — Accelerating Sustainable Traceability">
          <text x="0" y="40" fontFamily="'D-DIN-Bold','D-DIN',sans-serif" fontSize="46" fill="#ffffff" letterSpacing="-1">LW3</text>
        </svg>
      </div>
      <div style={{ ...TEXT_SM, left: '9.03%', top: '34.93%', maxWidth: '13.02%' }}>
        Accelerating Sustainable Traceability. India's full-stack cryptographic battery
        passport platform — built for the circular economy.
      </div>
      <div style={{ ...TEXT_SM, left: '9.03%', top: '74.93%' }}>
        DPIIT Reg. No. 121125 · Guwahati, Assam, India<br />
        Incubated at T-Hub, Hyderabad
      </div>

      {cols.map((col, ci) => (
        <div key={col.heading}>
          <span style={{
            position: 'absolute', left: COL_LEFTS[ci], top: '20.37%',
            fontFamily: "'D-DINCondensed-Bold', sans-serif",
            fontSize: 'clamp(11px, 0.84vw, 16px)', letterSpacing: '0.18em',
            textTransform: 'uppercase', color: '#ffffff',
          }}>
            {col.heading}
          </span>
          {col.items.map(({ label, target }, j) => (
            <div key={label} style={{ ...TEXT_SM, left: COL_LEFTS[ci], top: ITEM_TOPS[j], opacity: 0.7 }}>
              <FooterLink label={label} target={target} />
            </div>
          ))}
        </div>
      ))}
    </footer>
  )
}
