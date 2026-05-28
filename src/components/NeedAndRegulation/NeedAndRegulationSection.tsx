// NeedAndRegulation — fully coded, no SVG files, mobile-first
import React, { useState } from 'react'
import { openBookDemo } from '../BookDemo/BookDemoModal'

type Phase = 'idle-1' | 'exiting' | 'idle-2' | 'entering-start' | 'entering'
const ANIM = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 900
const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)'
const C1 = { cx: -164.182, cy: 539.5, r: 418.082, sw: 0.837 }
const C2 = { cx: 432,      cy: 516.5, r: 703.808, sw: 1.384 }
type HoveredTab = 'eubr'|'ibpan'|'implwindow'|'eudpp'|'pqmandate'|'circular'|null

const TIMELINE = [
  { date:'AUG 2023',  label:'EUBR enters force',                  sub:'',                                             dotLeft:'55.3%', top:'17.3%', tab:'eubr'       as HoveredTab },
  { date:'FEB 2025',  label:'Carbon Declarations',                 sub:'',                                             dotLeft:'57.1%', top:'24.1%', tab:'ibpan'      as HoveredTab },
  { date:'NOW',       label:'Implementation window',               sub:'',                                             dotLeft:'58.4%', top:'31.0%', tab:'implwindow' as HoveredTab },
  { date:'FEB 2027',  label:'Full DPP mandatory',                  sub:'',                                             dotLeft:'59.2%', top:'37.9%', tab:'eudpp'      as HoveredTab },
  { date:'2026–2030', label:'EU Post-quantum cryptography mandate', sub:'Critical infrastructure must be quantum safe.',dotLeft:'59.6%', top:'44.7%', tab:'pqmandate'  as HoveredTab },
  { date:'2030',      label:'Circular Economy Phase',              sub:'Full lifecycle disclosure required.',           dotLeft:'59.6%', top:'52.3%', tab:'circular'   as HoveredTab },
]

// Coded tab cards replacing the 6 SVG tab image files
function TabCard({ tab }: { tab: NonNullable<HoveredTab> }) {
  const content: Record<NonNullable<HoveredTab>, { title: string; lines: string[] }> = {
    eubr:       { title: 'EU Battery Regulation 2023/1542', lines: ['Entered into force August 2023', 'Applies to all batteries placed on EU market', 'Covers EV, industrial, portable batteries', 'Mandatory Digital Product Passport (DPP)'] },
    ibpan:      { title: 'Carbon Declarations (Feb 2025)', lines: ['Carbon footprint declaration mandatory', 'Lifecycle CO₂ calculation per cell', 'CFF/PEF methodology required', 'Third-party verification needed'] },
    implwindow: { title: 'Implementation Window (Now)', lines: ['Battery passport systems being deployed', 'LW3 is live on Algorand mainnet', '20K+ DPPs already issued', 'Act now to avoid compliance risk'] },
    eudpp:      { title: 'Full DPP Mandatory (Feb 2027)', lines: ['All batteries need EU DPP QR access', 'Central EU registry integration', 'Supply chain data disclosure', 'Third-party notified body audit'] },
    pqmandate:  { title: 'EU PQ Cryptography Mandate (2028)', lines: ['NIS2 Directive quantum requirements', 'Critical infrastructure must use PQC', 'CRYSTALS-Dilithium / CRYSTALS-Kyber', 'LW3 already PQC-ready on launch'] },
    circular:   { title: 'Circular Economy Phase (2030)', lines: ['Full lifecycle disclosure required', 'Recyclability declarations', 'Repurposing pathway mandated', 'EPR scheme integration'] },
  }
  const { title, lines } = content[tab]
  return (
    <div style={{ background:'#000', border:'1px solid rgba(255,255,255,0.6)', padding:'1.2vw 1.4vw' }}>
      <p style={{ fontFamily:"'D-DIN-Bold','D-DIN',sans-serif", fontSize:'1.0vw', color:'#fff', marginBottom:'0.8vw', lineHeight:1.2 }}>{title}</p>
      {lines.map((l,i) => (
        <p key={i} style={{ fontFamily:"'D-DINCondensed','D-DIN',sans-serif", fontSize:'0.79vw', color:'rgba(255,255,255,0.75)', lineHeight:1.5, margin:0 }}>· {l}</p>
      ))}
    </div>
  )
}

// Mobile version of Need & Regulation
function MobileNeedAndReg() {
  const [phase, setPhase] = useState<'state1'|'state2'>('state1')
  const [hoveredTab, setHoveredTab] = useState<HoveredTab>('eubr')
  return (
    <section style={{ background:'#000', borderTop:'1px solid #fff', borderBottom:'1px solid #fff', padding:'3rem 1.25rem' }}>
      {/* Toggle button */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'2.5rem' }}>
        <h2 style={{ fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'clamp(1.4rem,7vw,2rem)', textTransform:'uppercase', color:'#fff', lineHeight:1.05, margin:0 }}>
          {phase === 'state1' ? 'GDPR Moment for Supply Chain' : 'EU Regulatory Timeline'}
        </h2>
        <button onClick={() => setPhase(p => p==='state1' ? 'state2' : 'state1')}
          style={{ flexShrink:0, width:'44px', height:'44px', borderRadius:'50%', background:'#fff', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}
          aria-label={phase==='state1' ? 'Next' : 'Previous'}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            {phase==='state1' ? <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="black" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M19 12H5M5 12L11 6M5 12L11 18" stroke="black" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}
          </svg>
        </button>
      </div>
      {phase === 'state1' ? (
        <div>
          <div style={{ display:'flex', alignItems:'baseline', gap:'0.3em', marginBottom:'0.5rem' }}>
            <span style={{ fontFamily:"-apple-system,'SF Pro',sans-serif", fontSize:'clamp(3rem,15vw,5rem)', fontWeight:700, color:'#fff', lineHeight:1 }}>4%</span>
            <span style={{ fontFamily:"'Cormorant Garamond',serif", fontStyle:'italic', fontSize:'clamp(1rem,4vw,1.5rem)', color:'#fff' }}>of</span>
          </div>
          <p style={{ fontFamily:"-apple-system,'SF Pro',sans-serif", fontSize:'11px', fontWeight:500, letterSpacing:'0.16em', textTransform:'uppercase', color:'#fff', marginBottom:'1.5rem' }}>Global Turnover</p>
          <p style={{ fontFamily:"'D-DIN',sans-serif", fontSize:'clamp(0.8rem,3.5vw,1rem)', lineHeight:1.55, color:'#fff', marginBottom:'1.5rem' }}>
            Non-compliance with ESPR/EUDR regulations is subject to GDPR-style enforcement — carrying financial penalties of up to 4% of global annual turnover, compounded by market bans and mandatory product recalls.
          </p>
          <button onClick={openBookDemo} className="lw3-cta-btn" style={{ padding:'12px 24px', fontSize:'11px', letterSpacing:'0.08em' }}>Know More</button>
        </div>
      ) : (
        <div>
          <div style={{ display:'flex', flexDirection:'column', gap:'1.25rem', marginBottom:'2rem' }}>
            {TIMELINE.map(({ date, label, sub, tab }) => (
              <div key={label} onClick={() => tab && setHoveredTab(tab)}
                style={{ borderLeft:'2px solid', borderColor: hoveredTab===tab ? '#fff' : 'rgba(255,255,255,0.25)', paddingLeft:'1rem', cursor:'pointer', transition:'border-color 0.2s' }}>
                <p style={{ fontFamily:"-apple-system,'SF Pro',sans-serif", fontSize:'10px', fontWeight:100, color:'rgba(255,255,255,0.55)', letterSpacing:'0.12em', marginBottom:'3px' }}>{date}</p>
                <p style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'clamp(0.85rem,3.5vw,1.1rem)', color:'#fff', margin:0, lineHeight:1.2 }}>{label}</p>
                {sub && <p style={{ fontFamily:"-apple-system,'SF Pro',sans-serif", fontSize:'10px', color:'rgba(255,255,255,0.55)', margin:'3px 0 0' }}>{sub}</p>}
              </div>
            ))}
          </div>
          {hoveredTab && (
            <div style={{ background:'#000', border:'1px solid rgba(255,255,255,0.6)', padding:'1rem' }}>
              <TabCard tab={hoveredTab} />
            </div>
          )}
          <p style={{ fontFamily:"'D-DIN',sans-serif", fontSize:'12px', lineHeight:1.6, color:'rgba(255,255,255,0.7)', marginTop:'1.5rem' }}>
            LW3 is a participant in the EU-funded CIRPASS standardisation initiative, featured in the Final Report D3.1 Annex V9 (March 2024).
          </p>
        </div>
      )}
    </section>
  )
}

export default function NeedAndRegulationSection() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 769)
  const [phase, setPhase] = useState<Phase>('idle-1')
  const [circleTarget, setCircleTarget] = useState(C1)
  const [hoveredTab, setHoveredTab] = useState<HoveredTab>('eubr')
  React.useEffect(() => { const c = () => setIsMobile(window.innerWidth < 769); window.addEventListener('resize',c); return () => window.removeEventListener('resize',c) }, [])

  if (isMobile) return <MobileNeedAndReg />

  const handleClick = () => {
    if (phase === 'idle-1') {
      setPhase('exiting'); requestAnimationFrame(() => setCircleTarget(C2))
      setTimeout(() => setPhase('idle-2'), ANIM)
    } else if (phase === 'idle-2') {
      setCircleTarget(C2); setPhase('entering-start')
      requestAnimationFrame(() => requestAnimationFrame(() => { setPhase('entering'); setCircleTarget(C1) }))
      setTimeout(() => setPhase('idle-1'), ANIM)
    }
  }
  const exiting = phase==='exiting', entering = phase==='entering', animating = exiting||entering
  const slideOut: React.CSSProperties = phase==='exiting' ? { transform:'translateX(130%)', transition:`transform ${ANIM}ms ${EASE}` } : phase==='entering-start' ? { transform:'translateX(130%)', transition:'none' } : phase==='entering' ? { transform:'translateX(0)', transition:`transform ${ANIM}ms ${EASE}` } : { transform:'translateX(0)', transition:'none' }

  return (
    <section className="relative w-full overflow-hidden" style={{ aspectRatio:'1905 / 1079' }}>
      {/* Background — CSS dot grid */}
      <div className="absolute inset-0" aria-hidden="true" style={{ background:'radial-gradient(ellipse 80% 70% at 50% 40%, rgba(18,18,18,1) 0%, #000 100%)' }} />
      <div className="absolute inset-0" aria-hidden="true" style={{ backgroundImage:'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)', backgroundSize:'40px 40px' }} />

      {/* ── Coded State 1 ring composition (replaces need-reg-original-nobg.svg) ── */}
      {phase !== 'idle-2' && (
        <svg viewBox="0 0 1905 1079" className="absolute inset-0 w-full h-full" style={{ pointerEvents:'none', overflow:'visible' }}>
          {/* Ellipse 466 — medium decorative ring cx=118 cy=540 r=297 */}
          <circle cx="118" cy="540" r="297" fill="none" stroke="white" strokeWidth="0.837" />
          {/* Small dot */}
          <circle cx="118" cy="243" r="5" fill="white" />
          {/* Subtle inner ring */}
          <circle cx="118" cy="540" r="88" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="0.5" />
        </svg>
      )}

      {/* Animated main circle */}
      {phase !== 'idle-2' && (
        <svg viewBox="0 0 1905 1079" className="absolute inset-0 w-full h-full" style={{ pointerEvents:'none', overflow:'visible' }}>
          <circle fill="none" stroke="white" style={{ cx:circleTarget.cx, cy:circleTarget.cy, r:circleTarget.r, strokeWidth:circleTarget.sw, transition: animating ? `cx ${ANIM}ms ${EASE}, cy ${ANIM}ms ${EASE}, r ${ANIM}ms ${EASE}, stroke-width ${ANIM}ms ${EASE}` : 'none' } as React.CSSProperties} />
        </svg>
      )}

      {/* Right-half arc sliding element */}
      {phase !== 'idle-2' && (
        <svg viewBox="0 0 1905 1079" className="absolute inset-0 w-full h-full" style={{ pointerEvents:'none', overflow:'visible', ...slideOut }}>
          <path d="M 118 -144.5 A 684.5 684.5 0 0 1 118 1224.5" fill="none" stroke="white" strokeWidth="1" />
        </svg>
      )}

      {/* ── Coded State 2 arc + dots (replaces need-reg-animation-nobg.svg) ── */}
      {phase === 'idle-2' && (
        <svg viewBox="0 0 1905 1079" className="absolute inset-0 w-full h-full" style={{ pointerEvents:'none', overflow:'visible' }}>
          {/* Large regulation arc cx=432 cy=516.5 r=703.808 — right half only */}
          <path d="M 432 -187.3 A 703.808 703.808 0 0 1 432 1220.3" fill="none" stroke="white" strokeWidth="1.384" />
          {/* Timeline dots on the arc */}
          {TIMELINE.map(({ dotLeft, top }, i) => {
            const cx = parseFloat(dotLeft) / 100 * 1905
            const cy = parseFloat(top)   / 100 * 1079
            return <circle key={i} cx={cx} cy={cy} r="4" fill="white" />
          })}
          {/* Small decorative circles */}
          <circle cx="432" cy="516" r="32"  fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
          <circle cx="432" cy="516" r="88"  fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
          <circle cx="432" cy="516" r="160" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.5" />
        </svg>
      )}

      {/* Borders */}
      <div style={{ position:'absolute', top:0, left:0, right:0, height:'1px', background:'white', zIndex:20, pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'1px', background:'white', zIndex:20, pointerEvents:'none' }} />

      {/* Arrow button */}
      <button className="absolute rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform duration-200"
        style={{ left:'4.98%', top:'50%', transform:'translate(-50%, -50%)', width:'4.06vw', height:'4.06vw', border:'none', cursor:animating?'default':'pointer', zIndex:10 }}
        onClick={handleClick} disabled={animating} aria-label={phase==='idle-1'?'Next':'Previous'}>
        <svg style={{ width:'38%', height:'38%' }} viewBox="0 0 24 24" fill="none">
          {phase==='idle-1'||phase==='exiting'||phase==='entering-start'
            ? <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="black" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            : <path d="M19 12H5M5 12L11 6M5 12L11 18" stroke="black" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}
        </svg>
      </button>

      {/* State 1 text */}
      {phase !== 'idle-2' && (
        <div style={{ position:'absolute', inset:0, ...slideOut, zIndex:2, pointerEvents:'none' }}>
          <p style={{ position:'absolute', left:'22.36%', top:'39.85%', margin:0, lineHeight:1, color:'#ffffff' }}>
            <span style={{ fontFamily:"-apple-system,'SF Pro',-apple-system,sans-serif", fontSize:'6.3vw', fontWeight:700 }}>4%</span>
            <span style={{ fontFamily:"'Cormorant Garamond',Georgia,serif", fontStyle:'italic', fontSize:'2.1vw', marginLeft:'0.3em' }}>of</span>
          </p>
          <p style={{ position:'absolute', left:'22.36%', top:'52.85%', margin:0, fontFamily:"-apple-system,'SF Pro',sans-serif", fontSize:'0.945vw', fontWeight:500, letterSpacing:'0.16em', textTransform:'uppercase', color:'#ffffff' }}>Global Turnover</p>
          <p style={{ position:'absolute', left:'50.03%', top:'42.35%', width:'35.38%', margin:0, fontFamily:"-apple-system,'SF Pro',sans-serif", fontSize:'1.68vw', fontWeight:500, lineHeight:1.1, textTransform:'uppercase', color:'#ffffff' }}>GDPR Moment for Supply Chain is Here</p>
          <p style={{ position:'absolute', left:'50.03%', top:'47.73%', width:'35.38%', margin:0, fontFamily:"'D-DIN',sans-serif", fontSize:'var(--fs-body-lg)', fontWeight:400, lineHeight:1.4, color:'#ffffff' }}>
            Non-compliance with ESPR/EUDR regulations is subject to GDPR-style enforcement-carrying financial penalties of up to 4% of global annual turnover, compounded by market bans and mandatory product recalls.
          </p>
        </div>
      )}

      {/* State 2 timeline text */}
      {phase === 'idle-2' && TIMELINE.map(({ date, label, sub, dotLeft, top, tab }) => (
        <div key={label} style={{ position:'absolute', top, width:'100%', zIndex:2 }}>
          <span style={{ position:'absolute', right:`calc(100% - ${dotLeft} + 0.6vw)`, top:0, transform:'translateY(-50%)', fontFamily:"-apple-system,'SF Pro',sans-serif", fontSize:'0.84vw', fontWeight:100, color:'#ffffff', whiteSpace:'nowrap', textAlign:'right' }}>{date}</span>
          <span onMouseEnter={() => tab && setHoveredTab(tab)} style={{ position:'absolute', left:`calc(${dotLeft} + 0.6vw)`, top:0, transform:'translateY(-50%)', fontFamily:"'D-DINCondensed',sans-serif", fontSize:'var(--fs-body-lg)', color:'#ffffff', whiteSpace:'nowrap', cursor:tab?'default':undefined, textDecoration:tab&&hoveredTab===tab?'underline':'none', textUnderlineOffset:'3px' }}>{label}</span>
          {sub && <span style={{ position:'absolute', left:`calc(${dotLeft} + 0.6vw)`, top:'1.3vw', transform:'translateY(-50%)', fontFamily:"-apple-system,'SF Pro',sans-serif", fontSize:'0.68vw', fontWeight:100, color:'rgba(255,255,255,0.7)', whiteSpace:'nowrap' }}>{sub}</span>}
        </div>
      ))}

      {/* State 2 hover tab card */}
      {phase === 'idle-2' && hoveredTab && (
        <div key={hoveredTab} style={{ position:'absolute', left:'22%', top:'50%', transform:'translateY(-50%)', width:'20%', pointerEvents:'none', zIndex:10 }}>
          <TabCard tab={hoveredTab} />
          {hoveredTab === 'implwindow' && (
            <a href="#book-demo" onClick={e => { e.preventDefault(); openBookDemo() }}
              style={{ display:'inline-flex', alignItems:'center', justifyContent:'center', border:'1px solid #ffffff', background:'transparent', color:'#ffffff', fontFamily:"'D-DINCondensed','D-DIN',sans-serif", fontSize:'var(--fs-xs)', letterSpacing:'0.08em', textTransform:'uppercase', textDecoration:'none', padding:'0.2vw 0.5vw', cursor:'pointer', pointerEvents:'auto', transition:'background 0.2s, color 0.2s', marginTop:'0.5vw' }}
              onMouseEnter={e=>{(e.target as HTMLElement).style.background='#fff';(e.target as HTMLElement).style.color='#000'}}
              onMouseLeave={e=>{(e.target as HTMLElement).style.background='transparent';(e.target as HTMLElement).style.color='#fff'}}>Know More</a>
          )}
        </div>
      )}

      {/* CIRPASS text */}
      {phase === 'idle-2' && (
        <p style={{ position:'absolute', right:'8.14%', bottom:'12%', width:'26%', margin:0, fontFamily:"'D-DIN',sans-serif", fontSize:'var(--fs-body-lg)', fontWeight:400, lineHeight:1.5, color:'#ffffff', textAlign:'right', zIndex:2, pointerEvents:'none' }}>
          LW3 is a participant in the EU-funded CIRPASS standardisation initiative, featured in the Final Report D3.1 Annex V9 (March 2024) - the global DPP standards roadmap.
        </p>
      )}
    </section>
  )
}
