// MADPP 3-layer scroll section — all SVGs replaced with coded inline SVG
// Mobile-first: stacked layout on mobile, scroll-sticky on desktop
import React, { useState, useEffect, useRef } from 'react'

const LABEL_STYLE: React.CSSProperties = { fontFamily:"'D-DINCondensed',sans-serif", fontSize:'1.05vw', color:'rgba(255,255,255,0.5)', whiteSpace:'nowrap' }
const NUMBER_STYLE: React.CSSProperties = { fontFamily:"'Winter Sans Trial',sans-serif", fontSize:'3.15vw', lineHeight:1, color:'#ffffff' }
const TRIANGLE_STYLE: React.CSSProperties = { width:0, height:0, borderLeft:'0.296vw solid transparent', borderRight:'0.296vw solid transparent', borderBottom:'0.512vw solid #1D9E75', flexShrink:0 }
const BADGE_TEXT_STYLE: React.CSSProperties = { fontFamily:"'D-DINCondensed',sans-serif", fontSize:'0.84vw', color:'#1D9E75', whiteSpace:'nowrap' }

function Capsule({ left, top, width, text }: { left:string; top:string; width:string; text:string }) {
  return (
    <div className="absolute flex items-center" style={{ left, top, width, height:'3.008%', border:'1px solid #1D9E75', borderRadius:'9999px', paddingLeft:'0.754vw', gap:'0.41vw', boxSizing:'border-box' }}>
      <div style={TRIANGLE_STYLE} />
      <span style={BADGE_TEXT_STYLE}>{text}</span>
    </div>
  )
}
function NumberWheel({ value, triggered, style }: { value:string; triggered:boolean; style?: React.CSSProperties }) {
  return (
    <span style={{ overflow:'hidden', display:'inline-block', lineHeight:1 }}>
      <span key={triggered?'in':'out'} style={{ display:'block', ...NUMBER_STYLE, ...style, animation:triggered&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches?'madppWheelIn 1.4s cubic-bezier(0.16,1,0.3,1) forwards':'none', transform:triggered?undefined:'translateY(110%)', opacity:triggered?undefined:0 }}>
        {value}
      </span>
    </span>
  )
}

// ── Coded SVG: MADPP circles panel (replaces madpp-section-v2-nobg.svg) ──
function MADPPCirclesSVG({ triggered }: { triggered: boolean }) {
  return (
    <svg viewBox="0 0 1905 1064" style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none' }} aria-hidden="true">
      <style>{`
        @keyframes circleIn { from{opacity:0;transform:scale(0.85)} to{opacity:1;transform:scale(1)} }
        @keyframes orbitSmall { from{transform:rotate(0deg) translateX(140px) rotate(0deg)} to{transform:rotate(360deg) translateX(140px) rotate(-360deg)} }
        @keyframes orbitMed   { from{transform:rotate(120deg) translateX(235px) rotate(-120deg)} to{transform:rotate(480deg) translateX(235px) rotate(-480deg)} }
        @keyframes orbitLarge { from{transform:rotate(240deg) translateX(330px) rotate(-240deg)} to{transform:rotate(600deg) translateX(330px) rotate(-600deg)} }
      `}</style>
      {/* Vertical divider */}
      <line x1="664.5" y1="0" x2="664.5" y2="1064" stroke="white" strokeWidth="1" />
      {/* Center of circle composition: 73.81% of 1905 = 1406, 50% of 1064 = 532 */}
      <g transform="translate(1406, 532)" style={{ animation: triggered ? 'circleIn 0.8s ease forwards' : 'none', opacity: triggered ? undefined : 0 }}>
        {/* Three concentric rings */}
        <circle cx="0" cy="0" r="140" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
        <circle cx="0" cy="0" r="235" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        <circle cx="0" cy="0" r="330" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        {/* Core */}
        <circle cx="0" cy="0" r="30" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
        {/* Orbit dots */}
        <g style={{ transformOrigin:'0 0', animation: triggered ? 'orbitSmall 5s linear infinite' : 'none' }}><circle r="8" fill="white" opacity="0.8" /></g>
        <g style={{ transformOrigin:'0 0', animation: triggered ? 'orbitMed 9s linear infinite' : 'none' }}><circle r="10" fill="white" opacity="0.65" /></g>
        <g style={{ transformOrigin:'0 0', animation: triggered ? 'orbitLarge 13s linear infinite' : 'none' }}><circle r="12" fill="white" opacity="0.5" /></g>
        {/* Ring labels */}
        <text x="0" y={-155} textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="18" fontFamily="'D-DINCondensed','D-DIN',sans-serif">Post Quantum Security</text>
        <text x="0" y={-250} textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="18" fontFamily="'D-DINCondensed','D-DIN',sans-serif">Agentic AI</text>
        <text x="0" y={-345} textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="18" fontFamily="'D-DINCondensed','D-DIN',sans-serif">Block chain</text>
        {/* 30% circle */}
        <circle cx="-245" cy="205" r="95" fill="rgba(0,0,0,0.3)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
        <text x="-245" y="215" textAnchor="middle" fill="white" fontSize="44" fontFamily="'Winter Sans Trial',sans-serif">30%</text>
        {/* 2.8% circle */}
        <circle cx="120" cy="300" r="50" fill="rgba(0,0,0,0.3)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
        <text x="120" y="308" textAnchor="middle" fill="white" fontSize="18" fontFamily="'Winter Sans Trial',sans-serif">2.8%</text>
      </g>
      {/* Left panel dot grid */}
      {Array.from({ length: 8 }, (_, row) => Array.from({ length: 8 }, (_, col) => (
        <circle key={`${row}-${col}`} cx={80 + col*64} cy={80 + row*120} r="1.5" fill="rgba(255,255,255,0.08)" />
      )))}
    </svg>
  )
}

// ── Coded SVG: RTWF workflow (replaces rtwf-nobg.svg) ──
function RTWFSvg({ triggered }: { triggered: boolean }) {
  const pStyle = (delay='') => ({ style: { strokeDasharray: '500', strokeDashoffset: triggered ? 0 : 500, transition: `stroke-dashoffset 1.2s ease ${delay}` } as React.CSSProperties })
  return (
    <svg viewBox="0 0 1905 1064" style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none' }} aria-hidden="true">
      <line x1="664.5" y1="0" x2="664.5" y2="1064" stroke="white" strokeWidth="1" />
      {/* ── Step columns ── */}
      {/* Step 1 block — Data Ingest: x=680, y=80, w=500, h=200 */}
      <rect x="680" y="80" width="500" height="200" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
      <rect x="680" y="80" width="500" height="36" fill="rgba(255,255,255,0.06)" />
      {/* Step 2 block — PQ Sign: x=680, y=550, w=500, h=200 */}
      <rect x="680" y="550" width="500" height="200" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
      <rect x="680" y="550" width="500" height="36" fill="rgba(255,255,255,0.06)" />

      {/* Main flow path */}
      <path d="M 930 280 L 930 400 L 1300 400 L 1300 250 L 1600 250" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" {...pStyle()} />
      <path d="M 930 400 L 930 550" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" {...pStyle('0.3s')} />
      <path d="M 930 750 L 930 870 L 1300 870 L 1300 700 L 1600 700" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" {...pStyle('0.6s')} />

      {/* Deviation branches */}
      <path d="M 1300 250 L 1480 100 L 1600 150" fill="none" stroke="#FF6663" strokeWidth="1" strokeDasharray="6 4" {...pStyle()} />
      <path d="M 1300 700 L 1480 600 L 1600 620" fill="none" stroke="#FF6663" strokeWidth="1" strokeDasharray="6 4" {...pStyle()} />
      {/* Loop */}
      <path d="M 1600 700 C 1760 700 1760 900 1600 900 L 1300 900" fill="none" stroke="#0A68FF" strokeWidth="1" strokeDasharray="6 4" {...pStyle()} />

      {/* Flow dots */}
      {triggered && [300, 400, 500, 600].map((y, i) => (
        <circle key={i} cx="930" cy={y} r="5" fill="white" opacity="0.5" />
      ))}

      {/* Process nodes */}
      {[{ cx:1300, cy:250 }, { cx:1300, cy:700 }, { cx:1600, cy:250 }, { cx:1600, cy:700 }].map(({ cx, cy }, i) => (
        <circle key={i} cx={cx} cy={cy} r="12" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
      ))}

      {/* Left panel dot grid */}
      {Array.from({ length: 8 }, (_, row) => Array.from({ length: 8 }, (_, col) => (
        <circle key={`${row}-${col}`} cx={80 + col*64} cy={80 + row*120} r="1.5" fill="rgba(255,255,255,0.08)" />
      )))}
    </svg>
  )
}

// ── Coded SVG: DDAt bar chart (replaces ddat-nobg.svg) ──
function DDAtSvg({ triggered }: { triggered: boolean }) {
  const rows = [
    { impact:94, color:'#FF6663', tag:'HIGH 94' },
    { impact:88, color:'#FF6663', tag:'HIGH 88' },
    { impact:82, color:'#FF6663', tag:'HIGH 82' },
    { impact:71, color:'#FFDF2D', tag:'MED 71'  },
    { impact:66, color:'#FFDF2D', tag:'MED 66'  },
    { impact:100,color:'#1D9E75', tag:'FULL 100' },
    { impact:92, color:'#1D9E75', tag:'FULL 92' },
  ]
  const barStart = 920, barMaxWidth = 850, rowH = 108, firstY = 175
  return (
    <svg viewBox="0 0 1905 1064" style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none' }} aria-hidden="true">
      <line x1="664.5" y1="0" x2="664.5" y2="1064" stroke="white" strokeWidth="1" />
      {/* Row dashes */}
      {rows.map((_, i) => (
        <line key={i} x1="680" y1={firstY + i*rowH} x2="1905" y2={firstY + i*rowH} stroke="rgba(255,255,255,0.12)" strokeWidth="0.5" strokeDasharray="6 4" />
      ))}
      {/* Bars */}
      {rows.map(({ impact, color }, i) => {
        const y = firstY + i*rowH + 20
        const w = triggered ? (impact / 100) * barMaxWidth : 0
        return (
          <rect key={i} x={barStart} y={y} width={w} height={50} fill={`rgba(${color==='#FF6663'?'255,102,99':color==='#FFDF2D'?'255,223,45':'29,158,117'},0.25)`}
            style={{ transition: triggered ? `width 1.2s cubic-bezier(0.16,1,0.3,1) ${i*0.1}s` : 'none' }} />
        )
      })}
      {/* Bar borders */}
      {rows.map(({ impact, color }, i) => {
        const y = firstY + i*rowH + 20
        const w = triggered ? (impact / 100) * barMaxWidth : 0
        return (
          <rect key={i} x={barStart} y={y} width={w} height={50} fill="none" stroke={color} strokeWidth="0.8"
            style={{ transition: triggered ? `width 1.2s cubic-bezier(0.16,1,0.3,1) ${i*0.1}s` : 'none' }} />
        )
      })}
      {/* Left panel dot grid */}
      {Array.from({ length: 8 }, (_, row) => Array.from({ length: 8 }, (_, col) => (
        <circle key={`${row}-${col}`} cx={80 + col*64} cy={80 + row*120} r="1.5" fill="rgba(255,255,255,0.08)" />
      )))}
    </svg>
  )
}

// ── Mobile MADPP component ──
function MobileMADPP() {
  const [tab, setTab] = useState(0)
  const tabs = [
    { label:'Most Advanced DPP', content: (
      <div style={{ padding:'1.5rem 0' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1.5rem' }}>
          {[['10+','Smart Contracts'], ['10K TPS','Throughput'], ['<3 S','Finality Time'], ['20K','DPP Issued']].map(([val,label]) => (
            <div key={label} style={{ border:'1px solid rgba(255,255,255,0.2)', padding:'1rem' }}>
              <p style={{ fontFamily:"'Winter Sans Trial',sans-serif", fontSize:'clamp(1.4rem,7vw,2rem)', color:'#fff', margin:'0 0 4px', lineHeight:1 }}>{val}</p>
              <p style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'11px', letterSpacing:'0.1em', textTransform:'uppercase', color:'rgba(255,255,255,0.5)', margin:0 }}>{label}</p>
            </div>
          ))}
        </div>
        <p style={{ fontFamily:"'D-DIN',sans-serif", fontSize:'clamp(0.8rem,3.5vw,1rem)', lineHeight:1.6, color:'rgba(255,255,255,0.8)' }}>Secure your present compliance and prepare for future regulations on a unified platform across multiple regions</p>
      </div>
    )},
    { label:'Real Time Workflow', content: (
      <div style={{ padding:'1.5rem 0' }}>
        {[['5400','Monthly Battery Passports'], ['2.8 sec','Average Mint Time'], ['0.2%','Average Error Rate']].map(([val,label]) => (
          <div key={label} style={{ borderBottom:'1px solid rgba(255,255,255,0.1)', padding:'1rem 0', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <p style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'11px', letterSpacing:'0.12em', textTransform:'uppercase', color:'rgba(255,255,255,0.5)', margin:0 }}>{label}</p>
            <p style={{ fontFamily:"'Winter Sans Trial',sans-serif", fontSize:'clamp(1.2rem,6vw,1.8rem)', color:'#fff', margin:0, lineHeight:1 }}>{val}</p>
          </div>
        ))}
        <p style={{ fontFamily:"'D-DIN',sans-serif", fontSize:'clamp(0.8rem,3.5vw,1rem)', lineHeight:1.6, color:'rgba(255,255,255,0.8)', marginTop:'1rem' }}>See the anatomy of your workflows: every step taken, skipped, repeated, or delayed, displayed with precision.</p>
      </div>
    )},
    { label:'Data-Driven Automation', content: (
      <div style={{ padding:'1.5rem 0' }}>
        {[['Custody Transfer', 'HIGH 94', '#FF6663'], ['EPR Compliance Report', 'HIGH 88', '#FF6663'], ['Smart Contract Payout', 'HIGH 82', '#FF6663'], ['Battery Passport Population', 'MED 71', '#FFDF2D'], ['CO₂ Footprint Calculation', 'MED 66', '#FFDF2D'], ['PQ Sign & Anchor', 'FULL 100', '#1D9E75']].map(([label, tag, color]) => (
          <div key={label as string} style={{ borderBottom:'1px solid rgba(255,255,255,0.08)', padding:'0.75rem 0', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <p style={{ fontFamily:"'D-DIN',sans-serif", fontSize:'clamp(0.7rem,3vw,0.85rem)', color:'rgba(255,255,255,0.8)', margin:0 }}>{label}</p>
            <span style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'11px', color: color as string, whiteSpace:'nowrap', marginLeft:'0.5rem' }}>{tag}</span>
          </div>
        ))}
      </div>
    )},
  ]
  return (
    <section style={{ background:'#000', borderTop:'1px solid #fff', borderBottom:'1px solid #fff', padding:'3rem 1.25rem' }}>
      <div style={{ display:'flex', gap:'0', marginBottom:'2rem', borderBottom:'1px solid rgba(255,255,255,0.15)' }}>
        {tabs.map(({ label }, i) => (
          <button key={i} onClick={() => setTab(i)} style={{ flex:1, padding:'10px 4px', background:'none', border:'none', borderBottom: i===tab ? '2px solid #fff' : '2px solid transparent', color: i===tab ? '#fff' : 'rgba(255,255,255,0.45)', fontFamily:"'D-DINCondensed',sans-serif", fontSize:'clamp(10px,2.5vw,12px)', letterSpacing:'0.08em', textTransform:'uppercase', cursor:'pointer', transition:'all 0.2s' }}>{label}</button>
        ))}
      </div>
      {tab === 0 && (
        <h2 style={{ fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'clamp(1.6rem,8vw,2.5rem)', textTransform:'uppercase', color:'#fff', lineHeight:1.02, marginBottom:'1.5rem' }}>
          Most Advanced<br/>Digital Product Passport
        </h2>
      )}
      {tab === 1 && (
        <h2 style={{ fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'clamp(1.6rem,8vw,2.5rem)', textTransform:'uppercase', color:'#fff', lineHeight:1.02, marginBottom:'1.5rem' }}>
          Real Time<br/>Work Flow
        </h2>
      )}
      {tab === 2 && (
        <h2 style={{ fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'clamp(1.6rem,8vw,2.5rem)', textTransform:'uppercase', color:'#fff', lineHeight:1.02, marginBottom:'1.5rem' }}>
          Data Driven<br/>Automation
        </h2>
      )}
      {tabs[tab].content}
    </section>
  )
}

export default function MADPPSection() {
  const [progress, setProgress] = useState(0)
  const [sectionInView, setSectionInView] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 769)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => { const c = () => setIsMobile(window.innerWidth < 769); window.addEventListener('resize',c); return () => window.removeEventListener('resize',c) }, [])
  useEffect(() => {
    if (!wrapperRef.current) return
    const obs = new IntersectionObserver(([e]) => setSectionInView(e.isIntersecting), { threshold:0.1 })
    obs.observe(wrapperRef.current); return () => obs.disconnect()
  }, [])
  useEffect(() => {
    let raf: number|null = null
    const handle = () => {
      if (raf !== null) return
      raf = requestAnimationFrame(() => {
        raf = null
        if (!wrapperRef.current) return
        const rect = wrapperRef.current.getBoundingClientRect()
        const range = wrapperRef.current.offsetHeight * 2 / 3
        setProgress(Math.max(0, Math.min(1, -rect.top / range)))
      })
    }
    window.addEventListener('scroll', handle, { passive:true }); handle()
    return () => { window.removeEventListener('scroll', handle); if (raf) cancelAnimationFrame(raf) }
  }, [])

  if (isMobile) return <MobileMADPP />

  const clamp = (v:number, lo:number, hi:number) => Math.max(lo, Math.min(hi, v))
  const fade  = (p:number, start:number, w=0.15) => clamp((p-start)/w, 0, 1)
  const madppOpacity = 1 - fade(progress, 0.20)
  const numbersTriggered = sectionInView && madppOpacity > 0.5
  const madppY = -fade(progress, 0.20) * 50
  const rtwfEnter = fade(progress, 0.20), rtwfExit = fade(progress, 0.65)
  const rtwfOpacity = Math.min(rtwfEnter, 1-rtwfExit), rtwfTriggered = rtwfOpacity > 0.5
  const rtwfY = (1-rtwfEnter)*50 - rtwfExit*50
  const ddatOpacity = fade(progress, 0.65), ddatTriggered = ddatOpacity > 0.5
  const ddatY = (1-fade(progress, 0.65))*50
  const layerBase: React.CSSProperties = { position:'absolute', top:0, left:0, width:'100%', height:'100%', willChange:'opacity,transform' }

  const TABLE_ROWS = [
    { label:'Custody Transfer-QR scan to on-chain', pillText:'HIGH 94', pillColor:'#FF6663', runs:'465', avgRun:'4s 2ms', avgDev:'0s (0 fail)', savings:'96.0 h/mo', labelBottom:'83.32%', pillTop:'18.56%', dataTop:'20.77%' },
    { label:'EPR compliance report generation', pillText:'HIGH 88', pillColor:'#FF6663', runs:'18', avgRun:'38s avg', avgDev:'0s 0ms', savings:'87.1 h/mo', labelBottom:'72.98%', pillTop:'28.90%', dataTop:'31.11%' },
    { label:'Smart contract deposit & payout (E-INR)', pillText:'HIGH 82', pillColor:'#FF6663', runs:'620', avgRun:'4s 2ms', avgDev:'0m 0s', savings:'63.3 h/mo', labelBottom:'62.64%', pillTop:'39.24%', dataTop:'41.45%' },
    { label:'Battery passport field population (IN-EU-BP-v1.8)', pillText:'MED 71', pillColor:'#FFDF2D', runs:'155', avgRun:'6m 10s', avgDev:'1m 12s', savings:'48.5 h/mo', labelBottom:'52.30%', pillTop:'49.58%', dataTop:'51.79%' },
    { label:'CO₂e footprint calculation (CFF/PEF)', pillText:'MED 66', pillColor:'#FFDF2D', runs:'155', avgRun:'9m 40s', avgDev:'2m 18s', savings:'38.2 h/mo', labelBottom:'41.96%', pillTop:'59.92%', dataTop:'62.12%' },
    { label:'Battery passport field population (IN-EU-BP-v1.8)', pillText:'FULL 100', pillColor:'#1D9E75', runs:'1085', avgRun:'0m 4ms', avgDev:'0s (100%)', savings:'23.1 h/mo', labelBottom:'31.63%', pillTop:'70.26%', dataTop:'72.47%' },
    { label:'Battery passport field population (IN-EU-BP-v1.8)', pillText:'FULL 92', pillColor:'#1D9E75', runs:'1085', avgRun:'0m 4ms', avgDev:'0s (100%)', savings:'23.1 h/mo', labelBottom:'21.29%', pillTop:'80.59%', dataTop:'82.80%', faded:true },
  ]

  return (
    <div ref={wrapperRef} id="snap-madpp-0" style={{ height:'167.64vw', position:'relative' }}>
      <div id="snap-madpp-1" style={{ position:'absolute', top:'55.88vw' }} />
      <div id="snap-madpp-2" style={{ position:'absolute', top:'111.76vw' }} />
      <div style={{ position:'sticky', top:0, width:'100%', aspectRatio:'1905 / 1064', overflow:'hidden', borderBottom:'1px solid #ffffff', background:'#000000' }}>
        <style>{`@keyframes madppWheelIn { from{transform:translateY(110%);opacity:0} to{transform:translateY(0);opacity:1} }`}</style>

        {/* ── MADPP LAYER ── */}
        <div style={{ ...layerBase, opacity:madppOpacity, transform:`translateY(${madppY}px)`, pointerEvents:madppOpacity<0.05?'none':'auto' }}>
          <div aria-hidden="true" style={{ position:'absolute', left:0, top:0, width:'34.86%', height:'100%', background:'linear-gradient(180deg,rgba(8,8,8,.99) 0%,rgba(14,14,14,.97) 50%,rgba(8,8,8,.99) 100%)', backgroundImage:'linear-gradient(180deg,rgba(8,8,8,.99) 0%,rgba(14,14,14,.97) 100%),radial-gradient(rgba(255,255,255,.025) 1px,transparent 1px)', backgroundSize:'auto,30px 30px' }} />
          <MADPPCirclesSVG triggered={numbersTriggered} />
          <div className="absolute" style={{ left:'34.88%', width:'1px', height:'100%', background:'#ffffff', top:0 }} />
          <div key={numbersTriggered?'in':'out'} className="absolute" style={{ left:'8.35%', top:'7.59%', maxWidth:'18.74vw', fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'3.67vw', lineHeight:1.02, color:'#ffffff', textTransform:'uppercase', letterSpacing:'0.01em', animation:numbersTriggered?'madppWheelIn 1.4s cubic-bezier(0.16,1,0.3,1) forwards':'none', transform:numbersTriggered?undefined:'translateY(40px)', opacity:numbersTriggered?undefined:0 }}>
            MOST<br/>ADVANCED<br/>DIGITAL<br/>PRODUCT<br/>PASSPORT
          </div>
          <div key={numbersTriggered?'in2':'out2'} className="absolute" style={{ left:'8.23%', top:'47.62%', maxWidth:'18.74vw', fontFamily:"'D-DIN',sans-serif", fontSize:'1.26vw', lineHeight:1.5, color:'#ffffff', animation:numbersTriggered?'madppWheelIn 1.4s cubic-bezier(0.16,1,0.3,1) 0.2s forwards':'none', transform:numbersTriggered?undefined:'translateY(40px)', opacity:numbersTriggered?undefined:0 }}>
            Secure your present compliance and prepare you for future regulations on a unified platform across multiple regions
          </div>
          <div className="absolute" style={{ ...LABEL_STYLE, left:'37.45%', top:'6.79%' }}>SMART CONTRACTS DEPLOYED</div>
          <div className="absolute" style={{ left:'37.46%', top:'11.34%' }}><NumberWheel value="10+" triggered={numbersTriggered} /></div>
          <Capsule left="42.81%" top="12.656%" width="7.40%" text="100% on main net" />
          <div className="absolute" style={{ ...LABEL_STYLE, left:'37.76%', top:'19.94%' }}>THROUGHPUT</div>
          <div className="absolute" style={{ left:'37.04%', top:'23.36%' }}><NumberWheel value="10K TPS" triggered={numbersTriggered} /></div>
          <Capsule left="49.16%" top="24.676%" width="4.20%" text="+30%" />
          <div className="absolute" style={{ ...LABEL_STYLE, left:'37.76%', top:'33.10%' }}>TRANSACTION FINALITY TIME</div>
          <div className="absolute" style={{ left:'37.10%', top:'37.84%' }}><NumberWheel value="<3 S" triggered={numbersTriggered} /></div>
          <Capsule left="43.80%" top="39.156%" width="3.83%" text="2.8 S" />
          <div className="absolute" style={{ ...LABEL_STYLE, left:'37.44%', top:'46.92%' }}>DPP ISSUED</div>
          <div className="absolute" style={{ left:'37.10%', top:'50.43%' }}><NumberWheel value="20K" triggered={numbersTriggered} /></div>
          <Capsule left="43.80%" top="51.746%" width="3.46%" text="3, 5" />
          <div className="absolute" style={{ left:'37.44%', top:'81.69%', fontFamily:"'D-DIN',sans-serif", fontSize:'0.84vw', color:'#ffffff', whiteSpace:'nowrap' }}>Insight</div>
          <div className="absolute" style={{ left:'37.40%', top:'86.09%', maxWidth:'14.33vw', fontFamily:"'D-DIN',sans-serif", fontSize:'0.84vw', lineHeight:1.5, color:'#ffffff' }}>Leveraging asymmetric benefits for our partners via embedded emerging technologies PQS AI agent and post web UX</div>
          <div className="absolute" style={{ left:'75.22%', top:'89.66%', width:'6.93%', fontFamily:"'D-DINCondensed',sans-serif", fontSize:'1.05vw', lineHeight:1.3, color:'#ffffff' }}>Automation in<br/>reverse logistics</div>
          <div className="absolute" style={{ left:'89.40%', top:'81.39%', width:'6.93%', fontFamily:"'D-DINCondensed',sans-serif", fontSize:'1.05vw', lineHeight:1.3, color:'#ffffff' }}>Component<br/>Circularity</div>
        </div>

        {/* ── RTWF LAYER ── */}
        <div style={{ ...layerBase, opacity:rtwfOpacity, transform:`translateY(${rtwfY}px)`, pointerEvents:rtwfOpacity<0.05?'none':'auto' }}>
          <div aria-hidden="true" style={{ position:'absolute', left:0, top:0, width:'34.86%', height:'100%', background:'linear-gradient(180deg,rgba(8,8,8,.99) 0%,rgba(14,14,14,.97) 50%,rgba(8,8,8,.99) 100%)', backgroundImage:'linear-gradient(180deg,rgba(8,8,8,.99) 0%,rgba(14,14,14,.97) 100%),radial-gradient(rgba(255,255,255,.025) 1px,transparent 1px)', backgroundSize:'auto,30px 30px' }} />
          <RTWFSvg triggered={rtwfTriggered} />
          <div key={rtwfTriggered?'in':'out'} className="absolute" style={{ left:'6.68%', top:'23.47%', fontFamily:"'D-DIN-Bold','D-DIN',sans-serif", fontSize:'3.67vw', fontWeight:700, lineHeight:1, color:'#ffffff', textTransform:'uppercase', letterSpacing:'0.01em', animation:rtwfTriggered?'madppWheelIn 1.4s cubic-bezier(0.16,1,0.3,1) forwards':'none', transform:rtwfTriggered?undefined:'translateY(40px)', opacity:rtwfTriggered?undefined:0 }}>Real Time<br/>Work Flow</div>
          <p key={rtwfTriggered?'in2':'out2'} className="absolute" style={{ left:'6.72%', top:'44.26%', width:'21.52%', fontFamily:"'D-DIN',sans-serif", fontSize:'1.26vw', fontWeight:400, lineHeight:1.5, color:'#ffffff', margin:0, animation:rtwfTriggered?'madppWheelIn 1.4s cubic-bezier(0.16,1,0.3,1) 0.2s forwards':'none', transform:rtwfTriggered?undefined:'translateY(40px)', opacity:rtwfTriggered?undefined:0 }}>
            See the anatomy of your workflows: every step taken, skipped, repeated, or delayed, displayed with precision.
          </p>
          <div className="absolute" style={{ left:'39.95%', top:'26.88%' }}><NumberWheel value="5400" triggered={rtwfTriggered} style={{ fontFamily:"'Winter Sans Trial',sans-serif", fontSize:'3.73vw', fontWeight:'normal' as const }} /></div>
          <div className="absolute" style={{ left:'39.05%', top:'42.48%', display:'flex', flexDirection:'column', gap:'0.4vw' }}>
            <NumberWheel value="2.8 sec" triggered={rtwfTriggered} style={{ fontFamily:"'Winter Sans Trial',sans-serif", fontSize:'3.73vw', fontWeight:'normal' as const }} />
            <span style={{ fontFamily:"'D-DINCondensed','D-DIN',sans-serif", fontSize:'1.05vw', fontWeight:400, lineHeight:1, color:'#ffffff', textTransform:'uppercase' }}>per BPT</span>
          </div>
          <div className="absolute" style={{ left:'39.16%', top:'61.35%' }}><NumberWheel value="0.2%" triggered={rtwfTriggered} style={{ fontFamily:"'Winter Sans Trial',sans-serif", fontSize:'3.73vw', fontWeight:'normal' as const }} /></div>
          {[{ text:'monthly battery passport', top:'22.65%' }, { text:'average mint time', top:'38.34%' }, { text:'average error', top:'57.03%' }].map(({ text, top }) => (
            <div key={text} className="absolute" style={{ left:'39.63%', top, fontFamily:"'D-DINCondensed','D-DIN',sans-serif", fontSize:'1.05vw', fontWeight:400, color:'rgba(255,255,255,0.5)', textTransform:'uppercase', whiteSpace:'nowrap' }}>{text}</div>
          ))}
          {[{ text:'STEP 1 - DATA INGEST', left:'72.94%', top:'8.12%', color:'#ffffff' }, { text:'STEP 2 - PQ SIGN & ANCHOR', left:'72.94%', top:'51.85%', color:'#ffffff' }, { text:'DEVIATION', left:'55.12%', top:'27.92%', color:'#FF6663' }, { text:'DEVIATION', left:'93.07%', top:'26.78%', color:'#FF6663' }, { text:'LOOP', left:'93.07%', top:'73.78%', color:'#0A68FF' }].map(({ text, left, top, color }, idx) => (
            <div key={idx} className="absolute" style={{ left, top, fontFamily:"'D-DINCondensed','D-DIN',sans-serif", fontSize:'0.945vw', fontWeight:400, color, whiteSpace:'nowrap' }}>{text}</div>
          ))}
        </div>

        {/* ── DDAt LAYER ── */}
        <div style={{ ...layerBase, opacity:ddatOpacity, transform:`translateY(${ddatY}px)`, pointerEvents:ddatOpacity<0.05?'none':'auto' }}>
          <div aria-hidden="true" style={{ position:'absolute', left:0, top:0, width:'34.86%', height:'100%', background:'linear-gradient(180deg,rgba(8,8,8,.99) 0%,rgba(14,14,14,.97) 50%,rgba(8,8,8,.99) 100%)', backgroundImage:'linear-gradient(180deg,rgba(8,8,8,.99) 0%,rgba(14,14,14,.97) 100%),radial-gradient(rgba(255,255,255,.025) 1px,transparent 1px)', backgroundSize:'auto,30px 30px' }} />
          <DDAtSvg triggered={ddatTriggered} />
          <div key={ddatTriggered?'in':'out'} className="absolute" style={{ left:'6.88%', top:'23.47%', fontFamily:"'D-DIN-Bold','D-DIN',sans-serif", fontSize:'3.67vw', fontWeight:700, lineHeight:1.02, color:'#ffffff', textTransform:'uppercase', letterSpacing:'0.01em', animation:ddatTriggered?'madppWheelIn 1.4s cubic-bezier(0.16,1,0.3,1) forwards':'none', transform:ddatTriggered?undefined:'translateY(40px)', opacity:ddatTriggered?undefined:0 }}>Data Driven<br/>Automation</div>
          <p key={ddatTriggered?'in2':'out2'} className="absolute" style={{ left:'6.67%', top:'42.92%', width:'27%', fontFamily:"'D-DIN',sans-serif", fontSize:'1.26vw', fontWeight:400, lineHeight:1.5, color:'#ffffff', margin:0, animation:ddatTriggered?'madppWheelIn 1.4s cubic-bezier(0.16,1,0.3,1) 0.2s forwards':'none', transform:ddatTriggered?undefined:'translateY(40px)', opacity:ddatTriggered?undefined:0 }}>
            Prioritize the highest-impact reverse logistics workflows, eliminate manual custody handovers, and achieve EPR compliance with measurable, blockchain-verified ROI.
          </p>
          {[{ text:'AUTOMATION IMPACT', left:'40.63%' }, { text:'RUNS', left:'66.67%' }, { text:'AVG RUN', left:'72.44%' }, { text:'AVG DEVIATION', left:'79.11%' }, { text:'SAVINGS', left:'87.24%' }].map(({ text, left }) => (
            <div key={text} className="absolute" style={{ left, top:'9.02%', fontFamily:"'D-DINCondensed','D-DIN',sans-serif", fontSize:'0.63vw', fontWeight:400, letterSpacing:'0.08em', color:'rgba(255,255,255,0.5)', textTransform:'uppercase', whiteSpace:'nowrap' }}>{text}</div>
          ))}
          {TABLE_ROWS.map(({ label, pillText, pillColor, runs, avgRun, avgDev, savings, labelBottom, pillTop, dataTop, faded }, i) => (
            <div key={i} style={{ opacity:(faded as boolean)?0.5:1 }}>
              <div className="absolute" style={{ left:'40.63%', bottom:labelBottom, fontFamily:"'D-DIN',sans-serif", fontSize:'0.84vw', color:'#ffffff', whiteSpace:'nowrap' }}>{label}</div>
              <div className="absolute" style={{ left:'42.36%', top:pillTop, fontFamily:"'D-DINCondensed','D-DIN',sans-serif", fontSize:'0.63vw', letterSpacing:'0.06em', color:pillColor, whiteSpace:'nowrap', display:'flex', alignItems:'center', height:`${32/1064*100}%` }}>{pillText}</div>
              <div className="absolute" style={{ left:'66.67%', top:dataTop, fontFamily:"'D-DIN',sans-serif", fontSize:'0.84vw', color:'#ffffff', whiteSpace:'nowrap' }}>{runs}</div>
              <div className="absolute" style={{ left:'72.44%', top:dataTop, fontFamily:"'D-DIN',sans-serif", fontSize:'0.84vw', color:'#ffffff', whiteSpace:'nowrap' }}>{avgRun}</div>
              <div className="absolute" style={{ left:'79.11%', top:dataTop, fontFamily:"'D-DIN',sans-serif", fontSize:'0.84vw', color:'#ffffff', whiteSpace:'nowrap' }}>{avgDev}</div>
              <div className="absolute" style={{ left:'87.24%', top:dataTop, fontFamily:"'D-DIN',sans-serif", fontSize:'0.84vw', color:'#1D9E75', whiteSpace:'nowrap' }}>{savings}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
