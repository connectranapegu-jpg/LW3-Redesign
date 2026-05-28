// YDNLYC — Your Data Never Leaves Your Control
// Replaces ydnlyc-v2.svg (19MB) with coded inline SVG data security cards
import { useState, useEffect, useRef } from 'react'
import { openBookDemo } from '../BookDemo/BookDemoModal'

// Coded 2×2 grid data sovereignty visualization (replaces ydnlyc-v2.svg)
function DataSovSVG({ visible }: { visible: boolean }) {
  return (
    <svg viewBox="0 0 1905 1064" style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none' }} aria-hidden="true">
      <style>{`
        @keyframes lockBounce { 0%,100%{transform:translateY(0)} 40%{transform:translateY(-4px)} 70%{transform:translateY(2px)} }
        @keyframes shieldPulse { 0%,100%{opacity:0.5;transform:scale(1)} 50%{opacity:1;transform:scale(1.05)} }
        @keyframes dataFlow { from{stroke-dashoffset:60} to{stroke-dashoffset:0} }
        @keyframes orbitKey { from{transform:rotate(0deg) translateX(42px) rotate(0deg)} to{transform:rotate(360deg) translateX(42px) rotate(-360deg)} }
      `}</style>
      {/* Vertical left edge */}
      <line x1="789.5" y1="0" x2="789.5" y2="1064" stroke="white" strokeWidth="1" />
      {/* Grid lines */}
      <line x1="789" y1="146" x2="1905" y2="146"   stroke="white" strokeWidth="1" />
      <line x1="789" y1="532" x2="1905" y2="532"    stroke="white" strokeWidth="0.8" />
      <line x1="1347" y1="146" x2="1347" y2="1064"  stroke="white" strokeWidth="0.8" />

      {/* ── Card 1 (top-left): Encrypted in Transit ── */}
      <g transform="translate(1068, 340)">
        {/* Lock icon */}
        <rect x="-24" y="4"  width="48" height="36" rx="4" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5"
          style={{ animation: visible ? 'lockBounce 2s ease-in-out infinite' : 'none', transformOrigin:'0 22px' }} />
        <path d="M -14 4 A 14 14 0 0 1 14 4" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
        <circle cx="0" cy="22" r="5" fill="rgba(255,255,255,0.7)" />
        {/* Data flow lines */}
        {[-60,-30,0,30,60].map((x, i) => (
          <line key={i} x1={x} y1="70" x2={x} y2="110" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeDasharray="8 6"
            style={{ animation: visible ? `dataFlow 1.5s linear ${i*0.2}s infinite` : 'none' }} />
        ))}
      </g>

      {/* ── Card 2 (top-right): Access Permissions ── */}
      <g transform="translate(1626, 340)">
        {/* Key orbiting a circle */}
        <circle cx="0" cy="0" r="28" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
        <circle cx="0" cy="0" r="45" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
        <circle cx="0" cy="0" r="8"  fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
        <g style={{ transformOrigin:'0 0', animation: visible ? 'orbitKey 4s linear infinite' : 'none' }}>
          {/* Key shape */}
          <circle cx="0" cy="0" r="7"  fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
          <line x1="7" y1="0" x2="22" y2="0" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
          <line x1="18" y1="0" x2="18" y2="5" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
          <line x1="22" y1="0" x2="22" y2="5" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
        </g>
        {/* Permission tiers */}
        {[1,2,3].map(t => <circle key={t} cx={t*22-44} cy="60" r="10" fill="none" stroke={`rgba(255,255,255,${0.2+t*0.15})`} strokeWidth="1" />)}
      </g>

      {/* ── Card 3 (bottom-left): GDPR Compliance ── */}
      <g transform="translate(1068, 798)">
        {/* Shield */}
        <path d="M 0 -50 L 36 -28 L 36 10 C 36 35 18 50 0 58 C -18 50 -36 35 -36 10 L -36 -28 Z"
          fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"
          style={{ animation: visible ? 'shieldPulse 2.5s ease-in-out infinite' : 'none', transformOrigin:'0 4px' }} />
        <text x="0" y="10" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="20" fontFamily="'D-DINCondensed',sans-serif">✓</text>
        {/* Regulation text */}
        {['GDPR','NIS2','EUDR'].map((r, i) => (
          <text key={r} x={i*50 - 50} y="80" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="11" fontFamily="'D-DINCondensed',sans-serif">{r}</text>
        ))}
      </g>

      {/* ── Card 4 (bottom-right): Sovereign Data ── */}
      <g transform="translate(1626, 798)">
        {/* Server stack */}
        {[0,1,2].map(i => (
          <g key={i}>
            <rect x="-50" y={i*26-36} width="100" height="22" rx="3" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            <circle cx="-38" cy={i*26-25} r="4" fill="rgba(255,255,255,0.5)" />
            <circle cx="-28" cy={i*26-25} r="4" fill="rgba(255,255,255,0.3)" />
          </g>
        ))}
        {/* Location pin */}
        <path d="M 0 20 L 0 60" stroke="rgba(255,255,255,0.3)" strokeWidth="1" strokeDasharray="4 3" />
        <circle cx="0" cy="70" r="7" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
        <text x="0" y="74" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="'D-DINCondensed',sans-serif">IN</text>
      </g>

      {/* Card labels */}
      <text x="1068" y="460" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="14" fontFamily="'D-DINCondensed',sans-serif">ENCRYPTED IN TRANSIT &amp; AT REST</text>
      <text x="1626" y="460" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="14" fontFamily="'D-DINCondensed',sans-serif">CONFIGURABLE ACCESS PERMISSIONS</text>
      <text x="1068" y="920" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="14" fontFamily="'D-DINCondensed',sans-serif">GLOBAL PRIVACY COMPLIANCE</text>
      <text x="1626" y="920" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="14" fontFamily="'D-DINCondensed',sans-serif">SOVEREIGN DATA RESIDENCY</text>
    </svg>
  )
}

export default function YDNLYCSection() {
  const [visible, setVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 769)
  const ref = useRef<HTMLElement>(null)
  useEffect(() => { const c = () => setIsMobile(window.innerWidth < 769); window.addEventListener('resize',c); return () => window.removeEventListener('resize',c) }, [])
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold:0.1 })
    if (ref.current) obs.observe(ref.current); return () => obs.disconnect()
  }, [])

  if (isMobile) {
    return (
      <section ref={ref} style={{ background:'#000', borderTop:'1px solid #fff', padding:'3rem 1.25rem' }} aria-label="Your data never leaves your control">
        <h2 style={{ fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'clamp(1.6rem,8vw,2.5rem)', textTransform:'uppercase', color:'#fff', lineHeight:1.05, marginBottom:'1.5rem' }}>
          Your Data Never Leaves Your Control
        </h2>
        {/* Mobile 2×2 grid */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1px', background:'rgba(255,255,255,0.15)', marginBottom:'2rem' }}>
          {[
            { icon:'🔒', label:'Encrypted in Transit & At Rest' },
            { icon:'🔑', label:'Configurable Access Permissions' },
            { icon:'🛡', label:'GDPR · NIS2 · EUDR Compliant' },
            { icon:'📍', label:'Sovereign Data Residency' },
          ].map(({ icon, label }, i) => (
            <div key={i} style={{ background:'#000', padding:'1.5rem 1rem', display:'flex', flexDirection:'column', gap:'0.75rem', alignItems:'center', textAlign:'center' }}>
              <span style={{ fontSize:'28px' }}>{icon}</span>
              <p style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'11px', letterSpacing:'0.1em', textTransform:'uppercase', color:'rgba(255,255,255,0.6)', margin:0, lineHeight:1.4 }}>{label}</p>
            </div>
          ))}
        </div>
        <p style={{ fontFamily:"'D-DIN',sans-serif", fontSize:'clamp(0.8rem,3.5vw,1rem)', lineHeight:1.6, color:'rgba(255,255,255,0.8)', marginBottom:'2rem' }}>
          Encrypted in transit and at rest. Configurable access permissions. Full compliance with global privacy standards — so your team can move fast without cutting corners on security.
        </p>
        <button onClick={openBookDemo} className="lw3-cta-btn" style={{ padding:'14px 28px', fontSize:'12px', letterSpacing:'0.08em' }}>Book a Demo</button>
      </section>
    )
  }

  return (
    <section ref={ref} className="relative w-full" style={{ aspectRatio:'1905 / 1064', borderTop:'1px solid #ffffff', background:'#000000' }} aria-label="Your data never leaves your control">
      <DataSovSVG visible={visible} />
      <div aria-hidden="true" style={{ position:'absolute', left:'41.42%', top:0, width:'1px', height:'100%', background:'#ffffff' }} />
      <h2 className="absolute" style={{ left:'8.14%', top:'8.18%', maxWidth:'25.46%', fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'var(--fs-hero-h1)', lineHeight:1.05, color:'#ffffff', textTransform:'uppercase', letterSpacing:'0.01em', margin:0 }}>
        your data never leaves your control
      </h2>
      <p className="absolute" style={{ left:'8.14%', top:'45.40%', maxWidth:'25.46%', fontFamily:"'D-DIN',sans-serif", fontSize:'var(--fs-body-lg)', lineHeight:1.5, color:'#ffffff', margin:0 }}>
        Encrypted in transit and at rest. Configurable access permissions. Full compliance with global privacy standards — so your team can move fast without cutting corners on security.
      </p>
      <button onClick={openBookDemo} className="lw3-cta-btn" aria-label="Book a demo about data privacy" style={{ position:'absolute', left:'8.14%', top:'84.77%', width:'11.02%', height:'5.55%', fontSize:'var(--fs-body-lg)', letterSpacing:'0.1em', textTransform:'uppercase', border:'2px solid #ffffff' }}>BOOK A DEMO</button>
    </section>
  )
}
