import { useState } from 'react'
import Image from 'next/image'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Seo from '../../components/Seo'
import PageHeader from '../../components/PageHeader'
import BarReveal from '../../components/BarReveal'
import Lightbox from '../../components/Lightbox'
import { getServicesData } from '../../lib/servicesData'
import { displayName, splitCategory } from '../../lib/company'
import { buildBreadcrumbSchema, buildPageSchema } from '../../lib/breadcrumbSchema'

const slugify = (value) =>
  value.toLowerCase().replace(/[^a-z0-9ก-๙]+/gi, '-').replace(/^-+|-+$/g, '')

export default function Services({ categories }) {
  const [active, setActive] = useState(null)
  const sections = categories.map((category) => ({
    ...category,
    ...splitCategory(category.folder),
    id: slugify(category.folder),
  }))

  return (
    <>
      <Seo
        title="แบบบ้านและบริการรับสร้างบ้านทุกขนาด"
        canonicalPathname="/services"
        description="เลือกแบบบ้านขนาดเล็ก กลาง ใหญ่ และอพาร์ตเมนต์จาก Kitti Construction พร้อมภาพตัวอย่างและจำนวนห้อง บริการออกแบบ ก่อสร้าง และควบคุมคุณภาพครบวงจร"
        schema={[
          buildPageSchema('CollectionPage', 'แบบบ้านและบริการรับสร้างบ้าน - Kitti Construction', '/services'),
          buildBreadcrumbSchema([
            { name: 'หน้าแรก', pathname: '/' },
            { name: 'บริการรับเหมาก่อสร้าง', pathname: '/services' },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <PageHeader
          title="หมวดหมู่บ้านของเรา"
          image="/images/slide5.jpg"
          imageAlt="แบบอาคารอพาร์ตเมนต์ โดย Kitti Construction"
        >
          <p>เลือกดูแบบบ้านตามขนาด แตะที่ภาพเพื่อดูทุกมุมของแต่ละแบบ</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="font-medium text-brand underline underline-offset-8 hover:decoration-4">
                  {section.kind || section.name}
                </a>
              </li>
            ))}
          </ul>
        </PageHeader>

        {sections.map((section, sectionIndex) => (
          <section key={section.id} id={section.id} className={sectionIndex % 2 ? 'bg-sky' : ''}>
            <div className="wrap py-16 sm:py-20">
              <h2 data-reveal="up" className="text-3xl sm:text-4xl">{section.kind || section.name}</h2>
              {section.kind && <p className="mt-1 text-lg text-ink-soft">{section.name}</p>}
              <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {section.items.map((item) => {
                  const name = displayName(item.name)
                  return (
                    <button
                      key={item.folder}
                      type="button"
                      onClick={() => setActive({ title: `${section.kind} ${name}`, images: item.images })}
                      disabled={!item.images.length}
                      className="group text-left"
                    >
                      <BarReveal cover={sectionIndex % 2 ? 'sky' : 'white'} className="aspect-[4/3]">
                        <Image
                          src={item.cover || section.cover || '/images/our-service/fullservice.jpg'}
                          alt={`${section.kind} ${name} โดย Kitti Construction`}
                          fill
                          sizes="(min-width: 1024px) 40vw, (min-width: 640px) 60vw, 120vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105 group-active:scale-105"
                        />
                      </BarReveal>
                      <h3 className="mt-4 text-xl group-hover:text-brand">{name}</h3>
                      <p className="mt-1 text-ink-soft">ดูภาพทั้งหมด {item.images.length} ภาพ</p>
                    </button>
                  )
                })}
              </div>
            </div>
          </section>
        ))}
      </main>
      <Footer />
      {active && <Lightbox title={active.title} images={active.images} onClose={() => setActive(null)} />}
    </>
  )
}

export async function getStaticProps() {
  return {
    props: { categories: await getServicesData() },
    revalidate: 300,
  }
}
