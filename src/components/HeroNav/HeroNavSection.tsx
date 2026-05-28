import React, { useState, useEffect } from 'react'
import { openBookDemo } from '../BookDemo/BookDemoModal'
import { openContact }  from '../Contact/ContactModal'
import { MOBILE_NAV_COLS, scrollToSection } from '../../lib/navConfig'

const REGULATION_ITEMS = [
  'Regulation (EU) 2023/1542',
  'BPAN Draft Guidelines (upcoming)',
  'EU DPP Mandatory Deadline',
  'ESPR Regulation:(EU) 2024/1781',
  'CRMA Regulation:(EU) 2024/1252',
]
const HERO_TYPING_TEXTS = ['Post Quantum Secured', 'Agentic AI']

// ── Canvas background (particle network) ─────────────────────────────────
function HeroBgCanvas() {
  const ref = React.useRef<HTMLCanvasElement>(null)
  React.useEffect(() => {
    const c = ref.current; if (!c) return
    const ctx = c.getContext('2d')!; let raf: number
    const resize = () => { c.width = c.offsetWidth; c.height = c.offsetHeight }
    resize(); window.addEventListener('resize', resize)
    const N = 55
    const nodes = Array.from({ length: N }, () => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      vx: (Math.random() - .5) * .42, vy: (Math.random() - .5) * .42,
      r: Math.random() * 1.3 + .7,
    }))
    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height)
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy
        if (n.x < 0 || n.x > c.width)  n.vx *= -1
        if (n.y < 0 || n.y > c.height) n.vy *= -1
      })
      for (let i = 0; i < N; i++) for (let j = i+1; j < N; j++) {
        const a = nodes[i], b = nodes[j], d = Math.hypot(a.x-b.x, a.y-b.y)
        if (d < 130) { ctx.beginPath(); ctx.strokeStyle = `rgba(255,255,255,${(1-d/130)*0.16})`; ctx.lineWidth=.5; ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke() }
      }
      nodes.forEach(n => { ctx.beginPath(); ctx.arc(n.x,n.y,n.r,0,Math.PI*2); ctx.fillStyle='rgba(255,255,255,0.5)'; ctx.fill() })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} style={{ position:'absolute', inset:0, width:'100%', height:'100%' }} aria-hidden="true" />
}

// ── Coded nav bar SVG (replaces nav-top-notxt.svg 20MB) ───────────────────
function NavBarSVG() {
  return (
    <svg
      viewBox="0 0 1905 159"
      style={{ position:'absolute', top:0, left:0, width:'100%', height:'auto', zIndex:2 }}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      {/* Dark nav band background */}
      <rect x="0" y="0" width="1905" height="159" fill="#000000" />
      {/* Bottom border of nav */}
      <line x1="0" y1="158.5" x2="1905" y2="158.5" stroke="white" strokeWidth="1" />
      {/* Vertical dividers between nav columns */}
      <line x1="687" y1="0" x2="687" y2="159" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      <line x1="1000" y1="0" x2="1000" y2="159" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      <line x1="1333" y1="0" x2="1333" y2="159" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      <line x1="1665" y1="0" x2="1665" y2="159" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      {/* Logo area right border */}
      <line x1="343" y1="0" x2="343" y2="159" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      {/* Subtle horizontal mid-line */}
      <line x1="343" y1="28" x2="1905" y2="28" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
    </svg>
  )
}

// ── Coded LW3 Logo SVG (replaces Latest updated logo.svg) ────────────────
function LW3LogoSVG({ style }: { style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 340 64" style={{ width:'100%', height:'auto', display:'block', ...style }} aria-label="LW3 — Accelerating Sustainable Traceability">
      <text x="0" y="52" fontFamily="'D-DIN-Bold','D-DIN',sans-serif" fontSize="60" fill="#ffffff" letterSpacing="-1">LW3</text>
      <text x="0" y="64" fontFamily="'D-DINCondensed','D-DIN',sans-serif" fontSize="10" fill="rgba(255,255,255,0.45)" letterSpacing="3">ACCELERATING SUSTAINABLE TRACEABILITY</text>
    </svg>
  )
}

// ── Mobile Hero ────────────────────────────────────────────────────────────
function MobileHero({ typed, regIdx }: { typed: string; regIdx: number }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <section aria-label="Hero" style={{ minHeight:'100svh', background:'#000', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', inset:0, zIndex:0 }}><HeroBgCanvas /></div>
      <div style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.62)', zIndex:1 }} />
      {/* Mobile nav */}
      <header style={{ position:'relative', zIndex:10, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'1.25rem 1.25rem', borderBottom:'1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ width:'120px' }}><LW3LogoSVG /></div>
        <button onClick={() => setMenuOpen(v=>!v)} aria-label={menuOpen?'Close menu':'Open menu'} aria-expanded={menuOpen}
          style={{ background:'none', border:'none', cursor:'pointer', padding:'4px', display:'flex', flexDirection:'column', gap:'5px' }}>
          {[0,1,2].map(i => (
            <span key={i} style={{ display:'block', height:'1.5px', background:'#fff', borderRadius:'1px',
              width: i===1 ? (menuOpen?'0':'16px') : '22px',
              transform: menuOpen ? (i===0 ? 'translateY(6.5px) rotate(45deg)' : i===2 ? 'translateY(-6.5px) rotate(-45deg)' : 'none') : 'none',
              transition:'all 0.25s' }} />
          ))}
        </button>
      </header>
      {menuOpen && (
        <nav aria-label="Mobile navigation" style={{ position:'relative', zIndex:10, background:'rgba(0,0,0,0.97)', borderBottom:'1px solid rgba(255,255,255,0.1)', padding:'1.25rem 1.25rem', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.5rem 2rem' }}>
          {MOBILE_NAV_COLS.map(col => (
            <div key={col.title}>
              <p style={{ fontFamily:"'D-DINCondensed-Bold',sans-serif", fontSize:'10px', letterSpacing:'0.2em', textTransform:'uppercase', color:'#fff', marginBottom:'0.5rem' }}>{col.title}</p>
              <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:'10px' }}>
                {col.links.map(link => (
                  <li key={link.label}><a href={`#${link.target}`} style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'12px', letterSpacing:'0.1em', textTransform:'uppercase', color:'rgba(255,255,255,0.6)', textDecoration:'none' }}
                    onClick={e => { e.preventDefault(); setMenuOpen(false); scrollToSection(link.target) }}>{link.label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      )}
      <div style={{ position:'relative', zIndex:2, padding:'3rem 1.25rem 3rem', display:'flex', flexDirection:'column', minHeight:'calc(100svh - 64px)' }}>
        <div style={{ flex:1, display:'flex', flexDirection:'column', justifyContent:'center' }}>
          <p style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'13px', letterSpacing:'0.25em', textTransform:'uppercase', marginBottom:'0.75rem', minHeight:'1.4em', color:'#fff' }}>
            {typed}<span style={{ borderRight:'2px solid #fff', marginLeft:'2px', animation:'blink 0.7s step-end infinite' }} />
          </p>
          <h1 style={{ fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'clamp(2.4rem,11vw,3.5rem)', textTransform:'uppercase', letterSpacing:'-0.01em', lineHeight:1, marginBottom:'1.5rem', color:'#fff' }}>
            Battery Passport
          </h1>
          <p style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'11px', letterSpacing:'0.25em', textTransform:'uppercase', marginBottom:'0.25rem', color:'rgba(255,255,255,0.5)' }}>for</p>
          <p style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'12px', letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:'2rem', color:'#fff' }}>{REGULATION_ITEMS[regIdx]}</p>
          <p style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'14px', lineHeight:1.6, color:'rgba(255,255,255,0.8)', marginBottom:'2.5rem', maxWidth:'320px' }}>
            Digital compliance infrastructure to issue, manage &amp; verify battery passports to meet Global Battery Regulation requirements
          </p>
          <button onClick={openBookDemo} className="lw3-cta-btn" style={{ padding:'14px 28px', fontSize:'12px', letterSpacing:'0.08em', alignSelf:'flex-start' }}>Book a Demo</button>
        </div>
      </div>
    </section>
  )
}

// ── Desktop Hero ────────────────────────────────────────────────────────────
const NAV_LINK: React.CSSProperties = { position:'absolute', fontFamily:"'D-DINCondensed','D-DIN',sans-serif", fontSize:'var(--fs-nav)', fontWeight:400, textTransform:'lowercase', fontVariant:'small-caps', letterSpacing:'0.1em', color:'#ffffff', textDecoration:'none', whiteSpace:'nowrap', lineHeight:1.1, zIndex:3 }
const DATE_LINK: React.CSSProperties = { position:'absolute', fontFamily:"'D-DINCondensed','D-DIN',sans-serif", fontSize:'var(--fs-nav-sub)', fontWeight:400, letterSpacing:'0.1em', color:'#ffffff', textDecoration:'none', whiteSpace:'nowrap', lineHeight:1.1, zIndex:3, transition:'color 0.15s ease' }
const HERO_NAV_LINKS = [
  { label:'Product',    left:'36.06%', target:'snap-bpap'    },
  { label:'Technology', left:'52.49%', target:'snap-madpp-0' },
  { label:'Regulation', left:'69.92%', target:'snap-gap'     },
  { label:'About',      left:'87.45%', target:'snap-bqegvir' },
]
const PROD_SUBS  = [{ text:'battery passport', top:'9.47%', target:'snap-bpap' }, { text:'reverse logistics', top:'10.88%', target:'snap-ydnlyc' }, { text:'compliance automation', top:'12.29%', target:'snap-uybpcer' }]
const TECH_SUBS  = [{ text:'agentic ai intelligence', top:'10.61%', target:'snap-madpp-0' }, { text:'pq secure blockchain', top:'12.02%', target:'snap-madpp-0' }]
const REG_SUBS   = [{ text:'eubr enters force', top:'4.96%', target:'snap-gap' }, { text:'carbon declarations', top:'6.37%', target:'snap-gap' }, { text:'implementation window', top:'7.78%', target:'snap-gap' }, { text:'full dpp mandatory', top:'9.20%', target:'snap-gap' }, { text:'eu pq mandate', top:'10.61%', target:'snap-gap' }, { text:'circular economy phase', top:'12.02%', target:'snap-gap' }]
const ABOUT_SUBS: { text:string; top:string; target:string|null }[] = [{ text:'our pilots', top:'7.78%', target:'snap-uybpcer' }, { text:'book a demo', top:'9.20%', target:null }, { text:'awards', top:'10.61%', target:'snap-bqegvir-2' }, { text:'contact us', top:'12.02%', target:'contact' }]

export default function HeroNavSection() {
  const [regIdx, setRegIdx] = useState(0)
  const [typed,  setTyped]  = useState('')
  const [isMobile, setIsMobile] = useState(window.innerWidth < 769)
  useEffect(() => { const c = () => setIsMobile(window.innerWidth < 769); window.addEventListener('resize', c); return () => window.removeEventListener('resize', c) }, [])
  useEffect(() => { const t = setInterval(() => setRegIdx(i => (i+1) % REGULATION_ITEMS.length), 3000); return () => clearInterval(t) }, [])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setTyped(HERO_TYPING_TEXTS[0]); return }
    let ti = 0, ci = 0; let tmr: ReturnType<typeof setTimeout>
    const go = () => {
      const cur = HERO_TYPING_TEXTS[ti]
      if (ci <= cur.length) { setTyped(cur.slice(0,ci)); ci++; tmr = setTimeout(go, 80) }
      else { tmr = setTimeout(() => { const e = () => { ci--; setTyped(cur.slice(0,ci)); if (ci > 0) tmr = setTimeout(e,40); else { ti = (ti+1) % HERO_TYPING_TEXTS.length; tmr = setTimeout(go,400) } }; tmr = setTimeout(e,1500) }, 0) }
    }; go(); return () => clearTimeout(tmr)
  }, [])

  if (isMobile) return <MobileHero typed={typed} regIdx={regIdx} />

  return (
    <section className="relative w-full" style={{ aspectRatio:'1905 / 1089' }} aria-label="Hero">
      <style>{`@keyframes wheelIn { from { transform:translateY(110%); opacity:0; } to { transform:translateY(0); opacity:1; } }`}</style>
      {/* Nav bar — coded SVG */}
      <NavBarSVG />
      {/* Hero background canvas */}
      <div className="absolute left-0 right-0 overflow-hidden bg-black" style={{ top:'14.6%', bottom:0 }}>
        <HeroBgCanvas />
        <div className="absolute inset-0" style={{ background:'rgba(0,0,0,0.55)' }} />
      </div>
      {/* Logo */}
      <div style={{ position:'absolute', left:'8.14%', top:'7.53%', transform:'translateY(-50%)', width:'18.11%', zIndex:3 }}>
        <LW3LogoSVG />
      </div>
      {/* Typing text */}
      <p style={{ position:'absolute', left:'7.93%', top:'27.79%', fontFamily:"'D-DINCondensed','D-DIN',sans-serif", fontSize:'var(--fs-subhead)', fontWeight:400, lineHeight:1, letterSpacing:'0.28em', color:'#ffffff', textTransform:'uppercase', whiteSpace:'nowrap', margin:0, zIndex:2, minHeight:'1.2em' }}>
        {typed}<span style={{ borderRight:'2px solid #fff', marginLeft:'2px', animation:'blink 0.7s step-end infinite' }} aria-hidden="true" />
      </p>
      {/* H1 */}
      <h1 style={{ position:'absolute', left:'7.72%', top:'32.38%', fontFamily:"'D-DIN-Bold','D-DIN',sans-serif", fontSize:'var(--fs-hero-h1)', fontWeight:700, lineHeight:1, letterSpacing:'-0.01em', color:'#ffffff', textTransform:'uppercase', whiteSpace:'nowrap', margin:0, zIndex:2 }}>
        Battery Passport
      </h1>
      {/* for + rotating regulation */}
      <p style={{ position:'absolute', left:'7.93%', top:'41.35%', margin:0, zIndex:2, display:'flex', alignItems:'center', gap:'0.5em', whiteSpace:'nowrap' }}>
        <span style={{ fontFamily:"'Cormorant Garamond',Georgia,serif", fontStyle:'italic', fontSize:'var(--fs-body-lg)', color:'#ffffff' }}>for</span>
        <span style={{ overflow:'hidden', display:'inline-block', lineHeight:1.2 }}>
          <span key={regIdx} style={{ display:'block', fontFamily:"'D-DINCondensed','D-DIN',sans-serif", fontSize:'var(--fs-body-lg)', fontWeight:400, letterSpacing:'0.05em', color:'#ffffff', textTransform:'uppercase', animation:'wheelIn 1.4s cubic-bezier(0.16,1,0.3,1) forwards' }}>
            {REGULATION_ITEMS[regIdx]}
          </span>
        </span>
      </p>
      {/* Description */}
      <p style={{ position:'absolute', left:'8.30%', top:'69.33%', width:'29.97%', fontFamily:"'D-DINCondensed','D-DIN',sans-serif", fontSize:'var(--fs-body-lg)', fontWeight:400, lineHeight:1.5, color:'#ffffff', margin:0, zIndex:2 }}>
        Digital compliance Infrastructure to issue, manage &amp; verify battery passports to meet Global Battery Regulation requirements
      </p>
      {/* Book a Demo */}
      <button onClick={openBookDemo} className="lw3-cta-btn" style={{ position:'absolute', left:'8.14%', top:'78.76%', width:'11.02%', height:'5.42%', fontSize:'var(--fs-body-lg)', fontWeight:400, letterSpacing:'0.08em', textTransform:'uppercase', whiteSpace:'nowrap', zIndex:2 }} aria-label="Book a product demo">Book a Demo</button>
      {/* Nav links */}
      {HERO_NAV_LINKS.map(({ label, left, target }) => (
        <a key={label} href={`#${target}`} onClick={e => { e.preventDefault(); scrollToSection(target) }} style={{ ...NAV_LINK, left, top:'1.47%' }} aria-label={`Navigate to ${label} section`}>{label}</a>
      ))}
      {PROD_SUBS.map(({text,top,target}) => <a key={text} href={`#${target}`} className="nav-sub" onClick={e=>{e.preventDefault();scrollToSection(target)}} style={{...DATE_LINK,left:'36.06%',top}}>{text}</a>)}
      {TECH_SUBS.map(({text,top,target}) => <a key={text} href={`#${target}`} className="nav-sub" onClick={e=>{e.preventDefault();scrollToSection(target)}} style={{...DATE_LINK,left:'52.49%',top}}>{text}</a>)}
      {REG_SUBS.map(({text,top,target}) => <a key={text} href={`#${target}`} className="nav-sub" onClick={e=>{e.preventDefault();scrollToSection(target)}} style={{...DATE_LINK,left:'69.92%',top}}>{text}</a>)}
      {ABOUT_SUBS.map(({text,top,target}) => (
        <a key={text} href={target?`#${target}`:'#book-demo'} className="nav-sub"
          onClick={e=>{ e.preventDefault(); if(!target) openBookDemo(); else if(target==='contact') openContact(); else scrollToSection(target) }}
          style={{...DATE_LINK,left:'87.45%',top}}>{text}</a>
      ))}
    </section>
  )
}
