import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navigation } from './navigation.js'
import Brand from './Brand.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper print:hidden">
      <div className="wrap flex min-h-18 items-center justify-between gap-4">
        <Link to="/" className="flex min-h-11 items-center text-navy no-underline" aria-label="Religion and Society, home">
          <Brand />
        </Link>
        <button
          type="button"
          className="-mr-2.5 shrink-0 rounded p-2.5 text-navy hover:bg-mist xl:hidden"
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav
          id="main-navigation"
          aria-label="Main"
          className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-paper pb-4 xl:static xl:block xl:border-0 xl:pb-0`}
        >
          <ul className="max-xl:wrap xl:flex xl:gap-6">
            {navigation.map(({ to, label }) => (
              <li key={to} className="max-xl:border-t max-xl:border-line max-xl:first:border-0">
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `block py-3 text-[0.9375rem] font-medium no-underline transition-colors xl:border-b-2 xl:py-1 ${
                      isActive ? 'text-teal xl:border-teal' : 'text-ink hover:text-teal xl:border-transparent'
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
