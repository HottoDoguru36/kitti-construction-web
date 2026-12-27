import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronLeftIcon } from '@heroicons/react/24/solid'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Seo from '../../components/Seo'
import PageHeader from '../../components/PageHeader'
import Lightbox from '../../components/Lightbox'
import { getPortfolioList, getPortfolioImages } from '../../lib/portfoliosData'
import { SITE_URL } from '../../lib/siteUrl'
import { buildBreadcrumbSchema, buildPageSchema } from '../../lib/breadcrumbSchema'

const PAGE_SIZE = 24

export default function PortfolioDetail({ project, cover, images }) {
  const pathname = `/portfolios/${encodeURIComponent(project)}`
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [openIndex, setOpenIndex] = useState(null)
  const title = `โครงการ ${project}`

  return (
    <>
      <Seo
        title={`${title} ผลงานรับสร้างบ้าน`}
        canonicalPathname={pathname}
        description={`ภาพผลงานก่อสร้างจริงโครงการ ${project} โดย Kitti Construction รวม ${images.length} ภาพ ดูรายละเอียดหน้างานและงานที่ส่งมอบ`}
        ogImage={cover ? encodeURI(cover) : undefined}
        schema={[
          {
            ...buildPageSchema('ImageGallery', title, pathname),
            image: images.slice(0, 10).map((src) => SITE_URL + encodeURI(src)),
          },
          buildBreadcrumbSchema([
            { name: 'หน้าแรก', pathname: '/' },
            { name: 'ผลงานของเรา', pathname: '/portfolios' },
            { name: title, pathname },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <PageHeader
          title={title}
          image={cover}
          imageAlt={`ภาพหลักของโครงการ ${project}`}
        >
          <p>แกลเลอรีผลงานภายในโครงการนี้ แสดงรายละเอียดงานจริงที่เราเคยดูแล</p>
          <Link href="/portfolios" className="mt-5 inline-flex items-center font-medium text-brand underline underline-offset-8 hover:decoration-4">
            <ChevronLeftIcon className="mr-1 h-5 w-5" aria-hidden="true" />
            ผลงานทั้งหมด
          </Link>
        </PageHeader>

        <section className="wrap py-16 sm:py-20">
          <h2 className="text-3xl sm:text-4xl">ภาพโครงการ {images.length} ภาพ</h2>
          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
            {images.slice(0, visible).map((src, index) => (
              <button
                key={src}
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`ขยายภาพที่ ${index + 1}`}
                style={{ '--delay': `${(index % PAGE_SIZE) * 30}ms` }}
                className="rise-in relative aspect-square overflow-hidden bg-sky"
              >
                <Image
                  src={src}
                  alt={`งานก่อสร้างโครงการ ${project} ภาพที่ ${index + 1}`}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-500 hover:scale-105 active:scale-105"
                />
              </button>
            ))}
          </div>
          {visible < images.length && (
            <button type="button" onClick={() => setVisible((n) => n + PAGE_SIZE)} className="btn-outline mt-8">
              ดูภาพเพิ่ม (เหลืออีก {images.length - visible} ภาพ)
            </button>
          )}
        </section>
      </main>
      <Footer />
      {openIndex !== null && (
        <Lightbox title={title} images={images} initialIndex={openIndex} onClose={() => setOpenIndex(null)} />
      )}
    </>
  )
}

export async function getStaticPaths() {
  return {
    paths: getPortfolioList().map((p) => ({ params: { project: p.name } })),
    fallback: 'blocking',
  }
}

export async function getStaticProps({ params }) {
  const entry = getPortfolioList().find((p) => p.name === params.project)
  if (!entry) return { notFound: true }

  const files = getPortfolioImages(params.project)
  const photos = files.filter((file) => file !== 'cover.jpg')

  return {
    props: {
      project: params.project,
      cover: entry.cover,
      // A project with only a cover still shows that photo in the gallery.
      images: (photos.length ? photos : files).map((file) => `/images/portfolios/${params.project}/${file}`),
    },
    revalidate: 300,
  }
}
