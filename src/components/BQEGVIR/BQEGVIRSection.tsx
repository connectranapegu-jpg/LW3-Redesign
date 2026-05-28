// BQEGVIR — Built for the Quantum Era / Globally Validated India-Rooted
// Replaces bqegvir-v14.svg (22MB) with coded inline SVG + animations. Mobile-first.
import { useState, useEffect, useRef } from 'react'

type HoveredZone = 'leftHalf'|'rightHalf'|'sc'|'ag'|'pq'|'cf'|'cirpass'|'cardano'|'gsp'|'indiaEu'|'techBbq'|'forbes'|null

// Animated orbit rings SVG replacing the 22MB bqegvir-v14.svg
function QuantumOrbitSVG({ visible }: { visible: boolean }) {
  return (
    <svg viewBox="0 0 1905 2969" style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none' }} aria-hidden="true">
      <style>{`
        @keyframes orbitDot1 { from { transform: rotate(0deg) translateX(220px) rotate(0deg) } to { transform: rotate(360deg) translateX(220px) rotate(-360deg) } }
        @keyframes orbitDot2 { from { transform: rotate(90deg) translateX(360px) rotate(-90deg) } to { transform: rotate(450deg) translateX(360px) rotate(-450deg) } }
        @keyframes orbitDot3 { from { transform: rotate(180deg) translateX(500px) rotate(-180deg) } to { transform: rotate(540deg) translateX(500px) rotate(-540deg) } }
        @keyframes orbitDot4 { from { transform: rotate(240deg) translateX(220px) rotate(-240deg) } to { transform: rotate(600deg) translateX(220px) rotate(-600deg) } }
        @keyframes orbitDot5 { from { transform: rotate(60deg) translateX(360px) rotate(-60deg) } to { transform: rotate(420deg) translateX(360px) rotate(-420deg) } }
        @keyframes pulseDot { 0%,100%{opacity:0.6;r:8} 50%{opacity:1;r:11} }
        @keyframes glow { 0%,100%{opacity:0.15} 50%{opacity:0.35} }
      `}</style>

      {/* ── TOP HALF — "Built for the Quantum Era" ── */}
      {/* Center of orbit composition: ~952, 740 */}
      <g transform="translate(952, 740)">
        {/* Concentric rings */}
        {[220, 360, 500, 640].map((r, i) => (
          <circle key={i} cx="0" cy="0" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
        ))}
        {/* Core dot */}
        <circle cx="0" cy="0" r="14" fill="white" opacity="0.9" />
        <circle cx="0" cy="0" r="28" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

        {/* Technology spoke lines */}
        {[0, 72, 144, 216, 288].map((angle, i) => {
          const rad = (angle - 90) * Math.PI / 180
          return <line key={i} x1={Math.cos(rad)*28} y1={Math.sin(rad)*28} x2={Math.cos(rad)*640} y2={Math.sin(rad)*640} stroke="rgba(255,255,255,0.06)" strokeWidth="0.6" />
        })}

        {/* Orbit dots on ring 1 */}
        <g style={{ transformOrigin:'0 0', animation: visible ? 'orbitDot1 8s linear infinite' : 'none' }}>
          <circle cx="0" cy="0" r="9" fill="white" opacity="0.8" />
        </g>
        <g style={{ transformOrigin:'0 0', animation: visible ? 'orbitDot4 8s linear infinite' : 'none' }}>
          <circle cx="0" cy="0" r="7" fill="white" opacity="0.55" />
        </g>
        {/* Orbit dots on ring 2 */}
        <g style={{ transformOrigin:'0 0', animation: visible ? 'orbitDot2 13s linear infinite' : 'none' }}>
          <circle cx="0" cy="0" r="10" fill="white" opacity="0.7" />
        </g>
        <g style={{ transformOrigin:'0 0', animation: visible ? 'orbitDot5 13s linear infinite' : 'none' }}>
          <circle cx="0" cy="0" r="8" fill="white" opacity="0.5" />
        </g>
        {/* Orbit dots on ring 3 */}
        <g style={{ transformOrigin:'0 0', animation: visible ? 'orbitDot3 18s linear infinite' : 'none' }}>
          <circle cx="0" cy="0" r="11" fill="white" opacity="0.65" />
        </g>

        {/* Technology labels on rings */}
        {[
          { angle: -30, r: 255, text: 'Phygital Identity (IOT)' },
          { angle: 50,  r: 255, text: 'Near Zero Carbon' },
          { angle: -90, r: 400, text: 'Agentic AI Intelligence' },
          { angle: 30,  r: 400, text: 'PQ Secure Blockchain' },
          { angle: -150,r: 400, text: 'CirPass Interoperable' },
          { angle: 150, r: 560, text: 'DPIIT Recognised' },
          { angle: -60, r: 560, text: 'Algorand Network' },
          { angle: 90,  r: 560, text: 'EU DPP Ready' },
        ].map(({ angle, r, text }, i) => {
          const rad = (angle) * Math.PI / 180
          return (
            <text key={i} x={Math.cos(rad)*r} y={Math.sin(rad)*r} textAnchor="middle" dominantBaseline="middle"
              fill="rgba(255,255,255,0.55)" fontSize="16" fontFamily="'D-DINCondensed','D-DIN',sans-serif" letterSpacing="1">{text}</text>
          )
        })}
      </g>

      {/* Award dots at outer positions */}
      {[
        { cx:285,  cy:720,  label:'TechBBQ' },
        { cx:1620, cy:720,  label:'Forbes India' },
        { cx:285,  cy:1480, label:'GSP Programme' },
        { cx:1620, cy:1480, label:'India-EU Summit' },
        { cx:952,  cy:1750, label:'Cardano Foundation' },
        { cx:380,  cy:2200, label:'CIRPASS EU' },
        { cx:1524, cy:2200, label:'T-Hub Hyderabad' },
      ].map(({ cx, cy, label }, i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="18" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" style={{ animation: visible ? `pulseDot ${2+i*0.4}s ease-in-out infinite` : 'none' }} />
          <circle cx={cx} cy={cy} r="6"  fill="white" opacity="0.7" />
          <text x={cx} y={cy+35} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="14" fontFamily="'D-DINCondensed','D-DIN',sans-serif">{label}</text>
        </g>
      ))}

      {/* Connecting lines from center to award dots */}
      {[
        [952,740, 285,720], [952,740, 1620,720],
        [952,740, 285,1480], [952,740, 1620,1480],
        [952,740, 952,1750],
      ].map(([x1,y1,x2,y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.04)" strokeWidth="0.8" strokeDasharray="8 8" />
      ))}

      {/* ── BOTTOM HALF — "Globally Validated, India-Rooted" ── */}
      {/* India map outline — simple polygon */}
      <g transform="translate(952, 2300)">
        <polygon points="0,-200 120,-150 160,-80 140,20 100,80 60,160 0,220 -60,160 -100,80 -140,20 -160,-80 -120,-150"
          fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" />
        <circle cx="0" cy="0" r="12" fill="white" opacity="0.8" />
        <circle cx="0" cy="0" r="35" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
        <circle cx="0" cy="0" r="70" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
        {/* EU connection arc */}
        <path d="M 0 -200 C -200 -350 -600 -200 -700 0" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="12 8" />
        <circle cx="-700" cy="0" r="10" fill="white" opacity="0.5" />
        <text x="-720" y="-20" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="18" fontFamily="'D-DINCondensed','D-DIN',sans-serif">EU</text>
      </g>

      {/* Border lines top and bottom */}
      <line x1="0" y1="1" x2="1905" y2="1" stroke="white" strokeWidth="1" />
      <line x1="0" y1="2968" x2="1905" y2="2968" stroke="white" strokeWidth="1" />
    </svg>
  )
}

export default function BQEGVIRSection() {
  const [hovered, setHovered] = useState<HoveredZone>(null)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 769)
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => { const c = () => setIsMobile(window.innerWidth < 769); window.addEventListener('resize',c); return () => window.removeEventListener('resize',c) }, [])
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold:0.05 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const h = (zone: HoveredZone) => ({ onMouseEnter: () => setHovered(zone), onMouseLeave: () => setHovered(null) })

  if (isMobile) {
    return (
      <section ref={ref} style={{ background:'#000', borderTop:'1px solid #fff', borderBottom:'1px solid #fff', padding:'3rem 1.25rem' }} aria-label="Built for The Quantum Era">
        <div style={{ display:'flex', flexDirection:'column', gap:'0.4rem', marginBottom:'2.5rem' }}>
          <p style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'11px', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.5)', margin:0 }}>Built for the Quantum Era</p>
          <h2 style={{ fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'clamp(1.8rem,9vw,2.8rem)', textTransform:'uppercase', color:'#fff', lineHeight:1.05, margin:0 }}>Globally Validated,<br/>India-Rooted</h2>
        </div>
        {/* Simple orbit visualization for mobile */}
        <div style={{ display:'flex', justifyContent:'center', marginBottom:'2.5rem' }}>
          <svg viewBox="0 0 300 300" style={{ width:'min(280px, 80vw)', height:'auto' }}>
            {[50,100,150].map((r,i) => <circle key={i} cx="150" cy="150" r={r} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />)}
            <circle cx="150" cy="150" r="12" fill="white" opacity="0.9" />
            {visible && [
              { angle:0,   r:65,  size:7 },
              { angle:120, r:65,  size:6 },
              { angle:240, r:65,  size:7 },
              { angle:60,  r:115, size:8 },
              { angle:200, r:115, size:6 },
            ].map(({ angle, r, size }, i) => {
              const rad = (angle) * Math.PI / 180
              return <circle key={i} cx={150 + Math.cos(rad)*r} cy={150 + Math.sin(rad)*r} r={size} fill="white" opacity="0.6" />
            })}
            {['PQC','AI','IoT'].map((label, i) => {
              const angle = (i * 120 - 90) * Math.PI / 180
              return <text key={label} x={150+Math.cos(angle)*155} y={150+Math.sin(angle)*155} textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="'D-DINCondensed',sans-serif">{label}</text>
            })}
          </svg>
        </div>
        {/* Feature grid */}
        {[
          { label:'Post Quantum Security', sub:'CRYSTALS-Dilithium on Algorand mainnet' },
          { label:'Agentic AI Intelligence', sub:'Multi-agent autonomous compliance' },
          { label:'Near Zero Carbon', sub:'Algorand PoS — carbon negative since 2021' },
          { label:'Phygital Identity', sub:'NFC + QR tamper-evident battery binding' },
          { label:'CirPass Interoperable', sub:'EU DPP Central Registry compatible' },
          { label:'DPIIT Recognised', sub:'Reg. 121125 · T-Hub Hyderabad' },
        ].map(({ label, sub }, i) => (
          <div key={i} style={{ borderTop:'1px solid rgba(255,255,255,0.12)', padding:'1rem 0' }}>
            <p style={{ fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'clamp(0.8rem,3.5vw,1rem)', color:'#fff', margin:'0 0 4px', textTransform:'uppercase' }}>{label}</p>
            <p style={{ fontFamily:"'D-DIN',sans-serif", fontSize:'clamp(0.7rem,3vw,0.85rem)', color:'rgba(255,255,255,0.55)', margin:0, lineHeight:1.5 }}>{sub}</p>
          </div>
        ))}
      </section>
    )
  }

  return (
    <section ref={ref} className="relative w-full" style={{ aspectRatio:'1905 / 2969', borderTop:'1px solid #ffffff', borderBottom:'1px solid #ffffff', background:'#000000' }} aria-label="Built for The Quantum Era">
      {/* Coded orbit SVG */}
      <QuantumOrbitSVG visible={visible} />

      {/* Gradient bands top/bottom */}
      <div aria-hidden="true" style={{ position:'absolute', top:0, left:0, width:'100%', height:'7.04%', zIndex:1, background:'linear-gradient(180deg, rgba(255,255,255,0.04) 0%, transparent 100%)', borderBottom:'1px solid rgba(255,255,255,0.08)' }} />
      <div aria-hidden="true" style={{ position:'absolute', bottom:0, left:0, width:'100%', height:'7.04%', zIndex:1, background:'linear-gradient(0deg, rgba(255,255,255,0.04) 0%, transparent 100%)', borderTop:'1px solid rgba(255,255,255,0.08)' }} />

      {/* "Built for The Quantum Era" */}
      <div className="absolute" style={{ left:'8.35%', top:'1.52%', maxWidth:'46%', fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'var(--fs-hero-h1)', lineHeight:1.05, color:'#ffffff', letterSpacing:'0.01em', zIndex:3 }}>
        Built for The Quantum Era
      </div>
      {/* "Globally validated, India-Rooted" */}
      <div className="absolute" style={{ left:'53.51%', top:'94.34%', maxWidth:'41%', fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'var(--fs-hero-h1)', lineHeight:1.05, color:'#ffffff', letterSpacing:'0.01em', zIndex:3 }}>
        Globally validated, India-Rooted
      </div>

      {/* Text labels */}
      <div className="absolute" style={{ left:'42.68%', top:'13.35%', maxWidth:'5.47%', fontFamily:"'D-DIN',sans-serif", fontSize:'clamp(11px, 1.00vw, 19px)', lineHeight:1.3, color: hovered==='leftHalf' ? '#000000' : '#ffffff', textAlign:'center', pointerEvents:'none', transition:'color 0.25s ease', zIndex:3 }}>Phygital Identity (IOT)</div>
      <div className="absolute" style={{ left:'50.49%', top:'13.35%', maxWidth:'6.78%', fontFamily:"'D-DIN',sans-serif", fontSize:'clamp(11px, 1.00vw, 19px)', lineHeight:1.3, color: hovered==='rightHalf' ? '#000000' : '#ffffff', textAlign:'center', pointerEvents:'none', transition:'color 0.25s ease', zIndex:3 }}>Near Zero Carbon Infrastructure</div>
      <div className="absolute" style={{ left:'22.62%', top:'18.97%', maxWidth:'15.1%', fontFamily:"'D-DIN',sans-serif", fontSize:'clamp(11px, 1.00vw, 19px)', lineHeight:1.3, color: hovered==='ag' ? '#000000' : '#ffffff', pointerEvents:'none', transition:'color 0.25s ease', zIndex:3 }}>Agentic AI Intelligence</div>

      {/* Hover zones */}
      <div {...h('leftHalf')}  style={{ position:'absolute', left:'39%',  top:'10%', width:'14%', height:'15%', zIndex:4, cursor:'default' }} aria-hidden="true" />
      <div {...h('rightHalf')} style={{ position:'absolute', left:'48%',  top:'10%', width:'14%', height:'15%', zIndex:4, cursor:'default' }} aria-hidden="true" />
      <div {...h('ag')}        style={{ position:'absolute', left:'20%',  top:'16%', width:'18%', height:'10%', zIndex:4, cursor:'default' }} aria-hidden="true" />
      <div {...h('pq')}        style={{ position:'absolute', left:'55%',  top:'25%', width:'18%', height:'10%', zIndex:4, cursor:'default' }} aria-hidden="true" />
      <div {...h('sc')}        style={{ position:'absolute', left:'35%',  top:'30%', width:'18%', height:'10%', zIndex:4, cursor:'default' }} aria-hidden="true" />
    </section>
  )
}
