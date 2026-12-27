// Photo that is uncovered by eight rising bars when it scrolls into view.
// `cover` must match the background the photo sits on.
const COVERS = { white: 'bg-white', sky: 'bg-sky' }

export default function BarReveal({ children, cover = 'white', className = '' }) {
  return (
    <div data-reveal="bars" className={`relative overflow-hidden ${className}`}>
      <div className="photo-drift absolute inset-0">{children}</div>
      <div aria-hidden="true" className="pointer-events-none absolute -inset-px flex">
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={i}
            className={`reveal-bar -mr-px flex-1 ${COVERS[cover]}`}
            style={{ '--delay': `${Math.abs(i - 4) * 60}ms` }}
          />
        ))}
      </div>
    </div>
  )
}
