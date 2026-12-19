'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LINKS = [
  { href: '/', label: 'Dashboard', exact: true },
  { href: '/doctrines', label: 'Doctrines' },
  { href: '/buying', label: 'Buying' },
  { href: '/inventory', label: 'Inventory' },
  { href: '/industry', label: 'Industry' },
  { href: '/market-orders', label: 'Market orders' },
  { href: '/contracts', label: 'Contracts' },
  { href: '/mercenary', label: 'Mercenary dens' },
]

export function TopNav() {
  const pathname = usePathname()
  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <nav className="v2-bar-links" aria-label="Main">
      {LINKS.map(l => (
        <Link key={l.href} href={l.href} aria-current={isActive(l.href, l.exact) ? 'page' : undefined}>
          {l.label}
        </Link>
      ))}
      <Link href="/settings" className="v2-classic" aria-current={isActive('/settings') ? 'page' : undefined}>
        Settings
      </Link>
    </nav>
  )
}
