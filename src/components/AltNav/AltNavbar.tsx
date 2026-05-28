// AltNavbar — fixed navbar after scrolling past hero
// Fixes: real anchor hrefs, CSS hover (no React state), mobile drawer, ARIA roles

import { useState, useEffect, useRef } from 'react'
import { openBookDemo }    from '../BookDemo/BookDemoModal'
import { openContact }     from '../Contact/ContactModal'
import { NAV_LINKS, NAV_DROPDOWNS, MOBILE_NAV_COLS, scrollToSection } from '../../lib/navConfig'
import type { NavKey } from '../../lib/navConfig'

interface Props { visible: boolean }

const BAR_H     = '4.83vw'
const BAR_H_MIN = '60px'

export default function AltNavbar({ visible }: Props) {
  const [active,     setActive]     = useState<NavKey | null>(null)
  const [hidden,     setHidden]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const lastY = useRef(0)

  // Hide navbar on scroll-down, show on scroll-up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > lastY.current && y > 80)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!visible) { setActive(null); setMobileOpen(false) }
  }, [visible])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 769) setMobileOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  if (!visible) return null

  return (
    <div
      className="fixed top-0 left-0 w-full z-50"
      style={{ transform: hidden ? 'translateY(-100%)' : 'translateY(0)', transition: 'transform 0.3s ease' }}
      onMouseLeave={() => setActive(null)}
    >
      {/* ── Main bar ── */}
      <nav
        role="navigation"
        aria-label="Main navigation"
        className="relative w-full"
        style={{
          height: BAR_H, minHeight: BAR_H_MIN,
          backgroundColor: '#000',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        {/* Logo */}
        <div style={{ position:'absolute', left:'8.14vw', top:'50%', transform:'translateY(-50%)', width:'18.11vw', minWidth:'140px', maxWidth:'220px' }}>
          <svg viewBox="0 0 260 48" style={{ width:'100%', height:'auto', display:'block' }} aria-label="LW3 — Accelerating Sustainable Traceability">
            <text x="0" y="40" fontFamily="'D-DIN-Bold','D-DIN',sans-serif" fontSize="46" fill="#ffffff" letterSpacing="-1">LW3</text>
          </svg>
        </div>

        {/* Desktop nav links — hidden on mobile via CSS */}
        <div className="altnav-desktop-links" style={{ position: 'absolute', inset: 0 }}>
          {NAV_LINKS.map(({ key, label, target }) => (
            <a
              key={key}
              href={`#${target}`}
              onMouseEnter={() => setActive(key as NavKey)}
              onClick={e => { e.preventDefault(); scrollToSection(target); setActive(null) }}
              aria-haspopup="true"
              aria-expanded={active === key}
              style={{
                position: 'absolute',
                left: key === 'product' ? '35.43%' : key === 'technology' ? '45.04%' : key === 'regulation' ? '54.86%' : '64.78%',
                bottom: '1.0vw',
                color: 'white',
                borderBottom: active === key ? '1px solid white' : '1px solid transparent',
                paddingBottom: '0.1vw',
                fontFamily: 'D-DINCondensed, D-DIN, sans-serif',
                fontSize: 'clamp(10px, 0.84vw, 16px)',
                whiteSpace: 'nowrap',
                textTransform: 'uppercase',
                textDecoration: 'none',
                letterSpacing: '0.08em',
                transition: 'border-color 0.15s',
              }}
            >
              {label}
            </a>
          ))}

          {/* Book Demo button — CSS hover via class */}
          <button
            onClick={openBookDemo}
            className="lw3-cta-btn"
            aria-label="Book a product demo"
            style={{
              position: 'absolute', right: '8.14vw', top: '50%', transform: 'translateY(-50%)',
              width: '11.02vw', minWidth: '120px', maxWidth: '160px',
              height: '3.1vw', minHeight: '38px',
              fontSize: 'clamp(10px, 0.84vw, 14px)', letterSpacing: '0.08em',
            }}
          >
            BOOK A DEMO
          </button>
        </div>

        {/* Mobile hamburger — shown on mobile via CSS */}
        <button
          className="altnav-mobile-menu"
          onClick={() => setMobileOpen(v => !v)}
          aria-label={mobileOpen ? 'Close menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          style={{
            position: 'absolute', right: '1.5rem', top: '50%', transform: 'translateY(-50%)',
            background: 'none', border: 'none', cursor: 'pointer', padding: '8px',
            flexDirection: 'column', gap: '5px', alignItems: 'flex-end',
          }}
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: 'block', height: '1.5px', background: '#fff', borderRadius: '1px',
              width: i === 1 ? (mobileOpen ? '0' : '16px') : '22px',
              transform: mobileOpen ? (i === 0 ? 'translateY(6.5px) rotate(45deg)' : i === 2 ? 'translateY(-6.5px) rotate(-45deg)' : 'none') : 'none',
              transition: 'all 0.25s',
            }} />
          ))}
        </button>
      </nav>

      {/* ── Desktop dropdown panel ── */}
      {active && (
        <div
          role="menu"
          aria-label={`${active} submenu`}
          className="altnav-desktop-links absolute flex flex-col"
          style={{
            left: active === 'product' ? '35.43%'
                : active === 'technology' ? '45.04%'
                : active === 'regulation' ? '54.86%' : '64.78%',
            top: BAR_H,
            backgroundColor: '#000',
            border: '1px solid rgba(255,255,255,0.18)',
            padding: '0.7vw 1vw',
            gap: '0.4vw',
            minWidth: '180px',
          }}
        >
          {NAV_DROPDOWNS[active].map(({ label, target }) => (
            <a
              key={label}
              href={target && target !== 'contact' ? `#${target}` : '#'}
              role="menuitem"
              onClick={e => {
                e.preventDefault()
                setActive(null)
                if (target === null) openBookDemo()
                else if (target === 'contact') openContact()
                else scrollToSection(target)
              }}
              style={{
                fontFamily: 'D-DINCondensed, D-DIN, sans-serif',
                fontSize: 'clamp(10px, 0.74vw, 13px)',
                whiteSpace: 'nowrap', lineHeight: 1.4,
                color: 'white', textDecoration: 'none',
                letterSpacing: '0.06em', textTransform: 'capitalize',
                opacity: 0.85, transition: 'opacity 0.15s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '0.85')}
            >
              {label}
            </a>
          ))}
        </div>
      )}

      {/* ── Mobile drawer ── */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          style={{
            background: 'rgba(0,0,0,0.97)',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            padding: '1rem 1.5rem',
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem 2rem',
          }}
        >
          {MOBILE_NAV_COLS.map(col => (
            <div key={col.title}>
              <p style={{ fontFamily: "'D-DINCondensed-Bold', sans-serif", fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#fff', marginBottom: '0.5rem' }}>
                {col.title}
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {col.links.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.target === 'contact' ? '#contact' : `#${link.target}`}
                      style={{ fontFamily: "'D-DINCondensed', sans-serif", fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', textDecoration: 'none', display: 'block' }}
                      onClick={e => {
                        e.preventDefault()
                        setMobileOpen(false)
                        if (link.target === 'contact') openContact()
                        else scrollToSection(link.target)
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div style={{ gridColumn: '1 / -1' }}>
            <button
              onClick={() => { setMobileOpen(false); openBookDemo() }}
              className="lw3-cta-btn"
              style={{ width: '100%', padding: '12px', fontSize: '12px', letterSpacing: '0.1em' }}
            >
              Book a Demo
            </button>
          </div>
        </nav>
      )}
    </div>
  )
}
