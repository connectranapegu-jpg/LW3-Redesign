// Shared CTA button — white outline, inverts on hover, works as button or link.
// Replaces the 4+ duplicated inline hover-state patterns across sections.

import React from 'react'

interface CTAButtonProps {
  children: React.ReactNode
  onClick?: () => void
  href?: string
  style?: React.CSSProperties
  variant?: 'outline' | 'filled'
  className?: string
  ariaLabel?: string
}

export default function CTAButton({
  children,
  onClick,
  href,
  style = {},
  variant = 'outline',
  className = '',
  ariaLabel,
}: CTAButtonProps) {
  const base: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid #ffffff',
    fontFamily: "'D-DINCondensed', 'D-DIN', sans-serif",
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    textDecoration: 'none',
    cursor: 'pointer',
    background: variant === 'filled' ? '#ffffff' : 'transparent',
    color:      variant === 'filled' ? '#000000' : '#ffffff',
    ...style,
  }

  const cls = `lw3-cta-btn ${className}`

  if (href) {
    return (
      <a href={href} style={base} className={cls} aria-label={ariaLabel}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" style={base} className={cls} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </button>
  )
}
