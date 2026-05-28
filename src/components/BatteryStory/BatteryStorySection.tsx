// Battery Story Section — animated SVG battery replaces webp
import React, { useEffect, useRef, useState } from 'react'
import { openBookDemo } from '../BookDemo/BookDemoModal'

function AnimatedBatterySVG({ visible }: { visible: boolean }) {
  return (
    <svg viewBox="0 0 240 360" style={{ width:'100%', height:'100%', display:'block' }} aria-label="Battery lifecycle illustration">
      <style>{`
        @keyframes chargeUp { from{height:0;y:280} to{height:156;y:124} }
        @keyframes arrowOrbit1 { from{transform:rotate(0deg) translateX(120px) rotate(0deg)} to{transform:rotate(360deg) translateX(120px) rotate(-360deg)} }
        @keyframes arrowOrbit2 { from{transform:rotate(180deg) translateX(120px) rotate(-180deg)} to{transform:rotate(540deg) translateX(120px) rotate(-540deg)} }
        @keyframes capBlink { 0%,100%{opacity:0.7} 50%{opacity:1} }
      `}</style>
      {/* Battery body */}
      <rect x="50" y="60" width="140" height="260" rx="8" fill="none" stroke="white" strokeWidth="2" />
      {/* Battery cap */}
      <rect x="95" y="46" width="50" height="18" rx="5" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5"
        style={{ animation: visible ? 'capBlink 2s ease-in-out infinite' : 'none' }} />
      {/* Charge bar fill */}
      <rect x="62" y="124" width="116" height="156" rx="4"
        fill="rgba(255,255,255,0.12)" stroke="none"
        style={{ animation: visible ? 'chargeUp 1.5s cubic-bezier(0.16,1,0.3,1) 0.3s forwards' : 'none', height:0 }} />
      {/* Charge level lines */}
      {[0,1,2,3].map(i => (
        <line key={i} x1="62" y1={280-i*52} x2="178" y2={280-i*52} stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
      ))}
      {/* Capacity text */}
      <text x="120" y="205" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="13" fontFamily="'D-DINCondensed','D-DIN',sans-serif" letterSpacing="1">94.6 kWh</text>
      <text x="120" y="222" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="9"  fontFamily="'D-DINCondensed','D-DIN',sans-serif" letterSpacing="1">NMC 811</text>
      {/* Plus/minus poles */}
      <text x="120" y="52" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="14" fontFamily="'D-DIN',sans-serif">+</text>
      {/* Circular lifecycle arrows — orbit the battery */}
      <g transform="translate(120, 190)">
        <circle cx="0" cy="0" r="120" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        {/* Arrow 1 */}
        <g style={{ transformOrigin:'0 0', animation: visible ? 'arrowOrbit1 6s linear infinite' : 'none' }}>
          <circle cx="0" cy="0" r="7" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
          <path d="M -4 -3 L 0 3 L 4 -3" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" strokeLinecap="round" />
        </g>
        {/* Arrow 2 */}
        <g style={{ transformOrigin:'0 0', animation: visible ? 'arrowOrbit2 6s linear infinite' : 'none' }}>
          <circle cx="0" cy="0" r="7" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
          <path d="M 4 3 L 0 -3 L -4 3" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  )
}

const BOXES = [
  { left:'8.16%',  top:'36.97%', label:'Upstream',   sub:'Supply Chain Due Diligence' },
  { left:'8.16%',  top:'61.52%', label:'Midstream',  sub:'Battery Passport EU Central Registry' },
  { left:'21.86%', top:'61.52%', label:'Downstream', sub:'Refurbishing, Repurposing, Recycling' },
]
const BOX_STYLE: React.CSSProperties = { position:'absolute', width:'13.07%', height:'23.51%', border:'1px solid #ffffff', boxSizing:'border-box', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'0.3vw' }

export default function BatteryStorySection() {
  const [visible, setVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 769)
  const ref = useRef<HTMLElement>(null)
  useEffect(() => { const c = () => setIsMobile(window.innerWidth < 769); window.addEventListener('resize',c); return () => window.removeEventListener('resize',c) }, [])
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold:0.15 })
    if (ref.current) obs.observe(ref.current); return () => obs.disconnect()
  }, [])

  if (isMobile) {
    return (
      <section ref={ref} style={{ background:'#000', borderBottom:'1px solid #fff', padding:'3rem 1.25rem' }} aria-label="Your Batteries Have a Story">
        <h2 style={{ fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'clamp(1.6rem,8vw,2.5rem)', textTransform:'uppercase', color:'#fff', lineHeight:1.1, marginBottom:'2rem' }}>
          Your Batteries Have a Story. Let's Tell It.
        </h2>
        {/* Mobile battery animation */}
        <div style={{ width:'140px', margin:'0 auto 2rem' }}><AnimatedBatterySVG visible={visible} /></div>
        {/* Lifecycle stages */}
        <div style={{ display:'flex', flexDirection:'column', gap:'1px', background:'rgba(255,255,255,0.12)', marginBottom:'2.5rem' }}>
          {[['01','Upstream','Supply Chain Due Diligence'],['02','Midstream','Battery Passport EU Central Registry'],['03','Downstream','Refurbishing, Repurposing, Recycling']].map(([n,label,sub]) => (
            <div key={label} style={{ background:'#000', padding:'1.25rem', display:'flex', gap:'1rem', alignItems:'flex-start' }}>
              <span style={{ fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'clamp(2rem,10vw,3rem)', color:'rgba(255,255,255,0.1)', lineHeight:1, flexShrink:0 }}>{n}</span>
              <div>
                <p style={{ fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'clamp(0.9rem,4vw,1.1rem)', color:'#fff', textTransform:'uppercase', margin:'0 0 4px' }}>{label}</p>
                <p style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'11px', letterSpacing:'0.1em', textTransform:'uppercase', color:'rgba(255,255,255,0.5)', margin:0, lineHeight:1.4 }}>{sub}</p>
              </div>
            </div>
          ))}
        </div>
        <button onClick={openBookDemo} className="lw3-cta-btn" style={{ width:'100%', padding:'16px', fontSize:'12px', letterSpacing:'0.08em', justifyContent:'center', position:'relative' }}>
          Book a Pilot
          <div style={{ position:'absolute', right:'12px', top:'50%', transform:'translateY(-50%)', width:'28px', height:'28px', background:'#000', borderRadius:'3px', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none"><path d="M4 16L16 4M16 4H8M16 4V12" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </button>
      </section>
    )
  }

  return (
    <section ref={ref} className="relative w-full" style={{ aspectRatio:'1905 / 1059', background:'#000000', borderBottom:'1px solid #ffffff' }} aria-label="Your Batteries Have a Story">
      {/* Battery animation SVG */}
      <div style={{ position:'absolute', left:'72.13%', top:'49.29%', width:'18%', height:'44%' }}>
        <AnimatedBatterySVG visible={visible} />
      </div>
      {/* Heading */}
      <h2 className="absolute" style={{ left:'8.14%', top:'4.58%', fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'var(--fs-hero-h1)', lineHeight:1.1, color:'#ffffff', textTransform:'uppercase', letterSpacing:'0.01em', margin:0 }}>
        Your Batteries<br/>Have a Story<br/>Let's Tell It
      </h2>
      {/* Stage boxes */}
      {BOXES.map((box, i) => (
        <div key={i} style={{ ...BOX_STYLE, left:box.left, top:box.top }}>
          <span style={{ fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'clamp(12px,1.26vw,24px)', lineHeight:1.1, color:'#ffffff' }}>{box.label}</span>
          <span style={{ fontFamily:"'D-DIN',sans-serif", fontSize:'clamp(10px,0.68vw,13px)', lineHeight:1.4, color:'#ffffff', textAlign:'center', padding:'0 8%' }}>{box.sub}</span>
        </div>
      ))}
      {/* Book a Pilot CTA */}
      <a href="#book-pilot" onClick={e => { e.preventDefault(); openBookDemo() }} className="lw3-cta-btn filled" aria-label="Book a pilot programme"
        style={{ position:'absolute', left:'8.19%', top:'89.14%', width:'22.99%', height:'6.33%', borderRadius:'0.55vw', paddingLeft:'6.6%', justifyContent:'flex-start', fontSize:'clamp(11px,0.84vw,16px)', letterSpacing:'0.05em', whiteSpace:'nowrap', overflow:'hidden', display:'inline-flex', alignItems:'center' }}>
        Book a Pilot
        <div aria-hidden="true" style={{ position:'absolute', right:'1.15%', top:'50%', transform:'translateY(-50%)', height:'85%', aspectRatio:'1', borderRadius:'0.4vw', background:'#000000', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <svg viewBox="0 0 20 20" style={{ width:'55%', height:'55%' }} fill="none" aria-hidden="true"><path d="M4 16L16 4M16 4H8M16 4V12" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </a>
    </section>
  )
}
