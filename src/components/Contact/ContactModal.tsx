// ContactModal — Fixes: focus trap, ARIA roles, htmlFor labels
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

export function openContact() {
  window.dispatchEvent(new CustomEvent('open-contact'))
}

export default function ContactModal() {
  const [open, setOpen]             = useState(false)
  const [name, setName]             = useState('')
  const [email, setEmail]           = useState('')
  const [organisation, setOrg]      = useState('')
  const [subject, setSubject]       = useState('')
  const [message, setMessage]       = useState('')

  const modalRef   = useRef<HTMLDivElement>(null)
  const closeBtn   = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const close = useCallback(() => {
    setOpen(false)
    triggerRef.current?.focus()
  }, [])

  useEffect(() => {
    const handler = () => {
      triggerRef.current = document.activeElement as HTMLElement
      setOpen(true)
    }
    window.addEventListener('open-contact', handler)
    return () => window.removeEventListener('open-contact', handler)
  }, [])

  useEffect(() => {
    if (!open) return
    setTimeout(() => closeBtn.current?.focus(), 50)

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { close(); return }
      if (e.key !== 'Tab') return
      const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
        'button, input, textarea, [tabindex]:not([tabindex="-1"])'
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
      aria-labelledby="contact-title"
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
              Contact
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
          <h2 id="contact-title" style={{ fontFamily: "'D-DIN-Bold', 'D-DIN', sans-serif", fontSize: '2.5rem', fontWeight: 700, color: '#ffffff', margin: '12px 0 0' }}>
            Get in touch.
          </h2>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }} />

        <form onSubmit={e => e.preventDefault()} style={{ padding: '32px 40px 28px' }} noValidate>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div>
              <label htmlFor="ct-name" style={LABEL}>Name</label>
              <input id="ct-name" style={INPUT} placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div>
              <label htmlFor="ct-org" style={LABEL}>Organisation</label>
              <input id="ct-org" style={INPUT} placeholder="Company or institution" value={organisation} onChange={e => setOrg(e.target.value)} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div>
              <label htmlFor="ct-email" style={LABEL}>Email</label>
              <input id="ct-email" type="email" style={INPUT} placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div>
              <label htmlFor="ct-subject" style={LABEL}>Subject</label>
              <input id="ct-subject" style={INPUT} placeholder="How can we help?" value={subject} onChange={e => setSubject(e.target.value)} />
            </div>
          </div>

          <div style={{ marginBottom: '28px' }}>
            <label htmlFor="ct-message" style={LABEL}>Message</label>
            <textarea
              id="ct-message"
              rows={5}
              placeholder="Tell us what you're working on..."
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
            Send message
          </button>

          <p style={{ fontFamily: "'D-DIN', sans-serif", fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', lineHeight: 1.6, margin: 0 }}>
            We typically respond within one business day. For urgent matters, reach us directly at hello@logisticsw3.com
          </p>
        </form>
      </div>
    </div>
  )
}
