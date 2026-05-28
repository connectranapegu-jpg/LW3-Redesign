import { useState, useEffect } from 'react'

export function useWindowSize() {
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight })
  useEffect(() => {
    let raf: number
    const handler = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() =>
        setSize({ width: window.innerWidth, height: window.innerHeight })
      )
    }
    window.addEventListener('resize', handler)
    return () => { window.removeEventListener('resize', handler); cancelAnimationFrame(raf) }
  }, [])
  return size
}

export function useIsMobile(breakpoint = 768) {
  const { width } = useWindowSize()
  return width < breakpoint
}
