import { useEffect } from 'react'

// Marks every [data-reveal] element with data-in once it enters the viewport.
// The hidden starting state lives in globals.css and only applies when scripts run.
export function useScrollReveal(routeKey) {
  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]:not([data-in])')
    const show = (element) => element.setAttribute('data-in', '')

    if (!('IntersectionObserver' in window)) {
      targets.forEach(show)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Also show anything already scrolled past, e.g. after an anchor jump.
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return
          show(entry.target)
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -10% 0px' }
    )

    targets.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [routeKey])
}
