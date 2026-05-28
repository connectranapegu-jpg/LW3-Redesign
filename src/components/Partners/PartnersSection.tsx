// Partners Section — mobile-first, CSS text ticker replacing Carousel frame.svg
import { useState, useEffect } from 'react'

const PARTNERS = ['Algorand Foundation', 'CirPass EU', 'T-Hub Hyderabad', 'DPIIT India', 'Cardano Foundation', 'GSP Programme', 'India-EU StartUp Summit', 'TechBBQ Copenhagen', 'Forbes India 30U30', 'ITU-T Focus Group', 'IIT Guwahati', 'StartUp Assam']

export default function PartnersSection() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 769)
  useEffect(() => { const c = () => setIsMobile(window.innerWidth < 769); window.addEventListener('resize',c); return () => window.removeEventListener('resize',c) }, [])

  const doubled = [...PARTNERS, ...PARTNERS, ...PARTNERS]

  if (isMobile) {
    return (
      <section style={{ background:'#000', borderTop:'1px solid #fff', borderBottom:'1px solid #fff', padding:'2.5rem 0' }} aria-label="Our Partners">
        <p style={{ fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'clamp(1.4rem,7vw,2rem)', textTransform:'uppercase', color:'#fff', padding:'0 1.25rem', marginBottom:'1.5rem' }}>Our Partners</p>
        <div style={{ overflow:'hidden', position:'relative' }}>
          <div className="partners-track" role="list" aria-label="Partner logos">
            {doubled.map((p, i) => (
              <span key={i} role="listitem" style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'clamp(12px,4vw,18px)', letterSpacing:'0.1em', textTransform:'uppercase', color:'rgba(255,255,255,0.55)', whiteSpace:'nowrap', flexShrink:0, padding:'0 4vw', display:'inline-flex', alignItems:'center', height:'100%' }}>
                {p}<span aria-hidden="true" style={{ marginLeft:'4vw', opacity:0.3, fontSize:'0.5em' }}>◆</span>
              </span>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative w-full" style={{ aspectRatio:'1905 / 541', background:'#000000', borderTop:'1px solid #ffffff', borderBottom:'1px solid #ffffff' }} aria-label="Our Partners">
      <div style={{ position:'absolute', left:'8.32%', top:'16.82%', fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'var(--fs-hero-h1)', lineHeight:1.05, color:'#ffffff', textTransform:'uppercase', letterSpacing:'0.01em', zIndex:2, pointerEvents:'none' }}>
        Our Partners
      </div>
      <div style={{ position:'absolute', left:0, right:0, top:'36.97%', height:'36.41%', overflow:'hidden' }}>
        <div className="partners-track" role="list" aria-label="Partner logos">
          {doubled.map((p, i) => (
            <span key={i} role="listitem" style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'clamp(12px,1.68vw,32px)', letterSpacing:'0.15em', textTransform:'uppercase', color:'rgba(255,255,255,0.55)', whiteSpace:'nowrap', flexShrink:0, padding:'0 2.5vw', display:'inline-flex', alignItems:'center', height:'100%' }}>
              {p}<span aria-hidden="true" style={{ marginLeft:'2.5vw', opacity:0.3, fontSize:'0.6em' }}>◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
