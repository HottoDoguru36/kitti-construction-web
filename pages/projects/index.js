import Image from 'next/image'
import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Seo from '../../components/Seo'
import PageHeader from '../../components/PageHeader'
import BarReveal from '../../components/BarReveal'
import ProcessTimeline from '../../components/ProcessTimeline'
import { buildBreadcrumbSchema, buildPageSchema } from '../../lib/breadcrumbSchema'

const projects = [
  { title: 'บ้านพักอาศัยและบ้านเดี่ยว', description: 'งานสร้างบ้านครบวงจร ตั้งแต่คอนเซ็ปต์จนถึงส่งมอบ' },
  { title: 'อาคารพาณิชย์และอาคารสำนักงาน', description: 'ออกแบบและก่อสร้างโครงสร้างที่รองรับการใช้งานจริง' },
  { title: 'อพาร์ตเมนต์และงานต่อเติม', description: 'รองรับโครงการขนาดเล็กถึงกลางด้วยทีมงานที่คล่องตัว' },
  { title: 'งานรีโนเวตและปรับปรุงอาคาร', description: 'เพิ่มมูลค่าและยืดอายุการใช้งานของอาคารเดิม' },
]

const workflowSteps = [
  'สำรวจหน้างานและรับความต้องการ',
  'ออกแบบและประเมินงบประมาณ',
  'วางแผนงานก่อสร้างและควบคุมคุณภาพ',
  'ส่งมอบงานพร้อมดูแลหลังการขาย',
]

export default function Projects() {
  return (
    <>
      <Seo
        title="ขั้นตอนการสร้างบ้านและประเภทงานที่รับ"
        canonicalPathname="/projects"
        description="ขั้นตอนการสร้างบ้านกับ Kitti Construction ตั้งแต่สำรวจหน้างาน ออกแบบ ประเมินงบ ก่อสร้าง จนถึงส่งมอบ พร้อมประเภทงานที่รับ ทั้งบ้านเดี่ยว อาคาร ต่อเติม และรีโนเวต"
        schema={[
          buildPageSchema('WebPage', 'ขั้นตอนการทำงานและประเภทงานก่อสร้าง - Kitti Construction', '/projects'),
          buildBreadcrumbSchema([
            { name: 'หน้าแรก', pathname: '/' },
            { name: 'ขั้นตอนการทำงาน', pathname: '/projects' },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <PageHeader title="บริการและขั้นตอนการทำงาน">
          <p>เราดูแลงานก่อสร้างหลากหลายประเภท โดยยึดคุณภาพ ความโปร่งใส และความตรงเวลาเป็นหลัก</p>
        </PageHeader>

        <section className="wrap py-20">
          <h2 className="text-3xl sm:text-4xl">ประเภทงานที่เรารับ</h2>
          <dl data-reveal="list" className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {projects.map((project) => (
              <div key={project.title} className="bar-item">
                <dt className="font-display text-xl font-semibold">{project.title}</dt>
                <dd className="mt-2 text-lg leading-8 text-ink-soft">{project.description}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="bg-sky">
          <div className="grid lg:grid-cols-2">
            <BarReveal cover="sky" className="aspect-[4/3] lg:order-last lg:aspect-auto">
              <Image
                src="/images/our-service/fullservice.jpg"
                alt="แบบบ้านสองชั้นสไตล์คลาสสิก โดย Kitti Construction"
                fill
                sizes="(min-width: 1024px) 75vw, 100vw"
                className="object-cover"
              />
            </BarReveal>
            <div className="px-5 py-16 sm:px-8 lg:ml-auto lg:w-full lg:max-w-[40rem] lg:py-24 lg:pr-16">
              <h2 className="text-3xl sm:text-4xl">ขั้นตอนการทำงาน</h2>
              <ProcessTimeline steps={workflowSteps} />
              <Link href="/contact" className="btn-primary mt-10">นัดสำรวจหน้างาน</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
