// Insight Section — replaces insight-nobg.svg and 3 webp blog cover images
// Mobile-first stacked cards
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

// Abstract SVG blog cover art — unique per card, all coded
function BlogCoverSVG1() { // Card 1: Circuit traces
  return (
    <svg viewBox="0 0 640 480" style={{ width:'100%', height:'100%' }} aria-hidden="true">
      <rect width="640" height="480" fill="#080808" />
      {/* Circuit board traces */}
      <path d="M80 80 H 200 V 160 H 350 V 80 H 480 V 200 H 560" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
      <path d="M80 200 H 160 V 320 H 280 V 240 H 400 V 360 H 560" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
      <path d="M80 360 H 220 V 280 H 340 V 400 H 480 V 360 H 560" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
      {/* Node dots */}
      {[[200,80],[350,160],[480,80],[280,320],[400,240],[200,200],[340,400]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="6" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
      ))}
      {[[200,80],[350,160],[280,320],[400,240]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="rgba(255,255,255,0.5)" />
      ))}
      {/* EU regulation text */}
      <text x="60" y="430" fill="rgba(255,255,255,0.18)" fontSize="36" fontFamily="'D-DIN-Bold','D-DIN',sans-serif" letterSpacing="2">EUBR 2023</text>
    </svg>
  )
}

function BlogCoverSVG2() { // Card 2: Stacked token/coin shapes
  return (
    <svg viewBox="0 0 640 480" style={{ width:'100%', height:'100%' }} aria-hidden="true">
      <rect width="640" height="480" fill="#060606" />
      {/* Stacked ellipses (coins) */}
      {[0,1,2,3,4,5].map(i => {
        const y = 280 - i*38, ry = 22
        const fill = i === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.06)'
        const stroke = i === 5 ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.2)'
        return (
          <g key={i}>
            <ellipse cx="320" cy={y+ry} rx="140" ry={ry} fill={fill} stroke={stroke} strokeWidth="1" />
            {i > 0 && <rect x="180" y={y} width="280" height={ry} fill={fill} />}
            {i > 0 && <ellipse cx="320" cy={y} rx="140" ry={ry} fill="rgba(0,0,0,0.5)" stroke={stroke} strokeWidth="1" />}
          </g>
        )
      })}
      {/* Center text */}
      <text x="320" y="135" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="14" fontFamily="'D-DINCondensed','D-DIN',sans-serif" letterSpacing="4">eRUPEE · USDC</text>
      {/* Arrow down */}
      <path d="M320 320 L320 380 M305 365 L320 380 L335 365" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round" />
      <text x="320" y="430" textAnchor="middle" fill="rgba(255,255,255,0.15)" fontSize="32" fontFamily="'D-DIN-Bold',sans-serif" letterSpacing="2">FINANCE</text>
    </svg>
  )
}

function BlogCoverSVG3() { // Card 3: Neural mesh
  const pts = [[120,80],[280,60],[440,90],[580,70],[100,180],[240,200],[380,160],[520,190],[150,300],[300,280],[460,310],[600,290],[180,400],[340,380],[500,410]]
  const edges = [[0,1],[1,2],[2,3],[0,4],[1,5],[2,6],[3,7],[4,5],[5,6],[6,7],[4,8],[5,9],[6,10],[7,11],[8,9],[9,10],[10,11],[9,13],[10,14],[8,12],[12,13],[13,14]]
  return (
    <svg viewBox="0 0 640 480" style={{ width:'100%', height:'100%' }} aria-hidden="true">
      <rect width="640" height="480" fill="#070707" />
      {edges.map(([a,b],i) => (
        <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
      ))}
      {pts.map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r={i%3===0?5:3.5} fill="rgba(255,255,255,0.45)" />
      ))}
      <text x="60" y="452" fill="rgba(255,255,255,0.16)" fontSize="32" fontFamily="'D-DIN-Bold','D-DIN',sans-serif" letterSpacing="2">AGENTIC AI</text>
    </svg>
  )
}

const BLOGS = [
  { id:'1', tags:['Regulatory Intelligence','Post-Quantum Security'], date:'April 2026', title:'Compliant by design', desc:"How LW3's Battery Passport Meets Europe's Twin Regulatory Frontier", Cover: BlogCoverSVG1 },
  { id:'2', tags:['Embedded Finance','Battery Passport'], date:'April 2026', title:'Programmable Money Meets the Battery Passport', desc:'How eRupee and USDC Unlock Financial Traceability and an EoL Marketplace', Cover: BlogCoverSVG2 },
  { id:'3', tags:['Agentic AI','Battery Regulation'], date:'April 2026', title:'The Intelligent Passport', desc:'How Agentic AI Transforms EU Battery Compliance from Record-Keeping to Real-Time Intelligence', Cover: BlogCoverSVG3 },
]

const TAG_STYLE: React.CSSProperties = { position:'absolute', top:'33.19%', width:'9.19%', height:'2.81%', background:'#ffffff', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'D-DINCondensed',sans-serif", fontSize:'clamp(10px,0.68vw,13px)', color:'#000000', whiteSpace:'nowrap' }

function ReadMoreBtn({ left, blogId, title }: { left:string; blogId:string; title:string }) {
  const [hovered, setHovered] = useState(false)
  return (
    <Link to={`/blog/${blogId}`} aria-label={`Read more: ${title}`}
      style={{ position:'absolute', top:'77.22%', left, width:'7.98%', height:'4.04%', border:'2px solid #ffffff', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'D-DIN',sans-serif", fontSize:'clamp(10px,0.84vw,16px)', letterSpacing:'0.1em', textTransform:'uppercase', textDecoration:'none', cursor:'pointer', transition:'background 0.2s ease, color 0.2s ease', background:hovered?'#ffffff':'transparent', color:hovered?'#000000':'#ffffff' }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>READ MORE</Link>
  )
}

const CARD_MAX_WIDTH = '24.09%'
const BLOGS_DESKTOP = [
  { ...BLOGS[0], left:'8.14%',  tag1left:'8.14%',  tag2left:'17.87%' },
  { ...BLOGS[1], left:'41.47%', tag1left:'41.47%', tag2left:'51.21%' },
  { ...BLOGS[2], left:'74.80%', tag1left:'74.80%', tag2left:'84.54%' },
]

export default function InsightSection() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 769)
  React.useEffect(() => { const c = () => setIsMobile(window.innerWidth < 769); window.addEventListener('resize',c); return () => window.removeEventListener('resize',c) }, [])

  if (isMobile) {
    return (
      <section style={{ background:'#000', padding:'3rem 1.25rem' }} aria-label="Insight">
        <p style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'11px', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.5)', marginBottom:'0.75rem' }}>Insight</p>
        <h2 style={{ fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'clamp(1.6rem,8vw,2.5rem)', textTransform:'uppercase', color:'#fff', lineHeight:1.05, marginBottom:'2.5rem' }}>
          You Can Act on Data You Can Trust
        </h2>
        <div style={{ display:'flex', flexDirection:'column', gap:'2rem' }}>
          {BLOGS.map(({ id, tags, date, title, desc, Cover }) => (
            <article key={id} style={{ border:'1px solid rgba(255,255,255,0.15)' }}>
              <div style={{ height:'200px', overflow:'hidden' }}><Cover /></div>
              <div style={{ padding:'1.25rem' }}>
                <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap', marginBottom:'0.75rem' }}>
                  {tags.map(t => <span key={t} style={{ background:'#fff', color:'#000', fontFamily:"'D-DINCondensed',sans-serif", fontSize:'10px', letterSpacing:'0.1em', textTransform:'uppercase', padding:'3px 8px' }}>{t}</span>)}
                </div>
                <p style={{ fontFamily:"'D-DINCondensed',sans-serif", fontSize:'11px', letterSpacing:'0.1em', textTransform:'uppercase', color:'rgba(255,255,255,0.45)', marginBottom:'0.5rem' }}>{date} · LW3 Insights</p>
                <h3 style={{ fontFamily:"'D-DINCondensed-Bold','D-DINCondensed',sans-serif", fontSize:'clamp(1rem,5vw,1.3rem)', color:'#fff', lineHeight:1.2, marginBottom:'0.75rem' }}>{title}</h3>
                <p style={{ fontFamily:"'D-DIN',sans-serif", fontSize:'clamp(0.75rem,3vw,0.9rem)', lineHeight:1.6, color:'rgba(255,255,255,0.7)', marginBottom:'1.25rem' }}>{desc}</p>
                <Link to={`/blog/${id}`} style={{ display:'inline-flex', border:'1px solid #fff', color:'#fff', fontFamily:"'D-DIN',sans-serif", fontSize:'11px', letterSpacing:'0.1em', textTransform:'uppercase', padding:'10px 20px', textDecoration:'none', transition:'all 0.2s' }}>Read More</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="relative w-full" style={{ aspectRatio:'1905 / 891', background:'#000000' }} aria-label="Insight you can act on data you can trust">
      {/* Section heading — coded directly */}
      <h2 className="absolute" style={{ left:'8.14%', top:'3.14%', maxWidth:'54.44%', fontFamily:"'D-DIN-Bold',sans-serif", fontSize:'var(--fs-hero-h1)', lineHeight:1.05, color:'#ffffff', textTransform:'uppercase', letterSpacing:'0.01em', margin:0, zIndex:2 }}>
        insight you can act on data you can trust
      </h2>

      {/* Blog cover visuals — coded SVGs */}
      <div style={{ position:'absolute', top:'23.46%', left:0, width:'33.33%', height:'76.54%', overflow:'hidden' }}><BlogCoverSVG1 /></div>
      <div style={{ position:'absolute', top:'23.46%', left:'33.33%', width:'33.33%', height:'76.54%', overflow:'hidden' }}><BlogCoverSVG2 /></div>
      <div style={{ position:'absolute', top:'23.46%', left:'66.67%', width:'33.33%', height:'76.54%', overflow:'hidden' }}><BlogCoverSVG3 /></div>

      {/* Blog cards */}
      {BLOGS_DESKTOP.map((blog, i) => (
        <article key={i} aria-label={blog.title}>
          <span style={{ ...TAG_STYLE, left:blog.tag1left }}>{blog.tags[0]}</span>
          <span style={{ ...TAG_STYLE, left:blog.tag2left }}>{blog.tags[1]}</span>
          <time style={{ position:'absolute', left:blog.left, top:'39.77%', maxWidth:CARD_MAX_WIDTH, fontFamily:"'D-DIN',sans-serif", fontSize:'clamp(10px,0.84vw,16px)', lineHeight:1.4, color:'#ffffff' }}>{blog.date} · LW3 Insights</time>
          <h3 style={{ position:'absolute', left:blog.left, top: i===1?'43.86%':i===2?'44.06%':'45.99%', maxWidth:CARD_MAX_WIDTH, margin:0, fontFamily:"'D-DINCondensed-Bold','D-DINCondensed',sans-serif", fontSize:'clamp(14px,1.68vw,32px)', lineHeight:1.15, color:'#ffffff' }}>{blog.title}</h3>
          <p style={{ position:'absolute', left:blog.left, top:'58.75%', maxWidth:CARD_MAX_WIDTH, fontFamily:"'D-DIN',sans-serif", fontSize:'clamp(12px,1.26vw,24px)', lineHeight:1.5, color:'#ffffff', margin:0 }}>{blog.desc}</p>
          <ReadMoreBtn left={blog.left} blogId={blog.id} title={blog.title} />
        </article>
      ))}
    </section>
  )
}
