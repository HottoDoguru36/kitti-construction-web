import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Bars3Icon, PhoneIcon, XMarkIcon } from '@heroicons/react/24/solid'
import Logo from './Logo'
import { useBuildTransition } from './PageTransition'
import { COMPANY } from '../lib/company'

const navItems = [
  { href: '/', label: 'หน้าแรก' },
  { href: '/about', label: 'เกี่ยวกับเรา' },
  { href: '/services', label: 'บริการ' },
  { href: '/portfolios', label: 'ผลงาน' },
  { href: '/contact', label: 'ติดต่อเรา' },
]

export default function Navbar() {
  const { pathname } = useRouter()
  const changePage = useBuildTransition()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const close = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [menuOpen])

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_1px_0_rgba(12,23,64,0.12)]">
      <nav aria-label="เมนูหลัก" className="wrap flex h-20 items-center justify-between gap-6">
        <Link href="/" onClick={changePage} aria-label="Kitti Construction หน้าแรก">
          <Logo priority className="w-24" />
        </Link>

        <div className="hidden h-full items-stretch gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={changePage}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`flex items-center border-y-4 border-transparent font-medium transition-colors hover:text-brand ${
                isActive(item.href) ? 'border-b-brand text-brand' : ''
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a href={COMPANY.phoneHref} className="btn-primary !px-4 sm:!px-5">
            <PhoneIcon className="h-5 w-5 sm:mr-2" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">{COMPANY.phone}</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="flex h-12 w-12 items-center justify-center text-brand md:hidden"
          >
            {menuOpen ? <XMarkIcon className="h-7 w-7" /> : <Bars3Icon className="h-7 w-7" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="menu-open absolute inset-x-0 top-full border-b-[6px] border-brand bg-white md:hidden">
          <div className="wrap grid py-3">
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                style={{ '--delay': `${60 + index * 45}ms` }}
                onClick={(event) => {
                  setMenuOpen(false)
                  changePage(event)
                }}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`rise-in py-3 font-display text-xl font-semibold ${isActive(item.href) ? 'text-brand' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
