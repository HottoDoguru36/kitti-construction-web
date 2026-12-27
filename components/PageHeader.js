import Image from 'next/image'
import GableFrame from './GableFrame'

export default function PageHeader({ title, children, image, imageAlt = '', imageClassName = '' }) {
  return (
    <section className="border-b-[6px] border-brand bg-sky">
      <div className={`wrap grid gap-10 ${image ? 'lg:grid-cols-[1.1fr_1fr] lg:items-end' : ''}`}>
        <div className="pt-12 sm:pt-16 lg:py-20">
          <h1 className="rise-in max-w-3xl text-4xl sm:text-5xl">{title}</h1>
          <div style={{ '--delay': '120ms' }} className="rise-in mt-5 max-w-xl pb-2 text-lg leading-8 text-ink-soft">{children}</div>
        </div>
        {image ? (
          <GableFrame className="aspect-[16/10] lg:mt-10">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className={`object-cover ${imageClassName}`}
            />
          </GableFrame>
        ) : (
          <div className="pb-6 lg:hidden" />
        )}
      </div>
    </section>
  )
}
