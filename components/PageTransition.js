import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/router'

// Silhouette of the logo's bars, as distance from the top of the screen.
const BAR_TOPS = [72, 62, 52, 43, 34, 43, 50, 60]
const STAGGER_MS = 20
// Keep in step with .build-bar in globals.css: longest delay + duration.
const BUILD_MS = 7 * STAGGER_MS + 540
const LIFT_MS = 7 * STAGGER_MS + 440
const MAX_WAIT_MS = 4000

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const TransitionContext = createContext(null)

// Returns an onClick for next/link that changes page behind the rising building.
export const useBuildTransition = () => useContext(TransitionContext)

export default function PageTransition({ children }) {
  const router = useRouter()
  const [phase, setPhase] = useState('idle')
  const busy = useRef(false)
  const alive = useRef(true)

  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])

  const handleClick = useCallback(
    async (event) => {
      // Leave "open in new tab" and similar clicks to the browser.
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return
      const href = event.currentTarget.getAttribute('href')
      if (busy.current) return event.preventDefault()
      if (href === router.asPath || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      event.preventDefault()
      busy.current = true
      router.prefetch(href).catch(() => {})
      setPhase('build')
      await wait(BUILD_MS)
      // On a very slow connection, open up again rather than hold the screen.
      await Promise.race([router.push(href).catch(() => {}), wait(MAX_WAIT_MS)])
      if (!alive.current) return
      setPhase('lift')
      await wait(LIFT_MS)
      busy.current = false
      if (alive.current) setPhase('idle')
    },
    [router]
  )

  return (
    <TransitionContext.Provider value={handleClick}>
      {children}
      {phase !== 'idle' && (
        <div aria-hidden="true" data-phase={phase} className="fixed inset-0 z-[60] flex overflow-hidden">
          {BAR_TOPS.map((top, i) => (
            <div
              key={i}
              className={`build-bar -mr-px flex-1 ${i % 2 ? 'bg-brand-dark' : 'bg-brand'}`}
              style={{ '--top': `${top}%`, '--delay': `${i * STAGGER_MS}ms` }}
            />
          ))}
        </div>
      )}
    </TransitionContext.Provider>
  )
}
