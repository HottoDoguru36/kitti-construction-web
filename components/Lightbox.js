import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeftIcon, ChevronRightIcon, XMarkIcon } from '@heroicons/react/24/solid'

const control =
  'flex h-12 w-12 flex-none items-center justify-center bg-white text-brand transition-colors hover:bg-sky'

// Render only while open: <Lightbox images initialIndex title onClose />
export default function Lightbox({ images, initialIndex = 0, title, onClose }) {
  const dialogRef = useRef(null)
  const [index, setIndex] = useState(initialIndex)
  const count = images.length
  const [direction, setDirection] = useState(0)
  const touchStart = useRef(null)
  const go = (step) => {
    setDirection(step)
    setIndex((i) => (i + step + count) % count)
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
    }
  }, [])

  const handleTouchStart = (event) => {
    const [touch] = event.touches
    // Two fingers means pinch-zoom, not a swipe.
    touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
  }

  const handleTouchEnd = (event) => {
    if (!touchStart.current || count < 2) return
    const [touch] = event.changedTouches
    const dx = touch.clientX - touchStart.current.x
    const dy = touch.clientY - touchStart.current.y
    touchStart.current = null
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1)
  }

  const handleKeyDown = (event) => {
    if (count < 2) return
    if (event.key === 'ArrowRight') go(1)
    if (event.key === 'ArrowLeft') go(-1)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-transparent text-white"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 p-4 sm:px-6">
          <p className="font-display font-semibold">{title}</p>
          <button type="button" onClick={() => dialogRef.current.close()} aria-label="ปิดแกลเลอรี" className={control}>
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>
        <div
          className="relative min-h-0 flex-1 overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <Image
            key={images[index]}
            src={images[index]}
            alt={`${title} ภาพที่ ${index + 1}`}
            fill
            sizes="100vw"
            style={{ '--from': `${direction * 3}rem` }}
            className="photo-enter object-contain"
          />
        </div>
        <div className="flex items-center justify-center gap-5 p-4">
          {count > 1 && (
            <button type="button" onClick={() => go(-1)} aria-label="รูปก่อนหน้า" className={control}>
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
          )}
          <p aria-live="polite" className="min-w-[8rem] text-center tabular-nums">
            รูปที่ {index + 1} จาก {count}
          </p>
          {count > 1 && (
            <button type="button" onClick={() => go(1)} aria-label="รูปถัดไป" className={control}>
              <ChevronRightIcon className="h-6 w-6" />
            </button>
          )}
        </div>
      </div>
    </dialog>
  )
}
