// Section-by-section scroll snap.
// FIX: no longer blocks wheel events inside scrollable child elements.
// FIX: uses passive touch listeners; only prevents default on document-level wheel.

import { useEffect, useRef } from 'react'

const COOLDOWN = 900          // ms between snaps — covers smooth-scroll duration
const DELTA_THRESHOLD = 5     // ignore trackpad micro-events below this deltaY
const TOUCH_THRESHOLD = 30    // min px swipe distance on touch

/** Returns true if the element or any ancestor is scrollable (other than the body). */
function hasScrollableParent(el: EventTarget | null): boolean {
  let node = el as HTMLElement | null
  while (node && node !== document.body) {
    const { overflowY, overflowX } = getComputedStyle(node)
    const scrollable = /(auto|scroll)/.test(overflowY + overflowX)
    if (scrollable && (node.scrollHeight > node.clientHeight || node.scrollWidth > node.clientWidth)) {
      return true
    }
    node = node.parentElement
  }
  return false
}

export function useScrollSnap(snapIds: string[]) {
  const busy      = useRef(false)
  const touchStartY = useRef(0)

  useEffect(() => {
    const absTop = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY

    const currentIdx = (): number => {
      const els = snapIds.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[]
      const scrollMid = window.scrollY + window.innerHeight * 0.2
      let best = 0, bestDist = Infinity
      els.forEach((el, i) => {
        const dist = Math.abs(absTop(el) - scrollMid)
        if (dist < bestDist) { bestDist = dist; best = i }
      })
      return best
    }

    const go = (dir: 1 | -1) => {
      if (busy.current) return
      const els = snapIds.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[]
      const idx  = currentIdx()
      const next = Math.max(0, Math.min(els.length - 1, idx + dir))
      if (next === idx) return
      busy.current = true
      window.scrollTo({ top: absTop(els[next]), behavior: 'smooth' })
      setTimeout(() => { busy.current = false }, COOLDOWN)
    }

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < DELTA_THRESHOLD) return
      // Don't intercept if the cursor is over an internally-scrollable element
      if (hasScrollableParent(e.target)) return
      e.preventDefault()
      go(e.deltaY > 0 ? 1 : -1)
    }

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY
    }

    const onTouchEnd = (e: TouchEvent) => {
      const delta = touchStartY.current - e.changedTouches[0].clientY
      if (Math.abs(delta) < TOUCH_THRESHOLD) return
      if (hasScrollableParent(e.target)) return
      e.preventDefault()
      go(delta > 0 ? 1 : -1)
    }

    const onKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if focus is inside a modal or input
      const tag = (e.target as HTMLElement).tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); go(1)  }
      if (e.key === 'ArrowUp'   || e.key === 'PageUp'  ) { e.preventDefault(); go(-1) }
    }

    window.addEventListener('wheel',      onWheel,      { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true  })
    window.addEventListener('touchend',   onTouchEnd,   { passive: false })
    window.addEventListener('keydown',    onKeyDown)

    return () => {
      window.removeEventListener('wheel',      onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend',   onTouchEnd)
      window.removeEventListener('keydown',    onKeyDown)
    }
  }, [snapIds])
}
