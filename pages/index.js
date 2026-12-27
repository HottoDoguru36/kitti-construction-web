import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Script from 'next/script'
import { CheckIcon } from '@heroicons/react/24/solid'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Seo from '../components/Seo'
import GableFrame from '../components/GableFrame'
import BarReveal from '../components/BarReveal'
import StatCounter from '../components/StatCounter'
import ContactForm from '../components/ContactForm'
import { COMPANY } from '../lib/company'
import { LOGO_URL, SITE_URL } from '../lib/siteUrl'

const SLIDE_MS = 7000 // keep in step with .slide-timer

const heroSlides = [
  {
    title: 'สร้างบ้านคุณภาพ ด้วยมาตรฐานวิศวกรรม',
    description: 'ออกแบบ ก่อสร้าง และควบคุมงานโดยทีมงานมืออาชีพ ครบจบในที่เดียว',
    image: '/images/slide1.jpg',
  },
  {
    title: 'รับเหมาก่อสร้างครบวงจร สำหรับบ้านและอาคาร',
    description: 'ใส่ใจทุกขั้นตอน ส่งมอบผลงานที่สวยงาม แข็งแรง และคุ้มค่า',
    image: '/images/slide4.jpg',
  },
  {
    title: 'งานก่อสร้างที่เชื่อถือได้ พร้อมบริการหลังการขาย',
    description: 'โปร่งใส ตรงเวลา และสื่อสารชัดเจนในทุกโครงการ',
    image: '/images/services/Prestige Estate L (บ้านขนาดใหญ่)/cover.jpg',
  },
]

const serviceCategories = [
  { title: 'Cozy Living', desc: 'บ้านขนาดเล็ก', img: '/images/services/Cozy Living (บ้านขนาดเล็ก)/cover.jpg' },
  { title: 'Harmony Living', desc: 'บ้านขนาดกลาง', img: '/images/services/Harmony Living (บ้านขนาดกลาง)/cover.jpg' },
  { title: 'Prestige Estate L', desc: 'บ้านขนาดใหญ่', img: '/images/services/Prestige Estate L (บ้านขนาดใหญ่)/cover.jpg' },
  { title: 'Majestic Apartment', desc: 'อพาร์ตเมนต์', img: '/images/services/Majestic Apartment (อพาร์ตเม้น)/cover.jpg' },
]

const highlights = [
  'ประสบการณ์ทีมงานด้านก่อสร้างและควบคุมงาน',
  'ใช้วัสดุมาตรฐานและงานเก็บรายละเอียดเรียบร้อย',
  'สื่อสารชัดเจน ตรงเวลา และงบประมาณโปร่งใส',
  'บริการครบวงจร ตั้งแต่ออกแบบจนถึงส่งมอบ',
]

const reasons = [
  'ทีมงานประสบการณ์ด้านก่อสร้าง',
  'งานมาตรฐานและควบคุมคุณภาพ',
  'ดูแลงานครบวงจรแบบ One Stop Service',
  'ให้คำปรึกษาและประเมินหน้างานอย่างตรงไปตรงมา',
]

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: COMPANY.name,
    url: `${SITE_URL}/`,
    inLanguage: 'th',
    publisher: { '@id': `${SITE_URL}/#business` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    '@id': `${SITE_URL}/#business`,
    name: COMPANY.name,
    description: 'รับเหมาก่อสร้างบ้านและอาคารครบวงจร ในกรุงเทพและปริมณฑล',
    logo: LOGO_URL,
    image: `${SITE_URL}/images/slide1.jpg`,
    telephone: '+66-85-814-5434',
    email: COMPANY.email,
    url: `${SITE_URL}/`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2/2 พหลโยธิน 54/1 แยก 8-4 แขวงคลองถนน',
      addressLocality: 'เขตสายไหม',
      addressRegion: 'กรุงเทพมหานคร',
      postalCode: '10220',
      addressCountry: 'TH',
    },
    areaServed: 'กรุงเทพและปริมณฑล',
    sameAs: [COMPANY.facebook],
  },
]

export default function Home() {
  const [current, setCurrent] = useState(0)
  const [swaps, setSwaps] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)
  // Later slides load only once they are needed, so the first photo gets the bandwidth.
  const [loaded, setLoaded] = useState(1)

  useEffect(() => {
    if (!autoPlay || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const preload = setTimeout(() => setLoaded(heroSlides.length), SLIDE_MS / 2)
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length)
      setSwaps((n) => n + 1)
    }, SLIDE_MS)
    return () => {
      clearTimeout(preload)
      clearInterval(interval)
    }
  }, [autoPlay])

  const showSlide = (index) => {
    setAutoPlay(false)
    if (index === current) return
    setSwaps((n) => n + 1)
    setLoaded(heroSlides.length)
    setCurrent(index)
  }

  return (
    <>
      <Seo
        title="รับสร้างบ้าน รับเหมาก่อสร้างครบวงจร กรุงเทพและปริมณฑล"
        canonicalPathname="/"
        description="Kitti Construction รับสร้างบ้านและรับเหมาก่อสร้างอาคารในกรุงเทพและปริมณฑล ออกแบบ ประเมินงบ ก่อสร้าง และควบคุมงานจนส่งมอบ ดูผลงานจริงและขอใบเสนอราคาได้ที่นี่"
        schema={schema}
      />
      <Navbar />
      <main className="overflow-x-clip">
        <section className="bg-sky">
          <div className="border-b-[6px] border-brand">
            <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:items-stretch lg:gap-12">
              <div className="flex flex-col justify-center pt-10 sm:pt-14 lg:py-16">
                <h1 className="rise-in text-[2.125rem] font-bold !leading-[1.25] text-brand sm:text-6xl lg:text-[3.25rem]">
                  รับสร้างบ้าน
                  <br />
                  และอาคาร<span className="whitespace-nowrap">ครบวงจร</span>
                </h1>

                <div style={{ '--delay': '120ms' }} className="rise-in mt-6 grid max-w-lg">
                  {heroSlides.map((slide, index) => (
                    <div
                      key={slide.title}
                      aria-hidden={index !== current}
                      className={`col-start-1 row-start-1 transition duration-500 ${index === current ? 'opacity-100 delay-500' : 'translate-y-3 opacity-0'}`}
                    >
                      <p className="font-display text-xl font-semibold leading-8">{slide.title}</p>
                      <p className="mt-2 text-lg leading-8 text-ink-soft">{slide.description}</p>
                    </div>
                  ))}
                </div>

                <div style={{ '--delay': '240ms' }} className="rise-in mt-8 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary">ขอใบเสนอราคา</Link>
                  <Link href="/portfolios" className="btn-outline">ดูผลงานของเรา</Link>
                </div>

                <div className="mt-6 flex gap-1" role="group" aria-label="เลือกภาพ">
                  {heroSlides.map((slide, index) => (
                    <button
                      key={slide.title}
                      type="button"
                      onClick={() => showSlide(index)}
                      aria-label={`ภาพที่ ${index + 1}: ${slide.title}`}
                      aria-current={index === current}
                      className="group flex h-8 w-11 items-center"
                    >
                      <span className="block h-1.5 w-full bg-sky-deep transition-colors group-hover:bg-brand/40">
                        {index === current && (
                          <span className={`block h-full bg-brand ${autoPlay ? 'slide-timer' : ''}`} />
                        )}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <GableFrame swapKey={swaps} className="aspect-[6/5] lg:mt-8 lg:aspect-auto lg:min-h-[36rem]">
                {heroSlides.slice(0, loaded).map((slide, index) => (
                  <Image
                    key={slide.image}
                    src={slide.image}
                    alt={index === current ? `แบบบ้านโดย Kitti Construction: ${slide.title}` : ''}
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1024px) 60vw, 130vw"
                    className={`hero-photo object-cover ${index === current ? 'hero-photo-active opacity-100' : 'opacity-0'}`}
                  />
                ))}
              </GableFrame>
            </div>
          </div>

          <div className="bg-white">
            <div className="wrap py-16 sm:py-20">
              <h2 data-reveal="up" className="text-3xl sm:text-4xl">หมวดหมู่บ้านของเรา</h2>
              <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
                {serviceCategories.map((service) => (
                  <Link key={service.title} href="/services" className="group">
                    <BarReveal className="aspect-[4/5]">
                      <Image
                        src={service.img}
                        alt={`${service.desc} แบบ ${service.title} โดย Kitti Construction`}
                        fill
                        sizes="(min-width: 1024px) 45vw, 90vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105 group-active:scale-105"
                      />
                    </BarReveal>
                    <h3 className="mt-4 text-xl group-hover:text-brand sm:text-2xl">{service.desc}</h3>
                    <p className="text-ink-soft">{service.title}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-sky">
          <div className="grid lg:grid-cols-2">
            <BarReveal cover="sky" className="aspect-[4/3] lg:aspect-auto">
              <Image
                src="/images/our-service/fullservice.jpg"
                alt="แบบบ้านสองชั้นสไตล์คลาสสิก โดย Kitti Construction"
                fill
                sizes="(min-width: 1024px) 75vw, 100vw"
                className="object-cover"
              />
            </BarReveal>
            <div data-reveal="list" className="px-5 py-16 sm:px-8 lg:max-w-[40rem] lg:py-28 lg:pl-16">
              <h2 className="text-3xl sm:text-4xl">บริการรับเหมาก่อสร้างที่เน้นคุณภาพ <span className="whitespace-nowrap">ความสวยงาม</span> และความน่าเชื่อถือ</h2>
              <p className="mt-5 text-lg leading-8 text-ink-soft">
                เราดูแลงานตั้งแต่แนวคิด ออกแบบ งบประมาณ ไปจนถึงงานก่อสร้างและส่งมอบจริง เพื่อให้เจ้าของบ้านมั่นใจได้ทั้งคุณภาพและความสบายใจ
              </p>
              <ul className="mt-8 grid gap-4">
                {highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-lg">
                    <CheckIcon className="mt-1 h-6 w-6 flex-none text-brand" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-label="ผลงานโดยรวม" className="on-dark bg-brand text-white">
          <div className="wrap grid gap-10 py-16 sm:grid-cols-[auto_auto_auto] sm:justify-between sm:py-20">
            <StatCounter value={10} suffix="+" label="ปีประสบการณ์" />
            <StatCounter value={150} suffix="+" label="โครงการที่ส่งมอบ" />
            <StatCounter value={100000} suffix="+" label="ตร.ม. ที่ก่อสร้าง" />
          </div>
        </section>

        <section>
          <div className="wrap grid gap-12 py-20 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-20 lg:py-28">
            <div data-reveal="up">
              <h2 className="text-3xl sm:text-4xl">เพราะเราให้ความสำคัญกับคุณภาพและความสบายใจของลูกค้า</h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-ink-soft">
                ตั้งแต่งานเริ่มต้นจนถึงวันส่งมอบ เราเดินงานแบบมืออาชีพ ตรวจสอบทุกจุดเพื่อผลลัพธ์ที่ดีที่สุด
              </p>
              <ul data-reveal="list" className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {reasons.map((item) => (
                  <li key={item} className="bar-item font-display text-lg font-semibold leading-8">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/portfolios/เพิ่มสิน 2" className="group block">
              <BarReveal className="aspect-[4/5]">
                <Image
                  src="/images/portfolios/เพิ่มสิน 2/cover.jpg"
                  alt="บ้านสองชั้นที่สร้างเสร็จจริง โครงการเพิ่มสิน 2 ถ่ายช่วงค่ำ"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </BarReveal>
              <p className="mt-3 text-ink-soft">
                งานสร้างจริง <span className="font-medium text-brand underline underline-offset-4 group-hover:no-underline">โครงการเพิ่มสิน 2</span>
              </p>
            </Link>
          </div>
        </section>

        <section className="bg-sky">
          <div className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div data-reveal="up">
              <h2 className="text-3xl sm:text-4xl">ติดตามผลงานและอัปเดตล่าสุดของเรา</h2>
              <p className="mt-5 max-w-md text-lg leading-8 text-ink-soft">
                ดูงานจริงจากหน้างาน ผลงานและรีวิวเพิ่มเติม หรือทักหาเราทาง Messenger ได้จากเพจ Facebook
              </p>
              <a href={COMPANY.facebook} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
                เปิดเพจ Facebook
              </a>
            </div>
            <div className="flex min-h-[12rem] min-w-0 items-center justify-center overflow-hidden bg-white">
              <Script
                strategy="lazyOnload"
                crossOrigin="anonymous"
                src="https://connect.facebook.net/th_TH/sdk.js"
                onReady={() => {
                  window.FB.init({ version: 'v18.0', xfbml: false })
                  window.FB.XFBML.parse()
                }}
              />
              <div
                className="fb-page w-full max-w-[500px] text-center"
                data-href={COMPANY.facebook}
                data-tabs="timeline"
                data-width="500"
                data-height="560"
                data-small-header="false"
                data-adapt-container-width="true"
                data-hide-cover="false"
                data-show-facepile="true"
                data-lazy="true"
              >
                <blockquote cite={COMPANY.facebook} className="fb-xfbml-parse-ignore">
                  <a href={COMPANY.facebook} className="text-brand underline underline-offset-4">KTC รับสร้างบ้าน กรุงเทพและปริมณฑล</a>
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        <section className="on-dark bg-brand text-white">
          <div className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div data-reveal="up">
              <h2 className="text-3xl sm:text-4xl">เริ่มต้นโครงการของคุณกับเรา</h2>
              <p className="mt-5 max-w-md text-lg leading-8 text-sky">
                กรอกข้อมูลเบื้องต้นเพื่อให้ทีมงานติดต่อกลับและประเมินงานได้อย่างเหมาะสม หรือโทรคุยกับ{COMPANY.contactPerson}ได้โดยตรง
              </p>
              <a href={COMPANY.phoneHref} className="mt-6 inline-block font-display text-4xl font-bold hover:underline">
                {COMPANY.phone}
              </a>
            </div>
            <div data-reveal="up">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
