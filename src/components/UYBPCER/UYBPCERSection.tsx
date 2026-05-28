// UYBPCER — Compliance effort reduction. Replaces uybpcer-nobg.svg (22MB) with coded Sankey SVG.
import React, { useRef, useEffect, useState } from 'react'

const SANKEY_LABEL: React.CSSProperties = { fontFamily:"'D-DINCondensed',sans-serif", fontSize:'clamp(10px,0.63vw,12px)', lineHeight:1.4, color:'#ffffff', position:'absolute' }

// Coded Sankey SVG replacing uybpcer-nobg.svg
function SankeySVG({ visible }: { visible: boolean }) {
  return (
    <svg viewBox="0 0 1905 1064" style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none' }} aria-hidden="true">
      <defs>
        <linearGradient id="shimmer1" gradientUnits="userSpaceOnUse" x1="-100" y1="0" x2="100" y2="0">
          <stop offset="0%" stopColor="white" stopOpacity="0" />
          <stop offset="50%" stopColor="#b0b0b0" stopOpacity="0.5" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* ── LEFT NODES (inputs) ── */}
      <rect x="110" y="450" width="160" height="164" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
      <rect x="110" y="640" width="160" height="120" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
      <rect x="110" y="780" width="160" height="80"  fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />

      {/* ── CENTER NODE (LW3 Platform) ── */}
      <rect x="630" y="395" width="640" height="420" fill="rgba(255,255,255,0.06)" stroke="white" strokeWidth="1.5" />
      <rect x="630" y="395" width="640" height="2" fill="white" />

      {/* ── RIGHT NODES (outputs) ── */}
      <rect x="1590" y="430" width="200" height="230" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
      <rect x="1590" y="680" width="200" height="100" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
      <rect x="1590" y="800" width="200" height="70"  fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />
      <rect x="1590" y="890" width="200" height="50"  fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />

      {/* ── FLOW BANDS left→center ── */}
      {[
        { y1:532, y2:532, tw:164, fw:90, color:0.32 },
        { y1:700, y2:640, tw:120, fw:70, color:0.25 },
        { y1:820, y2:730, tw:80,  fw:45, color:0.18 },
      ].map(({ y1, y2, tw, fw, color }, i) => {
        const x1 = 270, x2 = 630
        const path = `M ${x1} ${y1-tw/2} C ${(x1+x2)/2} ${y1-tw/2}, ${(x1+x2)/2} ${y2-fw/2}, ${x2} ${y2-fw/2} L ${x2} ${y2+fw/2} C ${(x1+x2)/2} ${y2+fw/2}, ${(x1+x2)/2} ${y1+tw/2}, ${x1} ${y1+tw/2} Z`
        return (
          <path key={i} d={path} fill={`rgba(255,255,255,${color})`} stroke="none"
            style={{ strokeDasharray:2000, strokeDashoffset: visible ? 0 : 2000, transition:`stroke-dashoffset 1.8s cubic-bezier(.16,1,.3,1) ${i*0.2}s` }} />
        )
      })}

      {/* ── FLOW BANDS center→right ── */}
      {[
        { y1:545, y2:545, tw:230, fw:200, color:0.28 },
        { y1:720, y2:730, tw:100, fw:80,  color:0.22 },
        { y1:820, y2:835, tw:70,  fw:50,  color:0.15 },
        { y1:905, y2:915, tw:45,  fw:30,  color:0.1  },
      ].map(({ y1, y2, tw, fw, color }, i) => {
        const x1 = 1270, x2 = 1590
        const path = `M ${x1} ${y1-tw/2} C ${(x1+x2)/2} ${y1-tw/2}, ${(x1+x2)/2} ${y2-fw/2}, ${x2} ${y2-fw/2} L ${x2} ${y2+fw/2} C ${(x1+x2)/2} ${y2+fw/2}, ${(x1+x2)/2} ${y1+tw/2}, ${x1} ${y1+tw/2} Z`
        return (
          <path key={i} d={path} fill={`rgba(255,255,255,${color})`} stroke="none"
            style={{ strokeDasharray:2000, strokeDashoffset: visible ? 0 : 2000, transition:`stroke-dashoffset 1.8s cubic-bezier(.16,1,.3,1) ${0.4+i*0.2}s` }} />
        )
      })}

      {/* Top band — gradient replaces webp */}
      <rect x="0" y="0" width="1905" height="398" fill="rgba(10,10,10,0.98)" />
      <line x1="0" y1="398" x2="1905" y2="398" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />

      {/* Top dot grid */}
      {Array.from({ length: 5 }, (_, row) => Array.from({ length: 24 }, (_, col) => (
        <circle key={`${row}-${col}`} cx={40 + col*78} cy={50 + row*70} r="1.5" fill="rgba(255,255,255,0.05)" />
      )))}

      {/* Divider between left panel and right */}
      <line x1="575" y1="0" x2="575" y2="1064" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
    </svg>
  )
}

export default function UYBPCERSection() {
  const svgRef = useRef<SVGSVGElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 769)

  useEffect(() => { const c = () => setIsMobile(window.innerWidth < 769); window.addEventListener('resize',c); return () => window.removeEventListener('resize',c) }, [])
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold:0.1 })
    if (sectionRef.current) obs.observe(sectionRef.current); return () => obs.disconnect()
  }, [])

  // RAF shimmer on gradient
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let x = -200, raf: number
    const tick = () => {
      x = (x + 5) % 2200 - 200
      const g = svgRef.current?.querySelector<SVGLinearGradientElement>('#shimmer1')
      if (g) g.setAttribute('gradientTransform', `translate(${x},0)`)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  if (isMobile) {
    return (
      <section ref={sectionRef} style={{ background:'#000', borderTop:'1px solid #fff', borderBottom:'1px solid #fff', padding:'3rem 1.25rem' }} aria-label="Understand your battery passport compliance effort reduction">
        <p style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'11px', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.5)', marginBottom:'1rem' }}>Compliance Effort Reduction</p>
        <h2 style={{ fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'clamp(1.6rem,8vw,2.5rem)', textTransform:'uppercase', color:'#fff', lineHeight:1.05, marginBottom:'1.5rem' }}>
          Understand Your Battery Passport Compliance Effort Reduction
        </h2>
        <p style={{ fontFamily:"'D-DIN',sans-serif", fontSize:'clamp(0.8rem,3.5vw,1rem)', lineHeight:1.6, color:'rgba(255,255,255,0.8)', marginBottom:'2rem' }}>
          Prioritize the highest-impact reverse logistics workflows, eliminate manual custody handovers, and achieve EPR compliance with measurable, blockchain-verified ROI.
        </p>
        {/* Simple mobile Sankey visual */}
        <svg viewBox="0 0 320 200" style={{ width:'100%', maxWidth:'400px', height:'auto', display:'block', marginBottom:'2rem' }}>
          {[{ x:20, y:60, w:60, h:40, label:'EUBR compliance' }, { x:130, y:40, w:60, h:120, label:'LW3 Platform' }, { x:240, y:55, w:60, h:90, label:'Handle time' }].map(({ x, y, w, h, label }, i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height={h} fill="rgba(255,255,255,0.08)" stroke={i===1?'white':'rgba(255,255,255,0.35)'} strokeWidth={i===1?1.5:1} />
              <text x={x+w/2} y={y+h+14} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="'D-DINCondensed',sans-serif">{label}</text>
            </g>
          ))}
          <path d="M80 80 C105 80 105 100 130 100" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="12" />
          <path d="M80 90 C105 90 105 110 130 110" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="8" />
          <path d="M190 100 C215 100 215 90 240 90" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="12" />
          <path d="M190 115 C215 115 215 130 240 130" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="6" />
        </svg>
        {/* Labels */}
        {['For EUBR compliance', 'Battery passport platform', 'Handle time', 'Identification and basic information', 'Performance and durability data', 'Material composition and sourcing', 'Carbon footprint calculation', 'Traceability'].map((l, i) => (
          <p key={i} style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'12px', color:'rgba(255,255,255,0.6)', lineHeight:1.6, margin:0, paddingLeft: i > 2 ? '1rem' : 0 }}>
            {i > 2 ? '· ' : ''}{l}
          </p>
        ))}
      </section>
    )
  }

  return (
    <section ref={sectionRef} className="relative w-full" style={{ aspectRatio:'1905 / 1064', background:'#000000' }} aria-label="Understand your battery passport compliance effort reduction">
      <SankeySVG visible={visible} />
      <svg ref={svgRef} viewBox="0 0 1905 1064" style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none' }} aria-hidden="true">
        <defs>
          <linearGradient id="shimmer1" gradientUnits="userSpaceOnUse" x1="-100" y1="0" x2="100" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="50%" stopColor="#b0b0b0" stopOpacity="0.5" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Shimmer paths */}
        <path d="M149 690 C335 689 440 664 626 663" stroke="url(#shimmer1)" strokeWidth="400" fill="none" />
        <path d="M631 462 L1108 462 L1108 775 L631 775 Z" fill="url(#shimmer1)" opacity="0.3" />
        <path d="M1115 609 C1302 609 1406 609 1592 609" stroke="url(#shimmer1)" strokeWidth="167" fill="none" />
        <path d="M1115 748 C1302 748 1406 809 1592 809" stroke="url(#shimmer1)" strokeWidth="17" fill="none" />
      </svg>

      {/* Heading */}
      <div className="absolute" style={{ left:'8.14%', top:'4.61%', maxWidth:'38.58%', fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'var(--fs-hero-h1)', lineHeight:1.05, color:'#ffffff', textTransform:'uppercase', letterSpacing:'0.01em' }}>
        understand your battery passport compliance effort reduction
      </div>
      {/* Description */}
      <p className="absolute" style={{ left:'55.02%', top:'5.55%', maxWidth:'38.85%', fontFamily:"'D-DIN',sans-serif", fontSize:'var(--fs-body-lg)', lineHeight:1.5, color:'#ffffff', margin:0 }}>
        Prioritize the highest-impact reverse logistics workflows, eliminate manual custody handovers, and achieve EPR compliance with measurable, blockchain-verified ROI.
      </p>
      {/* Sankey labels */}
      <span style={{ ...SANKEY_LABEL, left:'9.29%',  top:'62.46%', color:'#000000' }}>For EUBR compliance</span>
      <span style={{ ...SANKEY_LABEL, left:'33.91%', top:'57.80%', color:'#000000' }}>Battery passport platform</span>
      <span style={{ ...SANKEY_LABEL, left:'59.99%', top:'51.22%', color:'#000000' }}>Handle time</span>
      <span style={{ ...SANKEY_LABEL, left:'84.25%', top:'51.88%', maxWidth:'7.77%' }}>· Identification and basic information<br/>· Performance and durability data<br/>· Material composition and sourcing<br/>· Battery carbon footprint calculation<br/>· Traceability</span>
      <span style={{ ...SANKEY_LABEL, left:'84.25%', top:'67.01%', maxWidth:'8.19%' }}>· Co-pilot<br/>· Vehicle passport readiness<br/>· AI based performance class<br/>· Multi-region interoperability</span>
      <span style={{ ...SANKEY_LABEL, left:'84.67%', top:'75.47%' }}>Post quantum secured smart contracts</span>
      <span style={{ ...SANKEY_LABEL, left:'84.67%', top:'76.88%' }}>Embedded Finance</span>
      <span style={{ ...SANKEY_LABEL, left:'84.67%', top:'78.29%' }}>Agentic AI assistance</span>
      <span style={{ ...SANKEY_LABEL, left:'33.75%', top:'81.77%', maxWidth:'6.51%' }}>Third party compliance<br/>Through accredited, notified<br/>Bodies and auditors in EU</span>
      <span style={{ ...SANKEY_LABEL, left:'59.06%', top:'77.82%' }}>Reverse logistics</span>
    </section>
  )
}
