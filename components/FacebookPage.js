import { useEffect, useRef, useState } from 'react'
import Script from 'next/script'
import { COMPANY } from '../lib/company'

const MAX_WIDTH = 500 // the widest the Page Plugin supports

// Facebook fixes the plugin's width when it renders, so it has to be rendered
// again whenever the space changes, e.g. when a phone is rotated.
export default function FacebookPage() {
  const boxRef = useRef(null)
  const [width, setWidth] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const box = boxRef.current
    const measure = () => setWidth(Math.min(MAX_WIDTH, Math.floor(box.clientWidth)))
    measure()
    if (!('ResizeObserver' in window)) return

    let timer
    const observer = new ResizeObserver(() => {
      clearTimeout(timer)
      timer = setTimeout(measure, 200)
    })
    observer.observe(box)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (ready && width) window.FB.XFBML.parse(boxRef.current)
  }, [ready, width])

  return (
    <div
      ref={boxRef}
      className="flex min-h-[12rem] w-full min-w-0 items-center justify-center overflow-hidden bg-white"
    >
      <Script
        strategy="lazyOnload"
        crossOrigin="anonymous"
        src="https://connect.facebook.net/th_TH/sdk.js"
        onReady={() => {
          window.FB.init({ version: 'v18.0', xfbml: false })
          setReady(true)
        }}
      />
      {/* The key gives Facebook a fresh element for each width. */}
      <div
        key={width}
        className="fb-page w-full max-w-[500px] text-center"
        data-href={COMPANY.facebook}
        data-tabs="timeline"
        data-width={width || undefined}
        data-height="560"
        data-small-header="false"
        data-adapt-container-width="true"
        data-hide-cover="false"
        data-show-facepile="true"
        data-lazy="true"
      >
        <blockquote cite={COMPANY.facebook} className="fb-xfbml-parse-ignore">
          <a href={COMPANY.facebook} className="text-brand underline underline-offset-4">
            KTC รับสร้างบ้าน กรุงเทพและปริมณฑล
          </a>
        </blockquote>
      </div>
    </div>
  )
}
