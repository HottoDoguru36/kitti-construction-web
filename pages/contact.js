import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import ContactForm from '../components/ContactForm'
import { COMPANY } from '../lib/company'
import { buildBreadcrumbSchema, buildPageSchema } from '../lib/breadcrumbSchema'

export default function Contact() {
  return (
    <>
      <Seo
        title="ติดต่อเรา ขอใบเสนอราคาสร้างบ้าน"
        canonicalPathname="/contact"
        description={`ติดต่อ Kitti Construction เพื่อปรึกษาเรื่องสร้างบ้านและขอใบเสนอราคา โทร ${COMPANY.phone} หรือส่งรายละเอียดโครงการผ่านฟอร์มออนไลน์`}
        schema={[
          buildPageSchema('ContactPage', 'ติดต่อ Kitti Construction', '/contact'),
          buildBreadcrumbSchema([
            { name: 'หน้าแรก', pathname: '/' },
            { name: 'ติดต่อเรา', pathname: '/contact' },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <PageHeader title="ติดต่อเรา">
          <p>
            หากคุณกำลังวางแผนสร้างบ้านหรือมองหาผู้รับเหมาที่ดูแลครบวงจร ติดต่อทีมงานของเราเพื่อรับคำปรึกษาเบื้องต้น
          </p>
        </PageHeader>

        <section className="on-dark bg-brand text-white">
          <div className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_1.3fr] lg:gap-16 lg:py-24">
            <div>
              <h2 className="text-3xl sm:text-4xl">ข้อมูลติดต่อ</h2>
              <dl className="mt-8 grid gap-8">
                <div>
                  <dt className="text-sky">โทรศัพท์ ({COMPANY.contactPerson})</dt>
                  <dd className="mt-1 font-display text-4xl font-bold">
                    <a href={COMPANY.phoneHref} className="hover:underline">{COMPANY.phone}</a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sky">อีเมล</dt>
                  <dd className="mt-1 break-all text-lg font-medium">
                    <a href={`mailto:${COMPANY.email}`} className="hover:underline">{COMPANY.email}</a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sky">ที่อยู่</dt>
                  <dd className="mt-1 max-w-sm text-lg leading-8">{COMPANY.address}</dd>
                </div>
              </dl>
            </div>
            <div>
              <h2 className="mb-6 text-3xl sm:text-4xl">ส่งข้อความหาเรา</h2>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
