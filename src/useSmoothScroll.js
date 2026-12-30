import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

const positions = new Map()

// One even scroll for the whole site. New pages open at the top, and Back returns to where you were.
export default function useSmoothScroll(paused) {
  const { key, pathname } = useLocation()
  const type = useNavigationType()
  const lenis = useRef(null)
  const page = useRef({ key, pathname })

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    lenis.current = new Lenis({ autoRaf: true, lerp: 0.12 })
    return () => {
      lenis.current.destroy()
      lenis.current = null
    }
  }, [])

  useEffect(() => {
    const save = () => positions.set(page.current.key, window.scrollY)
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [])

  useLayoutEffect(() => {
    const samePage = page.current.pathname === pathname
    page.current = { key, pathname }
    if (samePage && type !== 'POP') return
    const top = type === 'POP' ? positions.get(key) || 0 : 0
    lenis.current?.resize()
    if (lenis.current) lenis.current.scrollTo(top, { immediate: true, force: true })
    else window.scrollTo(0, top)
  }, [key, pathname, type])

  useEffect(() => {
    if (paused) lenis.current?.stop()
    else lenis.current?.start()
  }, [paused])
}
