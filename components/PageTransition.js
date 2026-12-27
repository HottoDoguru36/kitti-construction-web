import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/router'

// Silhouette of the logo's bars, as distance from the top of the screen.
const BAR_TOPS = [72, 62, 52, 43, 34, 43, 50, 60]
const STAGGER_MS = 20
// Keep in step with .build-bar in globals.css: longest delay + duration.
const BUILD_MS = 7 * STAGGER_MS + 540
const LIFT_MS = 7 * STAGGER_MS + 440
const MAX_WAIT_MS = 4000

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// The page a click leads to, or null when the browser or Next should handle it as usual.
function getInternalUrl(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return null
  const link = event.target.closest?.('a[href]')
  if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return null
  const url = new URL(link.href)
  return url.origin === window.location.origin && url.pathname !== window.location.pathname ? url : null
}

// Changes page behind a rising building, for every link within the site.
export default function PageTransition() {
  const router = useRouter()
  const [phase, setPhase] = useState('idle')
  const busy = useRef(false)

  useEffect(() => {
    const handleClick = async (event) => {
      const url = getInternalUrl(event)
      if (!url) return
      if (busy.current) return event.preventDefault()
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      // Runs before next/link, which leaves a prevented click alone.
      event.preventDefault()
      busy.current = true
      const href = url.pathname + url.search + url.hash
      router.prefetch(href).catch(() => {})
      setPhase('build')
      await wait(BUILD_MS)
      // On a very slow connection, open up again rather than hold the screen.
      await Promise.race([router.push(href).catch(() => {}), wait(MAX_WAIT_MS)])
      setPhase('lift')
      await wait(LIFT_MS)
      busy.current = false
      setPhase('idle')
    }

    document.addEventListener('click', handleClick, true)
    return () => document.removeEventListener('click', handleClick, true)
  }, [router])

  if (phase === 'idle') return null

  return (
    <div aria-hidden="true" data-phase={phase} className="fixed inset-0 z-[60] flex overflow-hidden">
      {BAR_TOPS.map((top, i) => (
        <div
          key={i}
          className={`build-bar -mr-px flex-1 ${i % 2 ? 'bg-brand-dark' : 'bg-brand'}`}
          style={{ '--top': `${top}%`, '--delay': `${i * STAGGER_MS}ms` }}
        />
      ))}
    </div>
  )
}
