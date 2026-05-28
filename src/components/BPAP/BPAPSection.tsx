// BPAP — Agentic Battery Passport
// Canvas background (dense particle field, lower opacity than hero), typing animation, mobile-first
import { useState, useEffect, useRef } from 'react'
import { openBookDemo } from '../BookDemo/BookDemoModal'

function BPAPCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current; if (!c) return
    const ctx = c.getContext('2d')!; let raf: number
    const resize = () => { c.width = c.offsetWidth; c.height = c.offsetHeight }
    resize(); window.addEventListener('resize', resize)
    // Denser, slower, dimmer than hero
    const N = 80
    const nodes = Array.from({ length: N }, () => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
      r: Math.random() * 1.2 + .5,
    }))
    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height)
      nodes.forEach(n => { n.x += n.vx; n.y += n.vy; if (n.x<0||n.x>c.width) n.vx*=-1; if(n.y<0||n.y>c.height) n.vy*=-1 })
      for (let i = 0; i < N; i++) for (let j = i+1; j < N; j++) {
        const a = nodes[i], b = nodes[j], d = Math.hypot(a.x-b.x, a.y-b.y)
        if (d < 110) { ctx.beginPath(); ctx.strokeStyle = `rgba(255,255,255,${(1-d/110)*0.10})`; ctx.lineWidth=.4; ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke() }
      }
      nodes.forEach(n => { ctx.beginPath(); ctx.arc(n.x,n.y,n.r,0,Math.PI*2); ctx.fillStyle='rgba(255,255,255,0.35)'; ctx.fill() })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} style={{ position:'absolute', inset:0, width:'100%', height:'100%' }} aria-hidden="true" />
}

const BPAP_LINES = ['Material to market visibility', 'Structured compliance records', 'Product-level emissions intelligence', 'End-of-life and reverse flow coordination']

export default function BPAPSection() {
  const [visibleLines, setVisibleLines] = useState<string[]>([])
  const [currentTyped, setCurrentTyped] = useState('')
  const [isMobile, setIsMobile] = useState(window.innerWidth < 769)
  useEffect(() => { const c = () => setIsMobile(window.innerWidth < 769); window.addEventListener('resize',c); return () => window.removeEventListener('resize',c) }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setVisibleLines(BPAP_LINES); return }
    let ti = 0, ci = 0; let tmr: ReturnType<typeof setTimeout>
    const go = () => {
      const cur = BPAP_LINES[ti]
      if (ci <= cur.length) { setCurrentTyped(cur.slice(0,ci)); ci++; tmr = setTimeout(go,60) }
      else {
        setVisibleLines(prev => [...prev, cur]); setCurrentTyped(''); ti++; ci=0
        if (ti < BPAP_LINES.length) { tmr = setTimeout(go,300) }
        else { tmr = setTimeout(() => { const clr = (rem: number) => { setVisibleLines(p=>p.slice(0,rem)); if(rem>0) tmr=setTimeout(()=>clr(rem-1),150); else { ti=0;ci=0;tmr=setTimeout(go,500) } }; clr(BPAP_LINES.length-1) }, 2000) }
      }
    }; go(); return () => clearTimeout(tmr)
  }, [])

  if (isMobile) {
    return (
      <section style={{ background:'#000', position:'relative', overflow:'hidden', padding:'3.5rem 1.25rem', minHeight:'60vw' }} aria-label="Agentic Battery Passport">
        <BPAPCanvas />
        <div style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.6)' }} />
        <div style={{ position:'relative', zIndex:2 }}>
          <p style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'12px', letterSpacing:'0.28em', textTransform:'uppercase', color:'#fff', marginBottom:'0.5rem' }}>AGENTIC</p>
          <h2 style={{ fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'clamp(2rem,10vw,3rem)', textTransform:'uppercase', letterSpacing:'7px', lineHeight:1.05, color:'#fff', marginBottom:'2rem' }}>BATTERY<br/>PASSPORT</h2>
          <div style={{ marginBottom:'2rem' }}>
            {visibleLines.map((l,i) => <p key={i} style={{ fontFamily:"'D-DINCondensed-Bold','D-DINCondensed',sans-serif", fontSize:'clamp(0.9rem,4vw,1.2rem)', color:'#fff', lineHeight:1.3, margin:'0 0 8px' }}>{l}</p>)}
            {currentTyped && <p style={{ fontFamily:"'D-DINCondensed-Bold','D-DINCondensed',sans-serif", fontSize:'clamp(0.9rem,4vw,1.2rem)', color:'#fff', lineHeight:1.3, margin:0 }}>{currentTyped}<span style={{ borderRight:'2px solid #fff', marginLeft:'2px', animation:'blink 0.7s step-end infinite' }} /></p>}
          </div>
          <button onClick={openBookDemo} className="lw3-cta-btn" style={{ padding:'14px 28px', fontSize:'12px', letterSpacing:'0.08em', border:'2px solid #ffffff' }}>Book a Demo</button>
        </div>
      </section>
    )
  }

  return (
    <section className="relative w-full" style={{ aspectRatio:'1905 / 1026' }} aria-label="Agentic Battery Passport">
      <div className="absolute inset-0" aria-hidden="true" style={{ background:'#000', zIndex:0 }}>
        <BPAPCanvas />
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 70% 60% at 30% 50%, rgba(30,30,30,0.92) 0%, rgba(0,0,0,0.85) 100%)', animation:'bpapPulse 6s ease-in-out infinite' }} />
        <div style={{ position:'absolute', inset:0, background:'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.012) 3px, rgba(255,255,255,0.012) 4px)' }} />
      </div>
      <style>{`@keyframes bpapPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.85;transform:scale(1.03)}}`}</style>

      <p className="absolute text-[#f5f2ec] whitespace-nowrap" style={{ zIndex:1, left:'8.82%', top:'8.48%', fontFamily:"'D-DIN',sans-serif", fontSize:'var(--fs-subhead)', fontWeight:'normal', lineHeight:1.1, letterSpacing:'4px', margin:0 }}>AGENTIC</p>
      <h2 className="absolute text-[#f5f2ec]" style={{ zIndex:1, left:'8.77%', top:'14.72%', fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'var(--fs-hero-h1)', fontWeight:'normal', lineHeight:1.1, letterSpacing:'7px', margin:0 }}>BATTERY<br/>PASSPORT</h2>
      <button onClick={openBookDemo} className="lw3-cta-btn" aria-label="Book a battery passport demo" style={{ position:'absolute', zIndex:1, left:'8.19%', top:'85.87%', width:'10.92%', height:'5.56%', fontSize:'var(--fs-body-lg)', fontWeight:'normal', letterSpacing:'1.19px', textTransform:'uppercase', border:'2px solid #ffffff' }}>Book a Demo</button>
      <div style={{ position:'absolute', left:'60%', top:'45%', transform:'translateY(-50%)', width:'31.86%', display:'flex', flexDirection:'column', gap:'0.6vw', zIndex:1, textAlign:'right' }}>
        {visibleLines.map((line, i) => <p key={i} style={{ margin:0, fontFamily:"'D-DINCondensed-Bold',sans-serif", fontSize:'clamp(14px,1.68vw,32px)', fontWeight:'normal', lineHeight:1.3, color:'#ffffff' }}>{line}</p>)}
        {currentTyped && <p style={{ margin:0, fontFamily:"'D-DINCondensed-Bold',sans-serif", fontSize:'clamp(14px,1.68vw,32px)', fontWeight:'normal', lineHeight:1.3, color:'#ffffff' }}>{currentTyped}<span style={{ borderRight:'2px solid #ffffff', marginLeft:'2px', animation:'blink 0.7s step-end infinite' }} aria-hidden="true" /></p>}
      </div>
    </section>
  )
}
