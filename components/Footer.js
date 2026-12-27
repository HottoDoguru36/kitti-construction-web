import Link from 'next/link'
import Logo from './Logo'
import { COMPANY } from '../lib/company'

const footerLinks = [
  { href: '/', label: 'หน้าแรก' },
  { href: '/about', label: 'เกี่ยวกับเรา' },
  { href: '/services', label: 'บริการ' },
  { href: '/projects', label: 'ขั้นตอนการทำงาน' },
  { href: '/portfolios', label: 'ผลงาน' },
  { href: '/contact', label: 'ติดต่อเรา' },
]

export default function Footer() {
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.3fr_1.3fr_1fr]">
        <div>
          <div className="inline-block bg-white p-3">
            <Logo className="w-32" />
          </div>
          <p className="mt-5 max-w-xs leading-7 text-sky-deep">
            รับเหมาก่อสร้างบ้านและอาคารครบวงจร ออกแบบ ก่อสร้าง และควบคุมงานอย่างเป็นระบบ
          </p>
        </div>

        <div>
          <h2 className="text-lg">ติดต่อเรา</h2>
          <address className="mt-4 grid gap-3 not-italic leading-7 text-sky-deep">
            <p>
              <a href={COMPANY.phoneHref} className="hover:text-white">{COMPANY.phone}</a> ({COMPANY.contactPerson})
            </p>
            <a href={`mailto:${COMPANY.email}`} className="break-all hover:text-white">{COMPANY.email}</a>
            <p className="max-w-xs">{COMPANY.address}</p>
            <a href={COMPANY.facebook} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">
              Facebook ของเรา
            </a>
          </address>
        </div>

        <nav aria-label="เมนูส่วนท้าย">
          <h2 className="text-lg">เมนูเว็บไซต์</h2>
          <ul className="mt-4 grid gap-3 text-sky-deep">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="wrap pb-8 text-sm text-sky-deep">© {new Date().getFullYear()} Kitti Construction</p>
    </footer>
  )
}
