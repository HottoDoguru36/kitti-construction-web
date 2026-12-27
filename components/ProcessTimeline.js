export default function ProcessTimeline({ steps }) {
  return (
    <ol data-reveal="list" className="mt-8">
      {steps.map((step, index) => (
        <li key={step} className="relative flex gap-5 pb-8 last:pb-0">
          {index < steps.length - 1 && (
            <span aria-hidden="true" className="step-line absolute bottom-0 left-[1.3125rem] top-0 w-1.5 bg-brand" />
          )}
          <span aria-hidden="true" className="relative flex h-12 w-12 flex-none items-center justify-center bg-brand font-display text-xl font-bold text-white">
            {index + 1}
          </span>
          <span className="pt-2 font-display text-xl font-semibold leading-8">{step}</span>
        </li>
      ))}
    </ol>
  )
}
