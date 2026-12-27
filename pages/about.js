import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import { CheckIcon } from '@heroicons/react/24/solid'
import { buildBreadcrumbSchema, buildPageSchema } from '../lib/breadcrumbSchema'

const values = [
  'ทีมงานมืออาชีพ ดูแลงานตั้งแต่เริ่มต้นจนส่งมอบ',
  'บริการครบวงจร ทั้งออกแบบ ก่อสร้าง และประสานงาน',
  'ควบคุมคุณภาพงานอย่างใกล้ชิดและโปร่งใส',
  'เน้นความคุ้มค่า ความสวยงาม และความแข็งแรงในระยะยาว',
]

const services = [
  'รับสร้างบ้านตามแบบ',
  'ออกแบบบ้านใหม่ตามความต้องการ',
  'รับสร้างอาคารและอพาร์ตเมนต์',
  'รับเหมาก่อสร้างครบวงจร',
]

export default function About() {
  return (
    <>
      <Seo
        title="เกี่ยวกับเรา ผู้รับเหมาก่อสร้างบ้านในกรุงเทพ"
        canonicalPathname="/about"
        description="รู้จัก Kitti Construction บริษัทรับเหมาก่อสร้างบ้านและอาคารครบวงจรในเขตสายไหม กรุงเทพฯ ตั้งแต่ออกแบบ ควบคุมงบประมาณ ไปจนถึงก่อสร้างและส่งมอบ"
        schema={[
          buildPageSchema('AboutPage', 'เกี่ยวกับ Kitti Construction', '/about'),
          buildBreadcrumbSchema([
            { name: 'หน้าแรก', pathname: '/' },
            { name: 'เกี่ยวกับเรา', pathname: '/about' },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <PageHeader title="เกี่ยวกับเรา" image="/images/slide2.jpg" imageAlt="แบบบ้านสองชั้นพร้อมโรงจอดรถ โดย Kitti Construction">
          <p>
            Kitti Construction คือบริษัทรับเหมาก่อสร้างที่ให้บริการแบบครบวงจร ตั้งแต่ออกแบบ ควบคุมงบประมาณ ไปจนถึงการก่อสร้างและส่งมอบผลงานที่พร้อมใช้งานจริง
          </p>
        </PageHeader>

        <section className="wrap grid gap-16 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
          <div>
            <h2 className="text-3xl sm:text-4xl">สิ่งที่เราให้ความสำคัญ</h2>
            <ul data-reveal="list" className="mt-8 grid gap-6">
              {values.map((item) => (
                <li key={item} className="flex gap-3 text-lg leading-8">
                  <CheckIcon className="mt-1 h-6 w-6 flex-none text-brand" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal="up" className="on-dark bg-brand p-8 text-white sm:p-12">
            <h2 className="text-3xl sm:text-4xl">บริการของเรา</h2>
            <ul data-reveal="list" className="mt-8 grid gap-5 font-display text-xl font-semibold">
              {services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
