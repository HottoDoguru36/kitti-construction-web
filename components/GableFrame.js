// Shows its children through the eight rising bars of the KTC logo.
// Tops are the logo's own bar heights, eased so the house stays in view.
const BAR_TOPS = [36, 28, 19, 9, 0, 9, 18, 26]

// Changing `swapKey` closes and reopens the bars, for swapping the photo behind them.
// `cover` must match the background the frame sits on.
export default function GableFrame({ children, cover = 'sky', className = '', swapKey = 0 }) {
  const bg = cover === 'white' ? 'bg-white' : 'bg-sky'

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-x-px bottom-0 top-px">{children}</div>
      <div aria-hidden="true" className="pointer-events-none absolute -inset-0.5 flex">
        {BAR_TOPS.map((top, i) => (
          // Covers overlap by a pixel so no photo shows through on fractional widths.
          <div key={`${swapKey}-${i}`} className="relative h-full flex-1">
            <div
              className={`gable-cover ${swapKey ? 'gable-cover-swap' : ''} absolute -inset-x-px top-0 ${bg}`}
              style={{ '--top': `${top}%`, '--delay': `${Math.abs(i - 4) * 70}ms` }}
            />
            {i < BAR_TOPS.length - 1 && (
              <div className={`absolute inset-y-0 -right-0.5 w-1.5 sm:-right-1 sm:w-2.5 ${bg}`} />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
