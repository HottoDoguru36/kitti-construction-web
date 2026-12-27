import Link from 'next/link'
import Image from 'next/image'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Seo from '../../components/Seo'
import PageHeader from '../../components/PageHeader'
import BarReveal from '../../components/BarReveal'
import { getPortfolioList } from '../../lib/portfoliosData'
import { buildBreadcrumbSchema, buildPageSchema } from '../../lib/breadcrumbSchema'

// Shown first and larger: finished work with a wide cover photo.
const FEATURED = 'บ้านมีสุข สายไหม'

export default function Portfolios({ projects }) {
  return (
    <>
      <Seo
        title="ผลงานรับสร้างบ้านและอาคาร"
        canonicalPathname="/portfolios"
        description="ผลงานก่อสร้างจริงของ Kitti Construction ทั้งบ้านและอาคารในย่านสายไหม พหลโยธิน และวัชรพล พร้อมภาพหน้างานตั้งแต่ลงเสาเข็มจนส่งมอบ"
        schema={[
          buildPageSchema('CollectionPage', 'ผลงานของ Kitti Construction', '/portfolios'),
          buildBreadcrumbSchema([
            { name: 'หน้าแรก', pathname: '/' },
            { name: 'ผลงานของเรา', pathname: '/portfolios' },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <PageHeader title="ผลงานของเรา">
          <p>ภาพถ่ายจากหน้างานจริงของโครงการที่เราเคยดูแล ให้คุณเห็นมาตรฐานงานและสไตล์การก่อสร้างของเรา</p>
        </PageHeader>

        <section className="wrap py-16 sm:py-20">
          <h2 className="sr-only">โครงการทั้งหมด</h2>
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => {
              const featured = project.name === FEATURED
              return (
                <Link
                  key={project.name}
                  href={`/portfolios/${project.name}`}
                  className={`group flex flex-col ${featured ? 'sm:col-span-2' : ''}`}
                >
                  <BarReveal className={`aspect-[4/3] w-full ${featured ? 'sm:aspect-auto sm:min-h-[20rem] sm:flex-1' : ''}`}>
                    {project.cover && (
                      <Image
                        src={project.cover}
                        alt={`ผลงานก่อสร้างโครงการ ${project.name} โดย Kitti Construction`}
                        fill
                        priority={index === 0}
                        sizes={featured ? '(min-width: 640px) 66vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
                        className="object-cover transition-transform duration-700 group-hover:scale-105 group-active:scale-105"
                      />
                    )}
                  </BarReveal>
                  <h3 className="mt-4 text-2xl group-hover:text-brand">{project.name}</h3>
                  <p className="mt-1 text-ink-soft">{project.count} ภาพ</p>
                </Link>
              )
            })}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export async function getStaticProps() {
  const projects = getPortfolioList()
  projects.sort((a, b) => (b.name === FEATURED) - (a.name === FEATURED))
  return { props: { projects }, revalidate: 300 }
}
