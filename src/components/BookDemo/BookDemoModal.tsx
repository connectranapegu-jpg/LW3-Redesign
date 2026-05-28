import React, { useState, useEffect, useRef, useCallback } from 'react'

const LABEL: React.CSSProperties = {
  display: 'block',
  fontFamily: "'D-DINCondensed', 'D-DIN', sans-serif",
  fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase',
  color: 'rgba(255,255,255,0.45)', marginBottom: '8px',
}
const INPUT: React.CSSProperties = {
  width: '100%', background: '#0d0e1a',
  border: '1px solid rgba(255,255,255,0.12)', borderRadius: '0',
  padding: '14px 16px',
  fontFamily: "'D-DIN', sans-serif", fontSize: '1rem', color: '#ffffff',
  outline: 'none', boxSizing: 'border-box',
}
const CHEVRON = (
  <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
    <path d="M1 1l5 5 5-5" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
  </svg>
)

const ROLE_OPTIONS = ['Founder / C-Suite', 'Product Manager', 'Engineer', 'Sustainability Lead', 'Regulatory Affairs', 'Other']
const INTEREST_OPTIONS = ['Battery Passport', 'Reverse Logistics', 'Compliance Automation', 'Post-Quantum Security', 'General Inquiry']

function CustomSelect({ options, value, onChange, id }: {
  options: string[]; value: string; onChange: (v: string) => void; id?: string
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  return (
    <div ref={ref} style={{ position: 'relative', width: '100%' }} id={id}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        style={{
          ...INPUT, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          cursor: 'pointer', background: '#0d0e1a',
          color: value ? '#ffffff' : 'rgba(255,255,255,0.3)',
        }}
      >
        <span>{value || 'Select…'}</span>
        {CHEVRON}
      </button>
      {open && (
        <ul
          role="listbox"
          style={{
            position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 100,
            background: '#1a1b2e', border: '1px solid rgba(255,255,255,0.12)',
            listStyle: 'none', margin: 0, padding: 0,
          }}
        >
          {options.map(opt => (
            <li
              key={opt}
              role="option"
              aria-selected={value === opt}
              onClick={() => { onChange(opt); setOpen(false) }}
              style={{
                padding: '12px 16px', cursor: 'pointer',
                fontFamily: "'D-DIN', sans-serif", fontSize: '0.9rem', color: '#ffffff',
                background: value === opt ? 'rgba(255,255,255,0.08)' : 'transparent',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
              onMouseLeave={e => (e.currentTarget.style.background = value === opt ? 'rgba(255,255,255,0.08)' : 'transparent')}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function openBookDemo() {
  window.dispatchEvent(new CustomEvent('open-book-demo'))
}

export default function BookDemoModal() {
  const [open, setOpen]         = useState(false)
  const [name, setName]         = useState('')
  const [company, setCompany]   = useState('')
  const [email, setEmail]       = useState('')
  const [role, setRole]         = useState('')
  const [interest, setInterest] = useState('')
  const [message, setMessage]   = useState('')

  const modalRef    = useRef<HTMLDivElement>(null)
  const closeBtn    = useRef<HTMLButtonElement>(null)
  const triggerRef  = useRef<HTMLElement | null>(null)

  const close = useCallback(() => {
    setOpen(false)
    // Restore focus to the element that opened the modal
    triggerRef.current?.focus()
  }, [])

  useEffect(() => {
    const handler = () => {
      triggerRef.current = document.activeElement as HTMLElement
      setOpen(true)
    }
    window.addEventListener('open-book-demo', handler)
    return () => window.removeEventListener('open-book-demo', handler)
  }, [])

  useEffect(() => {
    if (!open) return
    // Focus first focusable element
    setTimeout(() => closeBtn.current?.focus(), 50)

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { close(); return }
      if (e.key !== 'Tab') return

      // Focus trap
      const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
        'button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
      )
      if (!focusable || focusable.length === 0) return
      const first = focusable[0], last = focusable[focusable.length - 1]
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus() }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [open, close])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-demo-title"
      onClick={e => { if (e.target === e.currentTarget) close() }}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(0,0,0,0.7)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px',
      }}
    >
      <div
        ref={modalRef}
        onClick={e => e.stopPropagation()}
        style={{
          background: '#13141f', width: '100%', maxWidth: '600px',
          maxHeight: '90vh', overflowY: 'auto', boxSizing: 'border-box',
        }}
      >
        <div style={{ padding: '32px 40px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span style={{ fontFamily: "'D-DINCondensed', sans-serif", fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)' }}>
              Request
            </span>
            <button
              ref={closeBtn}
              onClick={close}
              aria-label="Close dialog"
              style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.45)', fontSize: '1.4rem', cursor: 'pointer', lineHeight: 1, padding: 0 }}
            >
              ×
            </button>
          </div>
          <h2 id="book-demo-title" style={{ fontFamily: "'D-DIN-Bold', 'D-DIN', sans-serif", fontSize: '2.5rem', fontWeight: 700, color: '#ffffff', margin: '12px 0 0' }}>
            Book a demo.
          </h2>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }} />

        <form onSubmit={e => e.preventDefault()} style={{ padding: '32px 40px 28px' }} noValidate>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div>
              <label htmlFor="bd-name" style={LABEL}>Name</label>
              <input id="bd-name" style={INPUT} placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div>
              <label htmlFor="bd-company" style={LABEL}>Company</label>
              <input id="bd-company" style={INPUT} placeholder="Company name" value={company} onChange={e => setCompany(e.target.value)} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div>
              <label htmlFor="bd-email" style={LABEL}>Work Email</label>
              <input id="bd-email" type="email" style={INPUT} placeholder="Work email" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div>
              <label htmlFor="bd-role" style={LABEL}>Role</label>
              <CustomSelect id="bd-role" options={ROLE_OPTIONS} value={role} onChange={setRole} />
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label htmlFor="bd-interest" style={LABEL}>Primary Interest</label>
            <CustomSelect id="bd-interest" options={INTEREST_OPTIONS} value={interest} onChange={setInterest} />
          </div>

          <div style={{ marginBottom: '28px' }}>
            <label htmlFor="bd-message" style={LABEL}>Message</label>
            <textarea
              id="bd-message"
              rows={4}
              placeholder="Tell us where you are in your compliance journey..."
              style={{ ...INPUT, resize: 'vertical', fontFamily: "'D-DIN', sans-serif" }}
              value={message}
              onChange={e => setMessage(e.target.value)}
            />
          </div>

          <button
            type="submit"
            style={{
              width: '100%', padding: '18px', background: '#f0ede8', border: 'none',
              fontFamily: "'D-DIN', sans-serif", fontSize: '1rem', color: '#0d0e1a', cursor: 'pointer', marginBottom: '20px',
            }}
          >
            Send inquiry
          </button>

          <p style={{ fontFamily: "'D-DIN', sans-serif", fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', lineHeight: 1.6, margin: 0 }}>
            You do not need perfect data to begin. The first step is understanding where structure
            and traceability will create the most value.
          </p>
        </form>
      </div>
    </div>
  )
}
